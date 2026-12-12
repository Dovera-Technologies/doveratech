"use client"

import { useEffect, useRef, useState } from "react"
import {
  loadStripe,
  type Appearance,
  type Stripe,
  type StripeElements,
  type StripePaymentElement,
} from "@stripe/stripe-js"

export type CheckoutPayload = {
  packageId: string
  addonIds: string[]
  customAmountCents?: number
}

const PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? ""

/* The card form is drawn by Stripe, but styled to match the site: espresso, gold and ivory,
   with the Bricolage Grotesque body font. */
const APPEARANCE: Appearance = {
  theme: "night",
  variables: {
    colorPrimary: "#d2aa6c",
    colorBackground: "#2a221a",
    colorText: "#f7f2e8",
    colorTextSecondary: "#ecd7a4",
    colorTextPlaceholder: "#9c8f78",
    colorDanger: "#e8a48a",
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif",
    fontSizeBase: "16px",
    borderRadius: "12px",
    spacingUnit: "4px",
  },
  rules: {
    ".Input": { border: "1px solid rgba(214, 180, 110, 0.3)", boxShadow: "none" },
    ".Input:focus": { border: "1px solid #d2aa6c", boxShadow: "0 0 0 1px rgba(214, 180, 110, 0.4)" },
    ".Tab": { border: "1px solid rgba(214, 180, 110, 0.3)" },
    ".Tab--selected": { border: "1px solid #d2aa6c" },
  },
}

/* Payment form for one selection. The server works out the price and never shows it here: the
   visitor only sees the card form and a Pay button. */
export default function PaymentCheckout({ payload }: { payload: CheckoutPayload }) {
  const mountRef = useRef<HTMLDivElement>(null)
  const stripeRef = useRef<Stripe | null>(null)
  const elementsRef = useRef<StripeElements | null>(null)
  const [ready, setReady] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const payKey = JSON.stringify(payload)

  useEffect(() => {
    if (!PUBLISHABLE_KEY) {
      setError("Payments are not set up yet.")
      return
    }
    setError("")
    setReady(false)
    let cancelled = false
    let element: StripePaymentElement | null = null

    ;(async () => {
      const r = await fetch("/api/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payKey,
      })
      const data = await r.json()
      if (!r.ok) throw new Error(data.error || "Could not start payment.")

      const stripe = await loadStripe(PUBLISHABLE_KEY)
      if (!stripe) throw new Error("Could not load the payment form.")
      if (cancelled || !mountRef.current) return

      const elements = stripe.elements({ clientSecret: data.clientSecret as string, appearance: APPEARANCE })
      stripeRef.current = stripe
      elementsRef.current = elements
      element = elements.create("payment", { layout: "tabs" })
      element.on("ready", () => {
        if (!cancelled) setReady(true)
      })
      element.mount(mountRef.current)
    })().catch((e: unknown) => {
      if (!cancelled) setError(e instanceof Error ? e.message : "Could not start payment.")
    })

    return () => {
      cancelled = true
      element?.destroy()
      stripeRef.current = null
      elementsRef.current = null
    }
  }, [payKey])

  async function pay() {
    const stripe = stripeRef.current
    const elements = elementsRef.current
    if (!stripe || !elements || busy) return
    setBusy(true)
    setError("")
    const { error: payError, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: "if_required",
      confirmParams: { return_url: `${window.location.origin}/payments/complete` },
    })
    if (payError) {
      setError(payError.message ?? "The payment did not go through. Try again.")
      setBusy(false)
      return
    }
    if (paymentIntent && (paymentIntent.status === "succeeded" || paymentIntent.status === "processing")) {
      window.location.assign(`/payments/complete?payment_intent=${encodeURIComponent(paymentIntent.id)}`)
      return
    }
    setError("The payment was not completed. Try again.")
    setBusy(false)
  }

  return (
    <div className="pay-checkout">
      <div ref={mountRef} className="pay-element" />
      {!ready && !error ? <p className="pay-hint">Loading the secure payment form…</p> : null}
      {error ? <p className="pay-error">{error}</p> : null}
      {ready ? (
        <>
          <button type="button" className="button pay-submit" disabled={busy} onClick={pay}>
            {busy ? "Processing…" : "Pay securely"}
          </button>
          <p className="pay-note">Card details go straight to Stripe and never reach our server.</p>
        </>
      ) : null}
    </div>
  )
}

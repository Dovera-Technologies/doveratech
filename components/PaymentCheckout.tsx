"use client"

import { useEffect, useRef, useState } from "react"
import { loadStripe, type StripeEmbeddedCheckout } from "@stripe/stripe-js"

export type CheckoutPayload = {
  packageId: string
  addonIds: string[]
  customAmountCents?: number
}

const PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? ""

/* Mounts Stripe's embedded checkout for one selection. The server works out the price. */
export default function PaymentCheckout({ payload }: { payload: CheckoutPayload }) {
  const mountRef = useRef<HTMLDivElement>(null)
  const [error, setError] = useState("")
  const payKey = JSON.stringify(payload)

  useEffect(() => {
    if (!PUBLISHABLE_KEY) {
      setError("Payments are not set up yet.")
      return
    }
    setError("")
    let cancelled = false
    let checkout: StripeEmbeddedCheckout | null = null

    ;(async () => {
      const stripe = await loadStripe(PUBLISHABLE_KEY)
      if (!stripe || cancelled) return
      checkout = await stripe.createEmbeddedCheckoutPage({
        fetchClientSecret: async () => {
          const r = await fetch("/api/create-checkout-session", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: payKey,
          })
          const data = await r.json()
          if (!r.ok) throw new Error(data.error || "Could not start checkout.")
          return data.clientSecret as string
        },
      })
      if (cancelled || !mountRef.current) {
        checkout.destroy()
        return
      }
      checkout.mount(mountRef.current)
    })().catch((e: unknown) => {
      if (!cancelled) setError(e instanceof Error ? e.message : "Could not start checkout.")
    })

    return () => {
      cancelled = true
      checkout?.destroy()
    }
  }, [payKey])

  return (
    <div className="pay-checkout">
      {error ? <p className="pay-error">{error}</p> : null}
      <div ref={mountRef} />
    </div>
  )
}

"use client"

import { useEffect, useRef, useState } from "react"
import { loadStripe } from "@stripe/stripe-js"

// The parts of Stripe.js's embedded checkout that we use (the npm types here do not list them).
type EmbeddedCheckout = { mount: (el: HTMLElement) => void; destroy: () => void }
type StripeEmbedded = {
  initEmbeddedCheckout: (opts: { fetchClientSecret: () => Promise<string> }) => Promise<EmbeddedCheckout>
}

export type PaymentItem = { id: string; name: string; description?: string; amountCents: number }

const PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? ""

/* Mounts Stripe's embedded checkout for one item. The server creates the session and sets the price. */
export default function PaymentCheckout({ item }: { item: PaymentItem }) {
  const mountRef = useRef<HTMLDivElement>(null)
  const [error, setError] = useState("")

  useEffect(() => {
    if (!PUBLISHABLE_KEY) {
      setError("Payments are not set up yet.")
      return
    }
    setError("")
    let cancelled = false
    let checkout: EmbeddedCheckout | null = null

    ;(async () => {
      const stripe = (await loadStripe(PUBLISHABLE_KEY)) as unknown as StripeEmbedded | null
      if (!stripe || cancelled) return
      checkout = await stripe.initEmbeddedCheckout({
        fetchClientSecret: async () => {
          const r = await fetch("/api/create-checkout-session", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ itemId: item.id }),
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
  }, [item.id])

  return (
    <div className="pay-checkout">
      {error ? <p className="pay-error">{error}</p> : null}
      <div ref={mountRef} />
    </div>
  )
}

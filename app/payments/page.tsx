import type { Metadata } from "next"
import SiteHeader from "../../components/SiteHeader"
import SiteFooter from "../../components/SiteFooter"
import PaymentsPanel from "../../components/PaymentsPanel"
import items from "../../lib/payment-items.json"

export const metadata: Metadata = {
  title: "Payments",
  description: "Pay a deposit or invoice online.",
  robots: { index: true, follow: true },
}

export default function PaymentsPage() {
  const available = items.filter((i) => i.amountCents > 0)
  return (
    <>
      <a className="skip-link" href="#payments-main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="payments-main" className="legal">
        <div className="wrap legal-wrap">
          <p className="eyebrow">Payments</p>
          <h1>Pay online</h1>
          <p className="legal-lede">Choose what you are paying for. Payment is handled securely by Stripe.</p>
          <PaymentsPanel items={available} />
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

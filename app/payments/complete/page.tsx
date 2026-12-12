import type { Metadata } from "next"
import SiteHeader from "../../../components/SiteHeader"
import SiteFooter from "../../../components/SiteFooter"

export const metadata: Metadata = {
  title: "Payment received",
  robots: { index: false, follow: false },
}

export default function PaymentCompletePage() {
  return (
    <>
      <SiteHeader />
      <main id="payments-complete" className="legal">
        <div className="wrap legal-wrap">
          <p className="eyebrow">Payments</p>
          <h1>Thank you.</h1>
          <p className="legal-lede">Your payment has been received. We will be in touch to confirm the next steps.</p>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

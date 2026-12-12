"use client"

import { useState } from "react"
import PaymentCheckout, { type PaymentItem } from "./PaymentCheckout"

const money = (cents: number) =>
  new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" }).format(cents / 100)

export default function PaymentsPanel({ items }: { items: PaymentItem[] }) {
  const [selected, setSelected] = useState<PaymentItem | null>(null)

  if (items.length === 0) {
    return <p className="pay-empty">No payment options are set up yet.</p>
  }

  return (
    <div className="pay-panel">
      <ul className="pay-list">
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              className={"pay-option" + (selected?.id === item.id ? " is-on" : "")}
              aria-pressed={selected?.id === item.id}
              onClick={() => setSelected(item)}
            >
              <span className="pay-name">{item.name}</span>
              {item.description ? <span className="pay-desc">{item.description}</span> : null}
              <span className="pay-amount">{money(item.amountCents)}</span>
            </button>
          </li>
        ))}
      </ul>
      {selected ? <PaymentCheckout key={selected.id} item={selected} /> : null}
    </div>
  )
}

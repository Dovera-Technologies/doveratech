"use client"

import { useMemo, useState } from "react"
import PaymentCheckout, { type CheckoutPayload } from "./PaymentCheckout"

export type Package = { id: string; name: string; amountCents: number; depositPercent: number }
export type Addon = { id: string; name: string; amountCents: number; tiers?: string[] }
export type Catalog = { packages: Package[]; addons: Addon[] }

const MIN_CENTS = 50 // Stripe's minimum charge for CAD
const MAX_CENTS = 99999999 // Stripe's maximum charge for CAD

/* The typed amount in cents, or null when it is not a valid charge. */
function toCents(text: string): number | null {
  if (!text.trim()) return null
  const cents = Math.round(Number(text) * 100)
  return Number.isFinite(cents) && cents >= MIN_CENTS && cents <= MAX_CENTS ? cents : null
}

/* Choose a package and add-ons, then continue. The selection shrinks into a small list on the left
   and Stripe's checkout fades in on the right. No prices are shown here: an estimate is worked out
   on the server from the price list, and a custom amount is typed in by the visitor. */
export default function PaymentsPanel({ catalog }: { catalog: Catalog }) {
  const [packageId, setPackageId] = useState<string | null>(null)
  const [addonIds, setAddonIds] = useState<string[]>([])
  const [amountMode, setAmountMode] = useState<"estimate" | "custom">("estimate")
  const [customText, setCustomText] = useState("")
  const [payload, setPayload] = useState<CheckoutPayload | null>(null)

  const pkg = catalog.packages.find((p) => p.id === packageId) ?? null
  const available = useMemo(
    () => (pkg ? catalog.addons.filter((a) => !a.tiers || a.tiers.includes(pkg.id)) : []),
    [pkg, catalog.addons]
  )
  const customCents = toCents(customText)
  const customInvalid = amountMode === "custom" && customText.trim() !== "" && customCents === null
  const canContinue = pkg !== null && (amountMode === "estimate" || customCents !== null)

  if (catalog.packages.length === 0) {
    return <p className="pay-empty">No payment options are set up yet.</p>
  }

  function pickPackage(id: string) {
    setPackageId(id)
    // Drop any add-on that the new package doesn't include.
    setAddonIds((ids) =>
      ids.filter((aid) => {
        const a = catalog.addons.find((x) => x.id === aid)
        return a !== undefined && (!a.tiers || a.tiers.includes(id))
      })
    )
  }

  function toggleAddon(id: string) {
    setAddonIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]))
  }

  function continueToPayment() {
    if (!pkg || !canContinue) return
    setPayload({
      packageId: pkg.id,
      addonIds: available.filter((a) => addonIds.includes(a.id)).map((a) => a.id),
      ...(amountMode === "custom" && customCents !== null ? { customAmountCents: customCents } : {}),
    })
  }

  const chosenAddons = payload ? catalog.addons.filter((a) => payload.addonIds.includes(a.id)) : []
  const chosenPackage = payload ? catalog.packages.find((p) => p.id === payload.packageId) : undefined

  return (
    <div className="pay-grid" data-mode={payload ? "pay" : "configure"}>
      {payload && chosenPackage ? (
        <>
          <aside className="pay-summary" aria-label="Your selection">
            <p className="pay-field-title">Your selection</p>
            <ul className="pay-sum-list">
              <li className="pay-sum-item is-package">
                <span className="pay-tick-gap" aria-hidden="true" />
                {chosenPackage.name} package
              </li>
              {chosenAddons.map((a) => (
                <li key={a.id} className="pay-sum-item">
                  <span className="pay-tick" aria-hidden="true">✓</span>
                  {a.name}
                </li>
              ))}
              <li className="pay-sum-item">
                <span className="pay-tick" aria-hidden="true">✓</span>
                {payload.customAmountCents !== undefined ? "Custom amount" : "Estimate"}
              </li>
            </ul>
            <button type="button" className="pay-back" onClick={() => setPayload(null)}>
              Change selection
            </button>
          </aside>
          <div className="pay-stage">
            <PaymentCheckout payload={payload} />
          </div>
        </>
      ) : (
        <div className="pay-config">
          <fieldset className="pay-group">
            <legend className="pay-field-title">1. Choose a package</legend>
            <div className="pay-choices">
              {catalog.packages.map((p) => (
                <label key={p.id} className={"pay-choice" + (packageId === p.id ? " is-on" : "")}>
                  <input
                    type="radio"
                    name="package"
                    value={p.id}
                    checked={packageId === p.id}
                    onChange={() => pickPackage(p.id)}
                  />
                  <span>{p.name}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="pay-group">
            <legend className="pay-field-title">2. Add-ons</legend>
            {pkg ? (
              <div className="pay-choices">
                {available.map((a) => {
                  const on = addonIds.includes(a.id)
                  return (
                    <label key={a.id} className={"pay-choice" + (on ? " is-on" : "")}>
                      <input type="checkbox" checked={on} onChange={() => toggleAddon(a.id)} />
                      <span>{a.name}</span>
                    </label>
                  )
                })}
              </div>
            ) : (
              <p className="pay-hint">Choose a package to see its add-ons.</p>
            )}
          </fieldset>

          <fieldset className="pay-group">
            <legend className="pay-field-title">3. Amount</legend>
            <div className="pay-choices">
              <label className={"pay-choice" + (amountMode === "estimate" ? " is-on" : "")}>
                <input
                  type="radio"
                  name="amount"
                  checked={amountMode === "estimate"}
                  onChange={() => setAmountMode("estimate")}
                />
                <span>Get an estimate</span>
              </label>
              <label className={"pay-choice" + (amountMode === "custom" ? " is-on" : "")}>
                <input
                  type="radio"
                  name="amount"
                  checked={amountMode === "custom"}
                  onChange={() => setAmountMode("custom")}
                />
                <span>Set a custom amount</span>
              </label>
            </div>
            {amountMode === "custom" ? (
              <div className="pay-custom">
                <span aria-hidden="true">$</span>
                <input
                  type="number"
                  inputMode="decimal"
                  min="0.50"
                  step="0.01"
                  placeholder="0.00"
                  aria-label="Custom amount in Canadian dollars"
                  aria-invalid={customInvalid}
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                />
                <span className="pay-custom-cad">CAD</span>
              </div>
            ) : (
              <p className="pay-hint">Your estimate is worked out from your package and add-ons.</p>
            )}
            {customInvalid ? <p className="pay-error">Enter an amount of at least $0.50.</p> : null}
          </fieldset>

          <button type="button" className="button pay-continue" disabled={!canContinue} onClick={continueToPayment}>
            Continue to payment
          </button>
        </div>
      )}
    </div>
  )
}

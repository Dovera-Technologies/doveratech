"use client"

import { useRef } from "react"
import { FrostedFolderLookbook, type FolderSheet } from "./ui/frosted-folder-lookbook"
import { ASSET_BASE } from "../lib/site"

export type PriceTier = {
  name: string
  price: string
  text: string
  fit: string
  includes: string[]
}

function PriceDoc({ tier, index }: { tier: PriceTier; index: number }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const stop = (e: { stopPropagation: () => void }) => e.stopPropagation()
  return (
    <div className="pf-doc">
      <p className="pf-kicker">Tier {String(index + 1).padStart(2, "0")}</p>
      <h3 className="pf-name">{tier.name}</h3>
      <p className="pf-price">{tier.price}</p>
      <p className="pf-text">{tier.text}</p>
      <p className="pf-fit">
        <span>Best for</span>
        {tier.fit}
      </p>
      <button
        type="button"
        className="pf-more"
        onPointerDown={stop}
        onClick={(e) => {
          stop(e)
          dialog.current?.showModal()
        }}
      >
        What&apos;s included
      </button>
      <dialog
        ref={dialog}
        className="pf-dialog"
        aria-label={tier.name + " package details"}
        onClick={(e) => {
          stop(e)
          if (e.target === dialog.current) dialog.current?.close()
        }}
        onPointerDown={stop}
      >
        <div className="pf-dialog-in">
          <p className="pf-kicker">{tier.name}</p>
          <p className="pf-dialog-price">{tier.price}</p>
          <p className="pf-dialog-text">{tier.text}</p>
          <ul className="pf-includes">
            {tier.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="pf-dialog-note">Your written quote confirms the final price before you sign.</p>
          <button type="button" className="button ghost small" onClick={() => dialog.current?.close()}>
            Close
          </button>
        </div>
      </dialog>
    </div>
  )
}

/* The four packages as documents in a black folder. Opening it slides the tiers out, and the
   prices come up first, so the folder is the price list. */
export default function PricingFolder({ tiers }: { tiers: PriceTier[] }) {
  const sheets: FolderSheet[] = tiers.map((t, i) => ({
    image: "",
    title: t.name,
    code: "Tier " + String(i + 1).padStart(2, "0"),
    detail: t.price,
  }))

  return (
    <FrostedFolderLookbook
      title="Price list"
      subtitle="Four packages, one-time"
      line="CAD, plus HST"
      footer="Deposit to start"
      wordmark=""
      emblem={ASSET_BASE + "/brand/dovera-mark.png"}
      sheets={sheets}
      renderSheet={(_sheet, i) => (tiers[i] ? <PriceDoc tier={tiers[i]} index={i} /> : null)}
      finish="black"
      clips={false}
      tint="#d2aa6c"
      paper="#121212"
      background="transparent"
      openLabel="Open price list"
      closeLabel="Close price list"
      height="clamp(460px, 66svh, 600px)"
    />
  )
}

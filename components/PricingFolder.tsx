"use client"

import { FrostedFolderLookbook, type FolderSheet } from "./ui/frosted-folder-lookbook"
import { ASSET_BASE } from "../lib/site"

export type PriceTier = {
  name: string
  price: string
  text: string
  fit: string
}

function PriceDoc({ tier, index }: { tier: PriceTier; index: number }) {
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
      tint="#d2aa6c"
      paper="#121212"
      background="transparent"
      openLabel="Open price list"
      closeLabel="Close price list"
      height="clamp(540px, 78svh, 720px)"
    />
  )
}

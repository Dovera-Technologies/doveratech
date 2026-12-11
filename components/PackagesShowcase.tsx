"use client"

import { useEffect, useState, type ReactNode } from "react"
import PricingFolder, { type PriceTier } from "./PricingFolder"

/* Heading on the left, the closed book on the right. Opening the book fades the heading
   out and centres the spread. Closing it (the button, or Packages in the top bar) brings
   the heading back. */
export default function PackagesShowcase({ intro, tiers }: { intro: ReactNode; tiers: PriceTier[] }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onNav = () => setOpen(false)
    window.addEventListener("packages-nav", onNav)
    return () => window.removeEventListener("packages-nav", onNav)
  }, [])

  return (
    <div className={"packages-grid" + (open ? " is-open" : "")}>
      <div className="packages-intro" inert={open}>
        {intro}
      </div>
      <div className="price-folder">
        <PricingFolder tiers={tiers} open={open} onOpenChange={setOpen} />
      </div>
    </div>
  )
}

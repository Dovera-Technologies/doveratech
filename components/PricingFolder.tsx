"use client"

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react"
import { ASSET_BASE } from "../lib/site"

export type PriceTier = {
  name: string
  price: string
  text: string
  fit: string
  includes: string[]
}

/* Specks of gold drifting over the table. Fixed positions, so server and client render the same markup. */
const DUST = [
  { x: 7, y: 18, d: 0 },
  { x: 16, y: 72, d: 1.4 },
  { x: 29, y: 10, d: 2.6 },
  { x: 41, y: 86, d: 0.7 },
  { x: 57, y: 14, d: 3.1 },
  { x: 69, y: 64, d: 1.9 },
  { x: 81, y: 26, d: 4.2 },
  { x: 92, y: 80, d: 2.2 },
  { x: 49, y: 94, d: 3.6 },
  { x: 12, y: 44, d: 5 },
]

const TITLE = "Price list"
const SUBTITLE = "Four packages, one-time"
const LINE = "CAD, plus HST"

function Tier({ tier, index }: { tier: PriceTier; index: number }) {
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <article className="pb-cell" style={{ "--i": index } as CSSProperties}>
      <p className="pb-kicker">Tier {String(index + 1).padStart(2, "0")}</p>
      <div className="pb-row">
        <h3 className="pb-name">{tier.name}</h3>
        <p className="pb-price">{tier.price}</p>
      </div>
      <p className="pb-text">{tier.text}</p>
      <button type="button" className="pb-more" onClick={() => dialog.current?.showModal()}>
        What&apos;s included
      </button>
      <dialog
        ref={dialog}
        className="pf-dialog"
        aria-label={tier.name + " package details"}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close()
        }}
      >
        <div className="pf-dialog-in">
          <p className="pf-dialog-kicker">{tier.name}</p>
          <p className="pf-dialog-price">{tier.price}</p>
          <p className="pf-dialog-text">{tier.text}</p>
          <p className="pf-dialog-fit">
            <span>Best for</span>
            {tier.fit}
          </p>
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
    </article>
  )
}

/* The four packages in a black leather price book. The cover swings open on its spine to a
   two-page spread: straight pages, ivory paper, each tier set as an entry. */
export default function PricingFolder({ tiers }: { tiers: PriceTier[] }) {
  const [open, setOpen] = useState(false)
  const tilt = useRef<HTMLDivElement>(null)
  const left = tiers.slice(0, 2)
  const right = tiers.slice(2)

  // Escape closes the book, unless a package dialog is what is open
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.querySelector("dialog[open]")) setOpen(false)
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open])

  // The closed book leans a little toward the pointer. Open, it sits square on the table.
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = tilt.current
    if (!el || open || e.pointerType !== "mouse") return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty("--pb-ry", (x * 7).toFixed(2) + "deg")
    el.style.setProperty("--pb-rx", (-y * 5).toFixed(2) + "deg")
  }
  const onPointerLeave = () => {
    const el = tilt.current
    if (!el) return
    el.style.setProperty("--pb-rx", "0deg")
    el.style.setProperty("--pb-ry", "0deg")
  }

  const spread = (list: PriceTier[], offset: number) =>
    list.map((t, i) => <Tier key={t.name} tier={t} index={offset + i} />)

  return (
    <section className={"pb-scene" + (open ? " pb-open" : "")} aria-label="Price list">
      <div className="pb-dust" aria-hidden="true">
        {DUST.map((p, i) => (
          <i key={i} style={{ left: p.x + "%", top: p.y + "%", "--d": p.d } as CSSProperties} />
        ))}
      </div>

      <div ref={tilt} className="pb-tilt" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
        <div className="pb-book">
          <div className="pb-ground" aria-hidden="true" />
          <div className="pb-block" aria-hidden="true" />

          <div className="pb-pages" inert={!open}>
            <div className="pb-page pb-page-l">
              <header className="pb-head">
                <p className="pb-head-title">{TITLE}</p>
                <p className="pb-head-sub">{SUBTITLE}</p>
                <p className="pb-head-meta">{LINE}</p>
              </header>
              {spread(left, 0)}
            </div>

            <div className="pb-page pb-page-r">
              <header className="pb-head">
                <p className="pb-head-title">Packages</p>
                <p className="pb-head-sub">Continued from the previous page</p>
              </header>
              {spread(right, left.length)}
              <p className="pb-folio" aria-hidden="true">
                ◆
              </p>
            </div>

            {/* phones: one page, scrolled, holding every package */}
            <div className="pb-page pb-page-m">
              <header className="pb-head">
                <p className="pb-head-title">{TITLE}</p>
                <p className="pb-head-sub">{SUBTITLE}</p>
                <p className="pb-head-meta">{LINE}</p>
              </header>
              {spread(tiers, 0)}
            </div>
          </div>

          <span className="pb-trail" aria-hidden="true" />

          <div
            className="pb-cover"
            onClick={open ? undefined : () => setOpen(true)}
            aria-hidden={open}
          >
            <div className="pb-face pb-front">
              <div className="pb-sweep" aria-hidden="true" />
              <div className="pb-frame" aria-hidden="true" />
              <svg className="pb-corner pb-tl" viewBox="0 0 60 60" aria-hidden="true">
                <path d="M2 58C2 26 26 2 58 2" />
                <path d="M10 58C10 32 32 10 58 10" opacity=".55" />
                <path d="M2 2l4 4-4 4-4-4z" fill="currentColor" />
              </svg>
              <svg className="pb-corner pb-tr" viewBox="0 0 60 60" aria-hidden="true">
                <path d="M2 58C2 26 26 2 58 2" />
                <path d="M10 58C10 32 32 10 58 10" opacity=".55" />
                <path d="M2 2l4 4-4 4-4-4z" fill="currentColor" />
              </svg>
              <svg className="pb-corner pb-bl" viewBox="0 0 60 60" aria-hidden="true">
                <path d="M2 58C2 26 26 2 58 2" />
                <path d="M10 58C10 32 32 10 58 10" opacity=".55" />
                <path d="M2 2l4 4-4 4-4-4z" fill="currentColor" />
              </svg>
              <svg className="pb-corner pb-br" viewBox="0 0 60 60" aria-hidden="true">
                <path d="M2 58C2 26 26 2 58 2" />
                <path d="M10 58C10 32 32 10 58 10" opacity=".55" />
                <path d="M2 2l4 4-4 4-4-4z" fill="currentColor" />
              </svg>

              <div className="pb-center">
                <div className="pb-seal">
                  <svg className="pb-ring" viewBox="0 0 200 200" aria-hidden="true">
                    <circle cx="100" cy="100" r="98" className="pb-ring-line" />
                    <circle cx="100" cy="100" r="88" className="pb-ring-ticks" />
                    <circle cx="100" cy="100" r="76" className="pb-ring-arc" />
                  </svg>
                  <img className="pb-emblem" src={ASSET_BASE + "/brand/dovera-mark.png"} alt="" aria-hidden="true" draggable={false} />
                </div>
                <p className="pb-title">{TITLE}</p>
                <span className="pb-rule" aria-hidden="true" />
                <p className="pb-sub">{SUBTITLE}</p>
                <p className="pb-line">{LINE}</p>
              </div>

              <p className="pb-foot">Deposit to start</p>
              <span className="pb-hinge" aria-hidden="true" />
            </div>
            <div className="pb-face pb-back" aria-hidden="true">
              <div className="pb-endpaper" />
            </div>
          </div>
        </div>
      </div>

      <div className="pb-controls">
        <button type="button" className="pb-toggle" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <i aria-hidden="true" />
          {open ? "Close price list" : "Open price list"}
        </button>
      </div>
    </section>
  )
}

"use client";

import { useEffect, useState } from "react";
import { ASSET_BASE, COMPANY_NAME } from "../lib/site";

const links = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#ai", label: "AI features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#add-ons", label: "Add-ons" },
  { href: "#why-us", label: "Why us" },
  { href: "#questions", label: "Questions" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}
    >
      <div className="wrap">
        <a className="wordmark" href="#top" onClick={close}>
          <img src={`${ASSET_BASE}/brand/dovera-mark.png`} alt="" width={44} height={44} />
          <span>{COMPANY_NAME}</span>
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="menu-bars" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>

        <nav id="site-nav" className="site-nav" aria-label="Main">
          <ul className="nav-links">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={close}>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a className="button small" href="#contact" onClick={close}>
                Get a free mockup
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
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

  const [active, setActive] = useState<string | null>(null);

  // Sliding pill: follows the hovered or focused link, and returns to the current section.
  const navRef = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);
  const placePill = (a: HTMLElement | null) => {
    const ul = navRef.current;
    if (!ul || !a) return setPill(null);
    const u = ul.getBoundingClientRect();
    const r = a.getBoundingClientRect();
    setPill({ x: r.left - u.left, w: r.width });
  };
  const resetPill = () => {
    const current = navRef.current?.querySelector<HTMLElement>('a[aria-current="true"]') ?? null;
    placePill(current);
  };

  // Highlight the nav link for the section currently in view.
  useEffect(() => {
    const targets = links
      .map((l) => document.getElementById(l.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}
    >
      <div className="wrap">
        <a className="wordmark" href={`${ASSET_BASE}/`} onClick={close}>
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
          <div className="nav-track" ref={navRef} onMouseLeave={resetPill}>
            <span
              className={`nav-pill${pill ? " is-on" : ""}`}
              aria-hidden="true"
              style={pill ? { transform: `translateX(${pill.x}px)`, width: pill.w } : undefined}
            />
          <ul className="nav-links">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={`${ASSET_BASE}/${l.href}`}
                  onClick={close}
                  onMouseEnter={(e) => placePill(e.currentTarget)}
                  onFocus={(e) => placePill(e.currentTarget)}
                  onBlur={resetPill}
                  aria-current={active === l.href ? "true" : undefined}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a className="button small" href={`${ASSET_BASE}/#contact`} onClick={close}>
                Get a free mockup
              </a>
            </li>
          </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}

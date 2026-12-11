"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ASSET_BASE, COMPANY_NAME } from "../lib/site";

const links = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#ai", label: "AI features" },
  { href: "#packages", label: "Packages" },
  { href: "#add-ons", label: "Add-ons" },
  { href: "#why-us", label: "Why us" },
  { href: "#questions", label: "Questions" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // The sliding pill sits under the link for the section in view. It moves when the
  // page scrolls to a new section or when a link is clicked. Hovering does not move it.
  const navRef = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);

  const placePill = useCallback(() => {
    const track = navRef.current;
    const current = track?.querySelector<HTMLElement>('a[aria-current="true"]');
    if (!track || !current) {
      setPill(null);
      return;
    }
    const t = track.getBoundingClientRect();
    const r = current.getBoundingClientRect();
    setPill({ x: r.left - t.left, w: r.width });
  }, []);

  useEffect(() => {
    placePill();
  }, [active, placePill]);

  useEffect(() => {
    window.addEventListener("resize", placePill);
    return () => window.removeEventListener("resize", placePill);
  }, [placePill]);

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
    <header className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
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
          <div className="nav-track" ref={navRef}>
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
                    onClick={() => {
                      setActive(l.href);
                      close();
                    }}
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

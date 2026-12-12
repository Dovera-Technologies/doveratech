"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { ASSET_BASE, COMPANY_NAME } from "../lib/site";

const links = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#ai", label: "AI features" },
  { href: "#packages", label: "Packages" },
  { href: "#add-ons", label: "Add-ons" },
  { href: "#why-us", label: "Why us" },
  { href: "payments", label: "Payments" },
  { href: "#questions", label: "FAQ" },
];

type Box = { x: number; y: number; w: number; h: number };

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [pill, setPill] = useState<Box | null>(null);

  const navRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  // While a click scrolls the page to a section, the pill stays on that section.
  // It is released once the scroll settles, so it never stops at sections passed on the way.
  const lockRef = useRef<{ href: string; timer: number } | null>(null);
  const spyRef = useRef<() => void>(() => {});

  // The pill covers the link for the section in view.
  const placePill = useCallback(() => {
    const track = navRef.current;
    const current = track?.querySelector<HTMLElement>('a[aria-current="true"]');
    if (!track || !current) {
      setPill(null);
      return;
    }
    const t = track.getBoundingClientRect();
    const r = current.getBoundingClientRect();
    setPill({ x: r.left - t.left, y: r.top - t.top, w: r.width, h: r.height });
  }, []);

  useEffect(() => {
    placePill();
  }, [active, placePill]);

  useEffect(() => {
    window.addEventListener("resize", placePill);
    return () => window.removeEventListener("resize", placePill);
  }, [placePill]);

  // Scroll-spy by position: the last section whose top has passed the reading line.
  useEffect(() => {
    const sections = links
      .map((l) => ({ href: l.href, el: document.getElementById(l.href.slice(1)) }))
      .filter((s): s is { href: string; el: HTMLElement } => s.el !== null);

    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      if (lockRef.current) return;
      const line = window.innerHeight * 0.4;
      let current: string | null = null;
      for (const s of sections) {
        if (s.el.getBoundingClientRect().top <= line) current = s.href;
      }
      setActive(current);
    };
    const releaseLock = () => {
      if (lockRef.current) {
        window.clearTimeout(lockRef.current.timer);
        lockRef.current = null;
      }
      update();
    };
    const onScroll = () => {
      if (lockRef.current) {
        // keep the lock alive while the page is still moving
        window.clearTimeout(lockRef.current.timer);
        lockRef.current.timer = window.setTimeout(releaseLock, 220);
      }
      if (!frame) frame = requestAnimationFrame(update);
    };

    spyRef.current = update;
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      if (lockRef.current) window.clearTimeout(lockRef.current.timer);
      lockRef.current = null;
      spyRef.current = () => {};
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const clickLink = (href: string) => {
    if (href === "#packages") window.dispatchEvent(new Event("packages-nav"));
    setActive(href);
    if (lockRef.current) window.clearTimeout(lockRef.current.timer);
    // Release once the scroll has settled. If the page is already there, no scroll events fire,
    // so this timer still ends the lock.
    const timer = window.setTimeout(() => {
      lockRef.current = null;
      spyRef.current();
    }, 260);
    lockRef.current = { href, timer };
    setOpen(false);
  };

  // Cursor light: the bar's glass and gold edge brighten near the mouse. Mouse only, never touch.
  const onBarMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const bar = barRef.current;
    if (!bar || e.pointerType !== "mouse") return;
    const r = bar.getBoundingClientRect();
    bar.style.setProperty("--lx", `${(e.clientX - r.left).toFixed(0)}px`);
    bar.style.setProperty("--ly", `${(e.clientY - r.top).toFixed(0)}px`);
    bar.style.setProperty("--lit", "1");
  };
  const onBarLeave = () => {
    barRef.current?.style.setProperty("--lit", "0");
  };

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="wrap">
        <a className="crest" href={`${ASSET_BASE}/`} aria-label={COMPANY_NAME}>
          <img src={`${ASSET_BASE}/brand/dovera-mark.png`} alt="" width={56} height={56} />
        </a>

        <div className="bar" ref={barRef} onPointerMove={onBarMove} onPointerLeave={onBarLeave}>
          <a className="wordmark" href={`${ASSET_BASE}/`} onClick={() => setOpen(false)}>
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
                style={pill ? { transform: `translate(${pill.x}px, ${pill.y}px)`, width: pill.w, height: pill.h } : undefined}
              />
              <ul className="nav-links">
                {links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={`${ASSET_BASE}/${l.href}`}
                      onClick={() => clickLink(l.href)}
                      aria-current={active === l.href ? "true" : undefined}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a className="button small" href={`${ASSET_BASE}/#contact`} onClick={() => setOpen(false)}>
                    Get a mockup
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}

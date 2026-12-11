"use client";

import { useEffect } from "react";

/**
 * Page-wide interaction layer. It adds:
 *  - a soft gold cursor spotlight over the page
 *  - a magnetic pull on buttons
 *  - a 3D tilt with glare on cards marked data-tilt
 *  - a gold edge glow that follows the cursor on cards marked data-spot
 *  - staggered reveals for lists marked data-stagger
 * Pointer effects only run with a fine pointer (mouse or trackpad) and are
 * skipped for reduced motion. Each one degrades to plain static content.
 */
export default function Effects() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;

    // Staggered reveals: each child gets an index, then the list fades in once on screen.
    const stagger = document.querySelectorAll<HTMLElement>("[data-stagger]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12 },
    );
    // Tilt cards get a glare layer that follows the pointer.
    document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
      const glare = document.createElement("span");
      glare.className = "tilt-glare";
      glare.setAttribute("aria-hidden", "true");
      el.appendChild(glare);
    });

    stagger.forEach((el) => {
      Array.from(el.children).forEach((c, i) => (c as HTMLElement).style.setProperty("--i", String(i)));
      io.observe(el);
    });

    if (!fine || reduce) {
      return () => io.disconnect();
    }

    // Cursor spotlight: one fixed glow that follows the pointer.
    const spot = document.createElement("div");
    spot.className = "spot-light";
    spot.setAttribute("aria-hidden", "true");
    document.body.appendChild(spot);

    let rafId = 0;
    let sx = -999;
    let sy = -999;

    // Elements currently under the pointer, so their effects can be reset on exit.
    let btn: HTMLElement | null = null;
    let tilt: HTMLElement | null = null;
    let glow: HTMLElement | null = null;

    const clear = (el: HTMLElement, props: string[]) => props.forEach((p) => el.style.removeProperty(p));

    const onMove = (e: PointerEvent) => {
      sx = e.clientX;
      sy = e.clientY;
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          spot.style.setProperty("--sx", `${sx}px`);
          spot.style.setProperty("--sy", `${sy}px`);
          spot.classList.add("is-on");
        });
      }

      const target = e.target as Element;

      // Magnetic buttons: drift a few pixels toward the cursor.
      const b = target.closest<HTMLElement>(".button");
      if (b !== btn && btn) clear(btn, ["--mg-x", "--mg-y"]);
      btn = b;
      if (b) {
        const r = b.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        b.style.setProperty("--mg-x", `${Math.max(-8, Math.min(8, dx * 0.2)).toFixed(2)}px`);
        b.style.setProperty("--mg-y", `${Math.max(-8, Math.min(8, dy * 0.28)).toFixed(2)}px`);
      }

      // 3D tilt with a glare that follows the pointer.
      const t = target.closest<HTMLElement>("[data-tilt]");
      if (t !== tilt && tilt) clear(tilt, ["--rx", "--ry", "--gx", "--gy", "--lift", "--glow-t"]);
      tilt = t;
      if (t) {
        const r = t.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        t.style.setProperty("--rx", `${((0.5 - py) * 7).toFixed(2)}deg`);
        t.style.setProperty("--ry", `${((px - 0.5) * 9).toFixed(2)}deg`);
        t.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
        t.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
        t.style.setProperty("--lift", "-4px");
        t.style.setProperty("--glow-t", "1");
      }

      // Gold edge glow that follows the pointer across a card border.
      const g = target.closest<HTMLElement>("[data-spot]");
      if (g !== glow && glow) clear(glow, ["--sp-x", "--sp-y", "--glow"]);
      glow = g;
      if (g) {
        const r = g.getBoundingClientRect();
        g.style.setProperty("--sp-x", `${(e.clientX - r.left).toFixed(0)}px`);
        g.style.setProperty("--sp-y", `${(e.clientY - r.top).toFixed(0)}px`);
        g.style.setProperty("--glow", "1");
      }
    };

    const onLeaveWindow = () => {
      spot.classList.remove("is-on");
      if (btn) clear(btn, ["--mg-x", "--mg-y"]);
      if (tilt) clear(tilt, ["--rx", "--ry", "--gx", "--gy", "--lift", "--glow-t"]);
      if (glow) clear(glow, ["--sp-x", "--sp-y", "--glow"]);
      btn = tilt = glow = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeaveWindow);
    window.addEventListener("blur", onLeaveWindow);

    return () => {
      io.disconnect();
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeaveWindow);
      window.removeEventListener("blur", onLeaveWindow);
      spot.remove();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return null;
}

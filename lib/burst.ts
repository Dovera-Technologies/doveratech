// A short gold particle burst from the centre of an element. Purely decorative,
// skipped for reduced motion, and removed from the DOM when it finishes.
export function burst(el: Element | null, count = 18) {
  if (!el || typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const r = el.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;

  for (let i = 0; i < count; i++) {
    const dot = document.createElement("span");
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const dist = 60 + Math.random() * 70;
    dot.className = "burst-dot";
    dot.style.left = `${cx}px`;
    dot.style.top = `${cy}px`;
    dot.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    dot.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
    dot.style.animationDelay = `${Math.random() * 80}ms`;
    document.body.appendChild(dot);
    window.setTimeout(() => dot.remove(), 1100);
  }
}

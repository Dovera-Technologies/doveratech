import { useId } from "react";

/* A hairline ornament: two fading gold rules meeting a diamond, with a lens-shaped scroll either side. */
export default function Flourish({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const id = useId().replace(/:/g, "");
  const gold = tone === "dark" ? "#d2aa6c" : "#8a6a35";
  return (
    <div className="flourish" aria-hidden="true">
      <svg viewBox="0 0 640 44" width="100%" height="44" preserveAspectRatio="xMidYMid meet" focusable="false">
        <defs>
          <linearGradient id={id + "l"} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor={gold} stopOpacity="0.12" />
            <stop offset="1" stopColor={gold} stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id={id + "r"} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor={gold} stopOpacity="0.95" />
            <stop offset="1" stopColor={gold} stopOpacity="0.12" />
          </linearGradient>
        </defs>
        <path d="M 0 22 L 262 22" fill="none" stroke={`url(#${id}l)`} strokeWidth="1" />
        <path d="M 378 22 L 640 22" fill="none" stroke={`url(#${id}r)`} strokeWidth="1" />
        <path d="M 270 22 Q 290 2 312 22 Q 290 42 270 22 Z" fill="none" stroke={gold} strokeWidth="1" opacity="0.9" />
        <path d="M 370 22 Q 350 2 328 22 Q 350 42 370 22 Z" fill="none" stroke={gold} strokeWidth="1" opacity="0.9" />
        <circle cx="262" cy="22" r="2" fill={gold} />
        <circle cx="378" cy="22" r="2" fill={gold} />
        <path d="M 320 13 L 329 22 L 320 31 L 311 22 Z" fill={gold} />
        <path d="M 6 22 L 12 18 L 18 22 L 12 26 Z" fill={gold} opacity="0.7" />
        <path d="M 622 22 L 628 18 L 634 22 L 628 26 Z" fill={gold} opacity="0.7" />
      </svg>
    </div>
  );
}

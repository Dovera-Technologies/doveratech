"use client";

import { useEffect, useRef, useState } from "react";
import { burst } from "../lib/burst";

// What AI assistants and search tools can read about a business. Each item is something
// the visitor confirms about their own site. Nothing is sent or scored anywhere else.
const checks = [
  { id: "facts", label: "Name, address and phone are written as text on the site, not only in an image." },
  { id: "hours", label: "Opening hours are written as text and kept up to date." },
  { id: "services", label: "Services or the menu have their own text pages, not a PDF only." },
  { id: "answers", label: "The questions customers ask are answered on a page." },
  { id: "profile", label: "The Google Business Profile is complete and matches the website." },
  { id: "listings", label: "Directory listings use the same name, address and phone." },
  { id: "markup", label: "The page code includes structured business data (schema.org)." },
  { id: "crawl", label: "A sitemap and robots file let search and AI crawlers reach every page." },
];

function verdict(n: number) {
  if (n <= 2) {
    return "Most of this is missing. Start with the facts, hours and profile. Those are the first things an assistant looks for.";
  }
  if (n <= 5) {
    return "A good base. The add-on fills the gaps, usually in the page code, the directories and the answer pages.";
  }
  return "Strong. Keep the hours and listings current so the information stays accurate.";
}

export default function AiVisibility() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const count = checks.filter((c) => done[c.id]).length;
  const pct = Math.round((count / checks.length) * 100);

  const toggle = (id: string) => setDone((d) => ({ ...d, [id]: !d[id] }));

  const root = useRef<HTMLDivElement>(null);
  const celebrated = useRef(false);
  useEffect(() => {
    if (count === checks.length && !celebrated.current) {
      celebrated.current = true;
      burst(root.current?.querySelector(".aiv-score") ?? null, 26);
    }
    if (count < checks.length) celebrated.current = false;
  }, [count]);

  return (
    <div className="aiv" data-tilt ref={root}>
      <div className="aiv-head">
        <div>
          <p className="aiv-kicker">Self-check, about 30 seconds</p>
          <h3 id="aiv-title">Can an AI assistant find and describe your business?</h3>
          <p className="aiv-lede">
            Tick what your business already has. This checks your setup. It does not test any AI system or
            guarantee a recommendation.
          </p>
        </div>
        <div className="aiv-score" aria-live="polite">
          <span className="aiv-num">
            {count}
            <small> / {checks.length}</small>
          </span>
          <span className="aiv-bar" role="progressbar" aria-labelledby="aiv-title" aria-valuemin={0} aria-valuemax={checks.length} aria-valuenow={count}>
            <span style={{ width: `${pct}%` }} />
          </span>
        </div>
      </div>

      <ul className="aiv-list">
        {checks.map((c) => (
          <li key={c.id}>
            <label className={`aiv-item${done[c.id] ? " is-on" : ""}`}>
              <input type="checkbox" checked={!!done[c.id]} onChange={() => toggle(c.id)} />
              <span className="aiv-box" aria-hidden="true" />
              <span>{c.label}</span>
            </label>
          </li>
        ))}
      </ul>

      <p className="aiv-verdict" aria-live="polite">
        {verdict(count)}
      </p>
      <div className="actions" style={{ marginTop: 20 }}>
        <a className="button" href="#contact">
          Ask us to check your site
        </a>
      </div>
    </div>
  );
}

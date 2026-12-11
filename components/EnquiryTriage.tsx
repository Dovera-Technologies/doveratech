"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

type Sample = { from: string; message: string; tags: string[]; draft: string };

// Scripted examples. Nothing here is a real enquiry, and nothing is sent.
const samples: Sample[] = [
  {
    from: "Guest, website form",
    message: "Hi, do you have a table for four tonight around 7?",
    tags: ["Booking", "Party of four", "Tonight, 7 pm"],
    draft:
      "Hi, thanks for reaching out. We have a table for four at 7:00 pm tonight. Shall I hold it for you? Send a name and we will confirm.",
  },
  {
    from: "Guest, website chat",
    message: "Is the gluten-free pasta still on the menu?",
    tags: ["Menu question", "Dietary"],
    draft:
      "Yes, the gluten-free pasta is on the menu today. Tell us about any other allergies and we will pass them to the kitchen.",
  },
  {
    from: "Homeowner, quote form",
    message: "Water is leaking under the kitchen sink. Can someone come this week?",
    tags: ["Quote request", "Urgent", "This week"],
    draft:
      "Thanks for getting in touch. We can look at this this week. Send your address and a photo if you can, and we will confirm a time.",
  },
];

type Phase = "typing" | "tagging" | "drafting" | "hold";

export default function EnquiryTriage() {
  const reduce = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const [msg, setMsg] = useState("");
  const [tags, setTags] = useState(0);
  const [draft, setDraft] = useState("");
  const [phase, setPhase] = useState<Phase>("typing");
  const [history, setHistory] = useState<Sample[]>([]);
  const s = samples[idx];

  useEffect(() => {
    if (reduce) return;
    let t: number | undefined;
    if (phase === "typing") {
      t = window.setTimeout(
        () => (msg.length < s.message.length ? setMsg(s.message.slice(0, msg.length + 1)) : setPhase("tagging")),
        msg.length < s.message.length ? 28 : 400,
      );
    } else if (phase === "tagging") {
      t = window.setTimeout(
        () => (tags < s.tags.length ? setTags(tags + 1) : setPhase("drafting")),
        tags < s.tags.length ? 420 : 300,
      );
    } else if (phase === "drafting") {
      t = window.setTimeout(
        () => (draft.length < s.draft.length ? setDraft(s.draft.slice(0, draft.length + 2)) : setPhase("hold")),
        draft.length < s.draft.length ? 16 : 200,
      );
    } else {
      t = window.setTimeout(() => {
        setHistory((h) => [s, ...h].slice(0, 2));
        setIdx((i) => (i + 1) % samples.length);
        setMsg("");
        setTags(0);
        setDraft("");
        setPhase("typing");
      }, 2400);
    }
    return () => window.clearTimeout(t);
  }, [phase, msg, tags, draft, idx, reduce, s]);

  const shownMsg = reduce ? s.message : msg;
  const shownTags = reduce ? s.tags.length : tags;
  const shownDraft = reduce ? s.draft : draft;
  const showDraft = reduce || phase === "drafting" || phase === "hold";

  return (
    <div className="triage">
      <div className="triage-head">
        <span>Incoming enquiries</span>
        <span className="ai-tag">Scripted sample</span>
      </div>
      <ul className="triage-feed" aria-live="off">
        {history.map((h, i) => (
          <li key={"done-" + i} className="triage-item done">
            <p className="triage-from">{h.from}</p>
            <p className="triage-msg">{h.message}</p>
            <div className="triage-tags">
              {h.tags.map((t) => (
                <span key={t} className="triage-chip">
                  {t}
                </span>
              ))}
            </div>
          </li>
        ))}
        <li className="triage-item live" aria-live="polite">
          <p className="triage-from">{s.from}</p>
          <p className="triage-msg">
            {shownMsg}
            {phase === "typing" && !reduce ? <span className="caret" aria-hidden="true" /> : null}
          </p>
          <div className="triage-tags">
            {s.tags.slice(0, shownTags).map((t) => (
              <span key={t} className="triage-chip">
                {t}
              </span>
            ))}
          </div>
          {showDraft ? (
            <div className="triage-draft">
              <p className="triage-label">Draft reply, you approve first</p>
              <p>
                {shownDraft}
                {phase === "drafting" && !reduce ? <span className="caret" aria-hidden="true" /> : null}
              </p>
              <div className="triage-actions">
                <span className="chip">Approve</span>
                <span className="demo-note">Nothing is sent in this sample.</span>
              </div>
            </div>
          ) : null}
        </li>
      </ul>
    </div>
  );
}

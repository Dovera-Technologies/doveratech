"use client";

import { burst } from "../lib/burst";
import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent, type PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

type TabId = "site" | "chat" | "reviews" | "booking";

const tabs: { id: TabId; label: string }[] = [
  { id: "site", label: "Website" },
  { id: "chat", label: "AI receptionist" },
  { id: "reviews", label: "Review replies" },
  { id: "booking", label: "Booking" },
];

export default function HeroShowcase() {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 140, damping: 20, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 140, damping: 20, mass: 0.6 });
  const rotateY = useTransform(sx, [0, 1], [-9, 9]);
  const rotateX = useTransform(sy, [0, 1], [7, -7]);
  const [tab, setTab] = useState<TabId>("site");

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    // Over a control, hold the window still so the tab or button under the pointer stays put.
    const onControl = (e.target as Element).closest?.("button, input, label, a");
    if (onControl) {
      px.set(0.5);
      py.set(0.5);
      return;
    }
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  }

  function onPointerLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  function onTabKey(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = -1;
    if (e.key === "ArrowRight") next = (index + 1) % tabs.length;
    if (e.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    if (next === -1) return;
    e.preventDefault();
    setTab(tabs[next].id);
    document.getElementById(`showcase-tab-${tabs[next].id}`)?.focus();
  }

  const tiltStyle = reduce ? undefined : { rotateX, rotateY };

  return (
    <div className="stage" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <motion.div
        className="stage-float"
        animate={reduce ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.div className="stage-tilt" style={tiltStyle}>
          <div className="win">
            <div className="win-bar">
              <span className="win-dots" aria-hidden="true">
                <span className="d d-close" />
                <span className="d d-min" />
                <span className="d d-max" />
              </span>
              <span className="win-url">sample-restaurant.example</span>
              <span className="mock-sample">Sample, not a real business</span>
            </div>

            <div className="win-tabs" role="tablist" aria-label="Sample features">
              {tabs.map((t, i) => (
                <button
                  key={t.id}
                  id={`showcase-tab-${t.id}`}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.id}
                  aria-controls={`showcase-panel-${t.id}`}
                  tabIndex={tab === t.id ? 0 : -1}
                  className="win-tab"
                  onClick={() => setTab(t.id)}
                  onKeyDown={(e) => onTabKey(e, i)}
                >
                  {tab === t.id && (
                    <motion.span
                      layoutId="win-tab-glide"
                      className="win-tab-glide"
                      aria-hidden="true"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="win-tab-label">{t.label}</span>
                </button>
              ))}
            </div>

            <div
              className="win-body"
              role="tabpanel"
              id={`showcase-panel-${tab}`}
              aria-labelledby={`showcase-tab-${tab}`}
            >
              <div key={tab} className="win-panel">
                {tab === "site" && <SiteSample />}
                {tab === "chat" && <ChatSample />}
                {tab === "reviews" && <ReviewSample />}
                {tab === "booking" && <BookingSample />}
              </div>
            </div>
          </div>

          <div className="stage-chip" aria-hidden="true">
            Tap the tabs to try each sample
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

const dishes = [
  { name: "Grilled trout", note: "Lemon, herbs, seasonal greens", pick: true },
  { name: "Lentil soup", note: "House bread" },
  { name: "Seasonal pie", note: "Ask about today's flavour" },
];

function SiteSample() {
  return (
    <div className="mock-site">
      <header>
        <span>Harbour Kitchen</span>
        <span className="mock-open">
          <i aria-hidden="true" />
          Open now
        </span>
      </header>
      <div className="hero-block">
        <strong>Lunch and dinner, six days a week.</strong>
        <span style={{ fontSize: "0.95rem" }}>Order online or call to book.</span>
      </div>
      <div className="menu">
        {dishes.map((d, i) => (
          <div key={d.name} style={{ "--i": i } as CSSProperties}>
            <span className="dish-num" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="dish-body">
              <span className="dish-name">
                {d.name}
                {d.pick ? <em className="dish-pick">Chef&apos;s pick</em> : null}
              </span>
              <small>{d.note}</small>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

type Msg = { from: "guest" | "ai"; text: string };

const quickQuestions = ["Are you open today?", "Can I book a table for four?", "Do you have gluten-free options?"];

function assistantReply(question: string): string {
  const q = question.toLowerCase();
  if (/open|hour|close|today/.test(q)) {
    return "We're open today from 11:00am to 10:00pm. The kitchen closes at 9:30.";
  }
  if (/book|table|reserv|seat/.test(q)) {
    return "Yes. How many people, and what time would you like? I can hold a table for you.";
  }
  if (/gluten|vegan|allerg|diet/.test(q)) {
    return "The grilled trout and the seasonal greens are gluten-free. Tell me about any allergies and I'll pass them to the kitchen.";
  }
  if (/menu|dish|food|eat/.test(q)) {
    return "The menu has grilled trout, lentil soup and a seasonal pie. Ask about any of them, or about allergies.";
  }
  return "Good question. I'll pass it to the team and they'll reply by email. Can I take your name?";
}

function ChatSample() {
  const [messages, setMessages] = useState<Msg[]>([
    { from: "ai", text: "Hi, this is the Harbour Kitchen assistant. Ask about hours, the menu or a booking." },
  ]);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [messages, typing]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function send(text: string) {
    const clean = text.trim();
    if (!clean || typing) return;
    setMessages((m) => [...m, { from: "guest", text: clean }]);
    setDraft("");
    setTyping(true);
    timer.current = window.setTimeout(() => {
      setMessages((m) => [...m, { from: "ai", text: assistantReply(clean) }]);
      setTyping(false);
    }, 800);
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    burst(e.currentTarget.querySelector(".demo-send"));
    send(draft);
  }

  return (
    <div className="demo">
      <div className="chat-log" ref={logRef} aria-live="polite">
        {messages.map((m, i) => (
          <p key={i} className={m.from === "guest" ? "bubble guest" : "bubble ai"}>
            {m.text}
          </p>
        ))}
        {typing && (
          <p className="bubble ai typing" aria-label="Assistant is typing">
            <span /> <span /> <span />
          </p>
        )}
      </div>
      <div className="chips">
        {quickQuestions.map((q) => (
          <button key={q} type="button" className="chip" onClick={() => send(q)} disabled={typing}>
            {q}
          </button>
        ))}
      </div>
      <form className="demo-form" onSubmit={onSubmit}>
        <label className="sr-only" htmlFor="chat-input">
          Ask the sample assistant a question
        </label>
        <input
          id="chat-input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Ask a question"
          autoComplete="off"
        />
        <button type="submit" className="demo-send" disabled={typing || !draft.trim()}>
          Send
        </button>
      </form>
      <p className="demo-note">Scripted sample. Your live assistant answers from your own menu and hours.</p>
    </div>
  );
}

const reviewSamples: Record<1 | 3 | 5, { review: string; reply: string }> = {
  5: {
    review: "Best trout in town. Staff were warm and quick.",
    reply:
      "Thank you so much. We're glad the trout and the service hit the mark. We look forward to seeing you again soon.",
  },
  3: {
    review: "Food was good, but we waited a long time for our table.",
    reply:
      "Thanks for telling us. We're sorry about the wait. We've shared this with the team, and we hope to do better next time.",
  },
  1: {
    review: "Cold food, and the bill was wrong.",
    reply:
      "We're sorry this wasn't the visit you wanted. Please call the restaurant so we can put it right with you directly.",
  },
};

function ReviewSample() {
  const [stars, setStars] = useState<1 | 3 | 5>(5);
  const sample = reviewSamples[stars];

  return (
    <div className="demo">
      <p className="demo-label">A customer leaves a review</p>
      <div className="review">
        <div className="stars" role="group" aria-label="Choose a star rating for the sample review">
          {([1, 3, 5] as const).map((n) => (
            <button
              key={n}
              type="button"
              className="star-btn"
              aria-pressed={stars === n}
              onClick={() => setStars(n)}
            >
              {n} {n === 1 ? "star" : "stars"}
            </button>
          ))}
        </div>
        <p className="review-text">&ldquo;{sample.review}&rdquo;</p>
      </div>
      <p className="demo-label">Draft reply, ready for you to approve</p>
      <div className="reply" key={stars}>
        <p>{sample.reply}</p>
        <span className="reply-state">Sample only. Nothing is posted.</span>
      </div>
    </div>
  );
}

const days = ["Today", "Tomorrow", "Fri", "Sat"];
const times = ["5:30 pm", "6:00 pm", "6:30 pm", "7:00 pm", "8:00 pm", "8:30 pm"];
const unavailable = ["6:30 pm", "8:00 pm"];

function BookingSample() {
  const [day, setDay] = useState(days[1]);
  const [time, setTime] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  if (sent && time) {
    return (
      <div className="demo booking-done">
        <p className="demo-label">Request sent</p>
        <p className="booking-summary">
          Table for 2, {day.toLowerCase()} at {time}.
        </p>
        <p className="demo-note">
          This is a sample. A live build sends the request to your inbox and your calendar, and confirms with the
          guest.
        </p>
        <button type="button" className="chip" onClick={() => { setSent(false); setTime(null); }}>
          Start again
        </button>
      </div>
    );
  }

  return (
    <div className="demo">
      <p className="demo-label">Pick a day</p>
      <div className="chips">
        {days.map((d) => (
          <button key={d} type="button" className="chip" aria-pressed={day === d} onClick={() => setDay(d)}>
            {d}
          </button>
        ))}
      </div>
      <p className="demo-label">Pick a time for two</p>
      <div className="slots">
        {times.map((t) => {
          const off = unavailable.includes(t);
          return (
            <button
              key={t}
              type="button"
              className="slot"
              disabled={off}
              aria-pressed={time === t}
              onClick={() => setTime(t)}
            >
              {t}
            </button>
          );
        })}
      </div>
      <button type="button" className="button small demo-cta" disabled={!time} onClick={() => setSent(true)}>
        Request this table
      </button>
    </div>
  );
}

"use client"

import { useState, type FormEvent, type KeyboardEvent } from "react"
import { burst } from "../lib/burst"

/* Adapted from the "AI Input with Suggestions" component on 21st.dev (Kokonut UI), rebuilt
   with this site's own CSS. The three actions run on the text in the visitor's browser with
   simple rules. No model is called and nothing is sent anywhere. */

type ActionId = "summarize" | "proofread" | "condense"

type Action = {
  id: ActionId
  label: string
  run: (text: string) => string
}

const FILLER = /\b(really|very|just|actually|basically|literally|quite|sort of|kind of)\b\s*/gi

const actions: Action[] = [
  {
    id: "summarize",
    label: "Summarize",
    run: (text) => {
      const first = text.split(/(?<=[.!?])\s+/)[0] ?? text
      return first.length > 140 ? first.slice(0, 137).trimEnd() + "..." : first
    },
  },
  {
    id: "proofread",
    label: "Proofread",
    run: (text) =>
      text
        .replace(/\s+/g, " ")
        .replace(/\s+([.,!?])/g, "$1")
        .trim()
        .replace(/(^|[.!?]\s+)([a-z])/g, (_match, lead: string, letter: string) => lead + letter.toUpperCase())
        .replace(/([^.!?])$/, "$1."),
  },
  {
    id: "condense",
    label: "Condense",
    run: (text) => text.replace(FILLER, "").replace(/\s+/g, " ").trim(),
  },
]

export default function PromptBox() {
  const [text, setText] = useState("")
  const [picked, setPicked] = useState<ActionId | null>(null)
  const [result, setResult] = useState("")

  const current = actions.find((a) => a.id === picked) ?? null
  const ready = text.trim().length > 0

  function submit() {
    if (!ready) return
    setResult(current ? current.run(text.trim()) : text.trim())
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    burst(e.currentTarget.querySelector(".prompt-run"))
    submit()
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      submit()
    }
  }

  return (
    <form className="prompt" onSubmit={onSubmit}>
      <div className="prompt-box">
        <label className="sr-only" htmlFor="prompt-input">
          Text to work on
        </label>
        <textarea
          id="prompt-input"
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Paste a menu description or a quote request"
        />
        <div className="prompt-row">
          {current ? (
            <button type="button" className="prompt-pill" onClick={() => setPicked(null)} aria-label={"Remove " + current.label}>
              {current.label} &times;
            </button>
          ) : null}
          <button type="submit" className="button small prompt-run" disabled={!ready}>
            Run
          </button>
        </div>
      </div>

      <div className="prompt-actions" role="group" aria-label="Actions">
        {actions
          .filter((a) => a.id !== picked)
          .map((a) => (
            <button key={a.id} type="button" className="chip" onClick={() => setPicked(a.id)}>
              {a.label}
            </button>
          ))}
      </div>

      {result ? (
        <div className="prompt-result" aria-live="polite">
          <p className="demo-label">Result</p>
          <p>{result}</p>
        </div>
      ) : null}
      <p className="demo-note">Runs in your browser only. A live build uses your own tools and a fuller model.</p>
    </form>
  )
}

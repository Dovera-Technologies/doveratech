"use client"

import { useRef, useState, type CSSProperties } from "react"
import { ASSET_BASE } from "../lib/site"
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "framer-motion"

export type OrbitStep = {
  title: string
  summary: string
  you: string
  we: string
}

/* Six stages of a site project, on a gold orbit. Pick a stage and the orbit swings it to the top,
   and the card beside it shows what happens at that stage and who does what. */
const STEP = 60

function Node({
  index,
  rot,
  count,
  active,
  label,
  onPick,
}: {
  index: number
  rot: MotionValue<number>
  count: number
  active: boolean
  label: string
  onPick: () => void
}) {
  const angle = index * STEP
  const counter = useTransform(rot, (r) => -(angle + r))
  return (
    <div className="orb-node-arm" style={{ transform: `rotate(${angle}deg)` }}>
      <motion.button
        type="button"
        className="orb-node"
        data-active={active || undefined}
        aria-pressed={active}
        aria-label={`Stage ${index + 1} of ${count}: ${label}`}
        onClick={onPick}
        style={{ rotate: counter }}
      >
        <span>{String(index + 1).padStart(2, "0")}</span>
      </motion.button>
    </div>
  )
}

export default function OrbitTimeline({ steps }: { steps: OrbitStep[] }) {
  const count = steps.length
  const [active, setActive] = useState(0)
  const rot = useMotionValue(0)
  const reduce = useReducedMotion()
  const current = useRef(0)

  // swing the orbit the short way round so the picked stage lands at the top
  const pick = (i: number) => {
    if (i === active) return
    const target = -i * STEP
    const delta = ((((target - current.current) % 360) + 540) % 360) - 180
    current.current += delta
    setActive(i)
    animate(rot, current.current, reduce ? { duration: 0 } : { type: "spring", stiffness: 110, damping: 22, mass: 1.1 })
  }

  const step = steps[active]

  return (
    <div className="orb" data-active={active}>
      <div className="orb-stage">
        <div className="orb-orbit" style={{ "--orb-count": count } as CSSProperties}>
          <span className="orb-track" aria-hidden="true" />
          <span className="orb-ticks" aria-hidden="true" />
          <span className="orb-core" aria-hidden="true">
            <span className="orb-core-wave" />
            <span className="orb-core-wave orb-core-wave--late" />
            <img className="orb-core-logo" src={ASSET_BASE + "/brand/dovera-mark.png"} alt="" draggable={false} />
          </span>
          <motion.div className="orb-ring" style={{ rotate: rot }}>
            {steps.map((s, i) => (
              <Node
                key={s.title}
                index={i}
                rot={rot}
                count={count}
                active={i === active}
                label={s.title}
                onPick={() => pick(i)}
              />
            ))}
          </motion.div>
        </div>
      </div>

      <div className="orb-card">
        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            key={active}
            className="orb-card-in"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          >
            <p className="orb-kicker">
              Stage {String(active + 1).padStart(2, "0")} of {String(count).padStart(2, "0")}
            </p>
            <h3 className="orb-title">{step.title}</h3>
            <p className="orb-summary">{step.summary}</p>
            <dl className="orb-split">
              <div>
                <dt>You</dt>
                <dd>{step.you}</dd>
              </div>
              <div>
                <dt>We</dt>
                <dd>{step.we}</dd>
              </div>
            </dl>
          </motion.article>
        </AnimatePresence>

        <div className="orb-pager">
          <button type="button" className="orb-step-btn" onClick={() => pick((active + count - 1) % count)}>
            ← Previous
          </button>
          <div className="orb-dots" aria-hidden="true">
            {steps.map((_, i) => (
              <span key={i} data-on={i === active || undefined} />
            ))}
          </div>
          <button type="button" className="orb-step-btn" onClick={() => pick((active + 1) % count)}>
            Next →
          </button>
        </div>
        <p className="sr-only" role="status">
          {step.title}
        </p>
      </div>
    </div>
  )
}

"use client"

import * as React from "react"
import { motion, useReducedMotion } from "framer-motion"
import { CalendarDays, Check, ChevronDown, FileText, ShieldCheck } from "lucide-react"
import { DemoShell } from "@/components/tools/demo-shell"

/** BuwisKlaro's own palette, taken from the app (deep green on warm white). */
const C = {
  surface: "#FFFFFF",
  bg: "#F7F7F4",
  green: "#0E5E45",
  greenSoft: "#E3F2EA",
  greenBorder: "#B9DEC9",
  ink: "#16231D",
  muted: "#5E6B65",
  border: "#E3E6E2",
  sun: "#FCEFC7",
}

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--demo-accent)]"

interface Step {
  title: string
  area: string
  what: string
  source: string
}

/** A fictional freelancer's plan. Sources are the official documents a step points to. */
const STEPS: Step[] = [
  {
    title: "Review your employment details",
    area: "Profile",
    what: "Confirm your employer and what they withhold, so the plan starts from what is already filed for you.",
    source: "BIR Form 2316, from your employer",
  },
  {
    title: "Identify your freelance activity",
    area: "Planning",
    what: "Describe the work you plan to take on. Earning from both a job and freelance work makes you a mixed-income earner.",
    source: "Revenue Regulations No. 8-2018",
  },
  {
    title: "Check your BIR registration",
    area: "Registration",
    what: "You already have a TIN from your job. Adding freelance work is an update to that registration, not a new one.",
    source: "BIR Form 1905, through ORUS",
  },
  {
    title: "Prepare questions for the BIR",
    area: "Registration",
    what: "List what to ask your Revenue District Office, such as your tax-type choices and which books to keep.",
    source: "Your Revenue District Office",
  },
  {
    title: "Confirm your filing schedule",
    area: "Planning",
    what: "See which returns a mixed-income earner files each quarter and each year, then choose when you want reminders.",
    source: "BIR Form 1701Q and Form 1701",
  },
]

/**
 * Simulates BuwisKlaro's plan checklist with a fictional profile: the visitor
 * approves a plan, ticks off steps, opens a step to see the official source
 * behind it, and sets a personal review date. Nothing here files anything,
 * which is the point the real app makes too.
 */
export default function BuwisKlaroDemo() {
  const reduce = useReducedMotion() === true
  const [approved, setApproved] = React.useState(false)
  const [done, setDone] = React.useState<boolean[]>(() => STEPS.map(() => false))
  const [open, setOpen] = React.useState<number | null>(null)
  const [review, setReview] = React.useState(false)

  const count = done.filter(Boolean).length
  const next = done.findIndex((d) => !d)

  const reset = () => {
    setApproved(false)
    setDone(STEPS.map(() => false))
    setOpen(null)
    setReview(false)
  }

  const toggle = (i: number) => setDone((d) => d.map((v, k) => (k === i ? !v : v)))
  const enter = reduce ? false : { opacity: 0, y: 6 }

  return (
    <DemoShell
      variant="browser"
      title="BuwisKlaro"
      address="buwisklaro — demo workspace"
      palette={{ bg: C.bg, chrome: C.surface, border: C.border, text: C.ink, muted: C.muted, accent: C.green }}
      hint="Approve the plan, then tick off a step to see its source."
      onReset={reset}
    >
      <div className="h-full overflow-y-auto p-3 sm:p-4">
        <div className="rounded-xl border p-3 sm:p-4" style={{ background: C.greenSoft, borderColor: C.greenBorder }}>
          <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider" style={{ color: C.green }}>
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: C.green }} aria-hidden="true" />
            {approved ? "Active plan" : "Proposed plan"}
          </p>
          <p className="mt-1 text-lg font-bold leading-tight" style={{ color: C.ink }}>
            From employed to freelance
          </p>
          <p className="mt-0.5 text-xs" style={{ color: C.muted }}>
            Mika, fictional, wants to take on freelance work while keeping a day job.
          </p>
          <div className="mt-2.5 flex items-center gap-3">
            <div
              className="h-1.5 flex-1 overflow-hidden rounded-full"
              style={{ background: "#FFFFFF" }}
              role="progressbar"
              aria-label="Plan progress"
              aria-valuemin={0}
              aria-valuemax={STEPS.length}
              aria-valuenow={count}
            >
              <motion.div
                className="h-full rounded-full"
                style={{ background: C.green }}
                initial={false}
                animate={{ width: `${(count / STEPS.length) * 100}%` }}
                transition={{ duration: reduce ? 0 : 0.35 }}
              />
            </div>
            <span className="text-[11px] font-medium tabular-nums" style={{ color: C.ink }}>
              {count} of {STEPS.length} steps
            </span>
          </div>
          {!approved && (
            <span className="relative mt-3 inline-flex">
              {!reduce && (
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1 rounded-lg border-2"
                  style={{ borderColor: C.green }}
                  animate={{ opacity: [0.7, 0], scale: [1, 1.06] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                />
              )}
              <button
                type="button"
                onClick={() => setApproved(true)}
                className={`relative rounded-lg px-3 py-1.5 text-sm font-semibold hover:opacity-90 ${FOCUS}`}
                style={{ background: C.green, color: C.surface }}
              >
                Approve this plan
              </button>
            </span>
          )}
        </div>

        <div className="mt-3 rounded-xl border" style={{ background: C.surface, borderColor: C.border }}>
          <p className="border-b px-3 py-2 text-sm font-bold" style={{ borderColor: C.border }}>
            Plan checklist
          </p>
          <ol aria-label="Plan checklist">
            {STEPS.map((s, i) => {
              const isOpen = open === i
              const isNext = approved && i === next
              return (
                <li key={s.title} className="border-b last:border-b-0" style={{ borderColor: C.border, background: isNext ? "#F2F9F5" : undefined }}>
                  <div className="flex items-center gap-2.5 px-3 py-2">
                    <button
                      type="button"
                      onClick={() => toggle(i)}
                      disabled={!approved}
                      aria-pressed={done[i]}
                      aria-label={`${done[i] ? "Mark not done" : "Mark done"}: ${s.title}`}
                      className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 disabled:opacity-40 ${FOCUS}`}
                      style={done[i] ? { background: C.green, borderColor: C.green } : { borderColor: "#B7BFBA" }}
                    >
                      {done[i] && <Check className="h-3 w-3" style={{ color: C.surface }} strokeWidth={3} aria-hidden="true" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className={`flex min-w-0 flex-1 items-center gap-2 rounded text-left ${FOCUS}`}
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[13px] font-semibold" style={{ color: C.ink, opacity: approved ? 1 : 0.6 }}>
                          {s.title}
                        </span>
                        <span className="block text-[11px]" style={{ color: C.muted }}>
                          Step {i + 1} · {s.area}
                        </span>
                      </span>
                      {isNext && (
                        <span className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold" style={{ background: C.greenSoft, color: C.green }}>
                          Up next
                        </span>
                      )}
                      <ChevronDown
                        className="h-4 w-4 shrink-0 transition-transform"
                        style={{ color: C.muted, transform: isOpen ? "rotate(180deg)" : undefined }}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                  {isOpen && (
                    <motion.div initial={enter} animate={{ opacity: 1, y: 0 }} className="px-3 pb-2.5 pl-10">
                      <p className="text-xs" style={{ color: C.ink }}>
                        {s.what}
                      </p>
                      <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-[11px]" style={{ borderColor: C.greenBorder, color: C.green }}>
                        <FileText className="h-3 w-3" aria-hidden="true" />
                        Source: {s.source}
                      </p>
                    </motion.div>
                  )}
                </li>
              )
            })}
          </ol>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2" aria-live="polite">
          {review ? (
            <motion.p
              initial={enter}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs"
              style={{ background: C.sun, borderColor: "#EBD48C", color: C.ink }}
            >
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              Personal review set for Thu, Dec 17. Check real deadlines with the BIR.
            </motion.p>
          ) : (
            <button
              type="button"
              onClick={() => setReview(true)}
              disabled={!approved}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium disabled:opacity-40 ${FOCUS}`}
              style={{ background: C.surface, borderColor: C.border, color: C.ink }}
            >
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              Set a personal review date
            </button>
          )}
        </div>

        <p className="mt-2.5 flex items-center gap-1.5 text-[11px]" style={{ color: C.muted }}>
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Personal progress only. No filing or registration changes are made.
        </p>
      </div>
    </DemoShell>
  )
}

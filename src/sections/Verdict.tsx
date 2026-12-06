import { AnimatePresence, motion } from 'motion/react'
import { Check, Minus, X } from 'lucide-react'
import { useEffect, useState } from 'react'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { verdict } from '../content'

const RADIUS = 52
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export function Verdict() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <section id="verdict" className="scroll-mt-24 border-t border-line py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={verdict.eyebrow} title={verdict.title} />

        <div className="mt-14 grid gap-6 lg:grid-cols-[300px_1fr]">
          {/* Score */}
          <Reveal>
            <div className="depth relative flex h-full flex-col items-center justify-center rounded-card bg-surface p-8 text-center">
              <div className="relative grid place-items-center">
                <svg viewBox="0 0 120 120" className="size-44 -rotate-90">
                  <defs>
                    <linearGradient id="score-g" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#6e8bff" />
                      <stop offset="1" stopColor="#d9b26a" />
                    </linearGradient>
                  </defs>
                  <circle cx="60" cy="60" r={RADIUS} fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="7" />
                  <motion.circle
                    cx="60"
                    cy="60"
                    r={RADIUS}
                    fill="none"
                    stroke="url(#score-g)"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeDasharray={CIRCUMFERENCE}
                    initial={{ strokeDashoffset: CIRCUMFERENCE }}
                    whileInView={{ strokeDashoffset: CIRCUMFERENCE * (1 - verdict.score / 10) }}
                    viewport={{ once: true, margin: '-15% 0px' }}
                    transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                </svg>
                <div className="absolute text-center">
                  <p className="text-[42px] font-semibold leading-none tracking-[-0.04em] tabular-nums">{verdict.score}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-faint">out of 10</p>
                </div>
              </div>
              <p className="mt-5 text-[15px] font-medium text-accent-2">{verdict.label}</p>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">{verdict.summary}</p>

              <div className="mt-6 flex w-full flex-col gap-2.5">
                {verdict.breakdown.map((row, i) => (
                  <div key={row.label}>
                    <div className="flex justify-between text-[11px] text-muted">
                      <span>{row.label}</span>
                      <span className="tabular-nums text-fg/80">{row.value.toFixed(1)}</span>
                    </div>
                    <div className="mt-1 h-1 overflow-hidden rounded-full bg-black/[0.08]">
                      <motion.div
                        className="h-full origin-left rounded-full bg-gradient-to-r from-accent to-accent-2"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: row.value / 10 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Summary + pros/cons */}
          <Reveal delay={0.1}>
            <div className="depth relative flex h-full flex-col rounded-card bg-surface p-7 sm:p-9">
              <p className="text-pretty text-[16px] leading-relaxed text-fg/90 sm:text-[17px]">{verdict.paragraphs[0]}</p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-card-sm bg-black/[0.03] p-5">
                  <p className="text-[12px] uppercase tracking-[0.16em] text-accent">What works</p>
                  <ul className="mt-3 flex flex-col gap-2.5">
                    {verdict.pros.map((pro) => (
                      <li key={pro} className="flex items-start gap-2.5 text-[13px] leading-snug text-fg/85">
                        <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-[5px] bg-accent/20">
                          <Check className="size-2.5 text-accent" />
                        </span>
                        {pro}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-card-sm bg-black/[0.03] p-5">
                  <p className="text-[12px] uppercase tracking-[0.16em] text-accent-3">What does not</p>
                  <ul className="mt-3 flex flex-col gap-2.5">
                    {verdict.cons.map((con) => (
                      <li key={con} className="flex items-start gap-2.5 text-[13px] leading-snug text-fg/85">
                        <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-[5px] bg-accent-3/20">
                          <Minus className="size-2.5 text-accent-3" />
                        </span>
                        {con}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-auto flex items-center justify-between gap-4 pt-7">
                <p className="text-[12px] text-muted">Two weeks of testing · 1,240 photos, 46 videos</p>
                <Button onClick={() => setOpen(true)}>
                  Read the full verdict
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>

      {/* Pop-up: full verdict */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-end justify-center p-4 sm:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-bg/80 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Full verdict"
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="depth relative max-h-[86vh] w-full max-w-2xl overflow-y-auto rounded-card bg-surface p-7 shadow-glow sm:p-9 [--depth-edge:rgb(91_110_232/0.35)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[12px] uppercase tracking-[0.18em] text-accent">{verdict.eyebrow}</p>
                  <h2 className="mt-2 text-balance text-[24px] font-semibold leading-tight tracking-[-0.02em] sm:text-[28px]">
                    {verdict.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="grid size-8 shrink-0 place-items-center rounded-[10px] text-muted transition-colors hover:bg-black/[0.08] hover:text-fg"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="mt-6 flex flex-col gap-4">
                {verdict.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)} className="text-pretty text-[15px] leading-relaxed text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-line pt-5">
                <span className="inline-flex items-center gap-2 text-[13px] text-muted">
                  <Star /> {verdict.score.toFixed(1)} / 10 · {verdict.label}
                </span>
                <Button variant="secondary" onClick={() => setOpen(false)}>
                  Close
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

function Star() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 text-accent-2" fill="currentColor" aria-hidden>
      <path d="m12 3 2.7 5.9 6.3.7-4.7 4.3 1.3 6.3L12 17l-5.6 3.2 1.3-6.3L3 9.6l6.3-.7Z" />
    </svg>
  )
}

import { AnimatePresence, motion, useInView } from 'motion/react'
import { RotateCw, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { Container } from '../components/Container'
import { Phone3D } from '../components/Phone3D'
import { PhoneScreen } from '../components/PhoneScreen'
import { spin } from '../content'
import { cx } from '../lib/cx'

type Hotspot = (typeof spin.hotspots)[number]

// Drag distance in px to degrees of yaw.
const DRAG_RATE = 0.8

export function Spin() {
  const stage = useRef<HTMLDivElement>(null)
  const stageInView = useInView(stage, { once: true, margin: '-20% 0px' })

  const [rotate, setRotate] = useState(-14)
  const [dragging, setDragging] = useState(false)
  const drag = useRef({ startX: 0, base: 0 })
  // Ref copy so pointer moves are read even before React re-renders.
  const dragActive = useRef(false)

  // The screen is only clickable while it is facing the reader.
  const front = Math.abs(rotate) < 60

  const [activeId, setActiveId] = useState<string | null>(null)
  const active = spin.hotspots.find((spot) => spot.id === activeId) ?? null

  // One pop-up opens itself the first time the stage is on screen.
  useEffect(() => {
    if (!stageInView) return
    const timer = setTimeout(() => setActiveId('display'), 1600)
    return () => clearTimeout(timer)
  }, [stageInView])

  // Releasing anywhere on the page settles the phone flat, front or back.
  useEffect(() => {
    if (!dragging) return
    function end() {
      dragActive.current = false
      setDragging(false)
      setRotate((current) => (current > 90 ? 180 : current < -90 ? -180 : 0))
    }
    window.addEventListener('pointerup', end)
    window.addEventListener('pointercancel', end)
    return () => {
      window.removeEventListener('pointerup', end)
      window.removeEventListener('pointercancel', end)
    }
  }, [dragging])

  const visibleHotspots = spin.hotspots.filter((spot) => (spot.side === 'front' ? front : !front))

  return (
    <section id="design" className="relative border-t border-line py-24 sm:py-32">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div>
            <p className="text-[13px] font-medium text-accent">{spin.eyebrow}</p>
            <h2 className="mt-3 max-w-md text-balance text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[42px]">
              {spin.title}
            </h2>
            <p className="mt-4 max-w-md text-pretty text-[15px] leading-relaxed text-muted sm:text-[16px]">{spin.description}</p>

            <ul className="mt-8 flex max-w-md flex-col gap-2">
              {spin.hotspots.map((spot, i) => (
                <motion.li
                  key={spot.id}
                  initial={{ opacity: 0, y: 16, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: '-10% 0px' }}
                  transition={{ duration: 0.45, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <motion.button
                    type="button"
                    onClick={() => setActiveId((current) => (current === spot.id ? null : spot.id))}
                    aria-pressed={activeId === spot.id}
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    className={cx(
                      'depth relative flex w-full items-center gap-3 rounded-[14px] px-3 py-2.5 text-left text-[14px] transition-colors shadow-[0_6px_18px_-12px_rgb(0_0_0/0.18)]',
                      activeId === spot.id
                        ? 'bg-surface text-fg [--depth-edge:rgb(91_110_232/0.45)]'
                        : 'text-muted hover:bg-black/[0.04] hover:text-fg',
                    )}
                  >
                    <span
                      className={cx(
                        'grid size-5 shrink-0 place-items-center rounded-full text-[10px] font-semibold transition-colors',
                        activeId === spot.id ? 'bg-accent text-bg' : 'bg-black/[0.08] text-fg',
                      )}
                    >
                      {spin.hotspots.indexOf(spot) + 1}
                    </span>
                    {spot.label}
                  </motion.button>
                </motion.li>
              ))}
            </ul>

            <div className="mt-8 flex max-w-md flex-wrap items-center gap-2">
              <motion.button
                type="button"
                onClick={() => setRotate((current) => (Math.abs(current) > 90 ? 0 : 180))}
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="depth relative inline-flex h-9 items-center gap-2 rounded-[12px] bg-black/[0.06] px-3 text-[12.5px] text-fg shadow-[0_8px_20px_-12px_rgb(0_0_0/0.2)] transition-colors hover:bg-black/[0.1]"
              >
                <RotateCw className="size-3.5 text-accent" />
                {front ? 'Show the back' : 'Show the screen'}
              </motion.button>
              <span className="text-[11px] uppercase tracking-[0.16em] text-muted">{spin.hint}</span>
            </div>
          </div>

          <div className="relative flex flex-col items-center gap-5">
            <div
              ref={stage}
              onPointerDown={(event) => {
                if (event.button !== 0 && event.pointerType === 'mouse') return
                drag.current = { startX: event.clientX, base: rotate }
                dragActive.current = true
                setDragging(true)
              }}
              onPointerMove={(event) => {
                if (!dragActive.current) return
                const next = drag.current.base + (event.clientX - drag.current.startX) * DRAG_RATE
                setRotate(Math.max(-200, Math.min(200, next)))
              }}
              className={cx(
                'relative origin-center scale-[0.74] select-none [touch-action:pan-y] sm:scale-90 lg:scale-100',
                dragging ? 'cursor-grabbing' : 'cursor-grab',
              )}
            >
              <Phone3D rotateY={rotate} rotateX={4} transition={!dragging}>
                <PhoneScreen interactive={front} />
              </Phone3D>

              {visibleHotspots.map((spot) => (
                <button
                  key={spot.id}
                  type="button"
                  aria-label={spot.label}
                  onClick={() => setActiveId((current) => (current === spot.id ? null : spot.id))}
                  className="absolute z-10 grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center"
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                >
                  <span className="absolute size-7 animate-ping-ring rounded-full bg-accent/40" />
                  <span
                    className={cx(
                      'round relative size-3.5 rounded-full transition-colors',
                      activeId === spot.id ? 'bg-accent-2 ring-4 ring-accent-2/25' : 'bg-black/80 ring-4 ring-black/15',
                    )}
                  />
                  <span className="absolute left-4 whitespace-nowrap rounded-[8px] bg-bg/85 px-1.5 py-0.5 text-[10px] text-fg/80 backdrop-blur">
                    {spin.hotspots.indexOf(spot) + 1}
                  </span>
                </button>
              ))}
            </div>

            <div className="w-full max-w-sm">
              <AnimatePresence>{active && <HotspotCard spot={active} onClose={() => setActiveId(null)} />}</AnimatePresence>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

function HotspotCard({ spot, onClose }: { spot: Hotspot; onClose: () => void }) {
  return (
    <motion.div
      key={spot.id}
      initial={{ opacity: 0, y: 14, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.97 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="depth pointer-events-auto relative rounded-card-sm bg-surface/90 p-4 shadow-glow backdrop-blur-xl [--depth-edge:rgb(91_110_232/0.35)]"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-[14px] font-semibold leading-snug">{spot.title}</h3>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="grid size-6 shrink-0 place-items-center rounded-[8px] text-muted transition-colors hover:bg-black/[0.08] hover:text-fg"
        >
          <X className="size-3.5" />
        </button>
      </div>
      <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{spot.body}</p>
    </motion.div>
  )
}

import { useRef, useState } from 'react'

export function BeforeAfter({
  beforeSrc,
  afterSrc,
  beforeLabel = 'Before',
  afterLabel = 'After',
  beforeFilter,
  afterFilter,
  aspect = '16 / 9',
  alt = '',
}: {
  beforeSrc: string
  afterSrc: string
  beforeLabel?: string
  afterLabel?: string
  beforeFilter?: string
  afterFilter?: string
  aspect?: string
  alt?: string
}) {
  const [pos, setPos] = useState(50)
  const dragging = useRef(false)
  const container = useRef<HTMLDivElement>(null)

  function updateFromClientX(clientX: number) {
    const rect = container.current?.getBoundingClientRect()
    if (!rect) return
    const next = ((clientX - rect.left) / rect.width) * 100
    setPos(Math.max(0, Math.min(100, next)))
  }

  return (
    <div
      ref={container}
      className="relative select-none overflow-hidden rounded-card bg-surface shadow-glow"
      style={{ aspectRatio: aspect }}
      onPointerMove={(e) => {
        if (dragging.current) updateFromClientX(e.clientX)
      }}
      onPointerUp={() => {
        dragging.current = false
      }}
      onPointerLeave={() => {
        dragging.current = false
      }}
    >
      {/* After (right side) — full image underneath */}
      <img
        src={afterSrc}
        alt={alt}
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
        style={afterFilter ? { filter: afterFilter } : undefined}
      />
      {/* Before (left side) — clipped to pos% */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <img
          src={beforeSrc}
          alt={alt}
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
          style={beforeFilter ? { filter: beforeFilter } : undefined}
        />
      </div>

      {/* Labels */}
      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
        {afterLabel}
      </span>

      {/* Handle */}
      <div
        className="absolute top-0 bottom-0 z-10 -translate-x-1/2"
        style={{ left: `${pos}%` }}
      >
        <div className="absolute top-0 bottom-0 left-1/2 w-px -translate-x-1/2 bg-white/90 shadow-[0_0_8px_rgb(0_0_0/0.4)]" />
        <button
          type="button"
          aria-label="Drag to compare"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          onPointerDown={(e) => {
            dragging.current = true
            updateFromClientX(e.clientX)
            ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
          }}
          className="absolute top-1/2 left-1/2 grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-black shadow-[0_6px_18px_-6px_rgb(0_0_0/0.5)]"
        >
          <span className="text-[11px] font-bold">⇔</span>
        </button>
      </div>

      {/* Accessible range control */}
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Comparison position"
        className="absolute inset-x-0 bottom-3 mx-auto w-[80%] accent-white"
      />
    </div>
  )
}

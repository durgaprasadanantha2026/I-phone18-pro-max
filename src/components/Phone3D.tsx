import { motion, type MotionValue } from 'motion/react'
import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

const W = 268
const H = 552
const D = 24

type Angle = MotionValue<number> | number

type Props = {
  /** Rotation driven by a parent (drag, scroll or pointer). */
  rotateY?: Angle
  rotateX?: Angle
  className?: string
  sheen?: boolean
  /** Smoothly animate between angles instead of jumping (used for flips). */
  transition?: boolean
  /** Screen contents. Falls back to a dark idle screen. */
  children?: ReactNode
}

const LENSES = [
  { left: 10, top: 10, size: 56 },
  { left: 74, top: 16, size: 46 },
  { left: 16, top: 78, size: 46 },
]

// A phone built out of real 3D-transformed planes: burgundy glass back with a
// one-piece camera plateau, four machined titanium edges and a front panel that
// can host live, clickable UI.
export function Phone3D({ rotateY, rotateX, className, sheen = true, transition = false, children }: Props) {
  return (
    <div className={cx('relative', className)} style={{ perspective: 1600 }}>
      <motion.div
        className={cx(
          'relative mx-auto',
          transition && 'transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]',
        )}
        style={{ width: W, height: H, transformStyle: 'preserve-3d', rotateX, rotateY }}
      >
        {/* Back glass + camera plateau */}
        <div
          className="absolute inset-0 overflow-hidden rounded-[46px]"
          style={{
            transform: `translateZ(${-D / 2}px) rotateY(180deg)`,
            backfaceVisibility: 'hidden',
            background: 'linear-gradient(155deg,#8a3a4d 0%,#5f2332 22%,#3a1522 52%,#220d15 80%,#14060d 100%)',
            boxShadow: '0 60px 120px -40px rgb(0 0 0 / 0.9)',
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(120%_70%_at_16%_0%,rgb(255_255_255/0.24),transparent_55%)]" />
          {/* subtle glass grain */}
          <div className="absolute inset-0 opacity-[0.06] mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 width=%27120%27 height=%27120%27><filter id=%27g%27><feTurbulence type=%27fractalNoise%27 baseFrequency=%270.85%27 numOctaves=%272%27 stitchTiles=%27stitch%27/></filter><rect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23g)%27/></svg>")' }} />
          {/* machined deco reflections on the right half */}
          <svg
            aria-hidden
            viewBox="0 0 120 552"
            preserveAspectRatio="none"
            className="absolute inset-y-0 right-0 h-full w-[124px] opacity-80"
            fill="none"
          >
            <defs>
              <linearGradient id="deco" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ffd6dd" stopOpacity="0" />
                <stop offset="0.55" stopColor="#ffcfd8" stopOpacity="0.85" />
                <stop offset="1" stopColor="#ffb9c6" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[0, 1, 2, 3].map((i) => (
              <path
                key={i}
                d={`M124 ${86 + i * 104} C 62 ${64 + i * 104}, 44 ${132 + i * 104}, 92 ${150 + i * 104} S 124 ${198 + i * 104}, 124 ${186 + i * 104}`}
                stroke="url(#deco)"
                strokeWidth="1.5"
              />
            ))}
          </svg>

          {/* camera plateau */}
          <div
            className="absolute left-[10px] top-[10px] h-[152px] w-[136px] rounded-[34px]"
            style={{
              background: 'linear-gradient(158deg,#8b3e4d 0%,#5b2231 46%,#2c0f18 100%)',
              boxShadow:
                'inset 0 1px 0 rgb(255 255 255 / 0.30), inset 0 -2px 8px rgb(0 0 0 / 0.65), 0 14px 28px -14px rgb(0 0 0 / 0.95)',
            }}
          >
                        {LENSES.map((lens, lensIndex) => (
              <span
                key={`${lens.left}-${lens.top}`}
                className="absolute rounded-full"
                style={{
                  left: lens.left,
                  top: lens.top,
                  width: lens.size,
                  height: lens.size,
                  background: 'radial-gradient(circle at 34% 28%, #5a5f6e 0%, #2a2e38 30%, #0e1016 60%, #05060a 100%)',
                  boxShadow:
                    'inset 0 3px 6px rgb(0 0 0 / 0.95), 0 0 0 2px rgb(255 255 255 / 0.12), 0 0 0 4px rgb(0 0 0 / 0.4), 0 8px 16px -6px rgb(0 0 0 / 0.9)',
                }}
              >
                {/* lens barrel ring */}
                <span
                  className="absolute inset-[6%] rounded-full"
                  style={{
                    boxShadow: 'inset 0 0 0 1px rgb(255 255 255 / 0.18), inset 0 0 0 2px rgb(0 0 0 / 0.6)',
                  }}
                />
                {/* aperture blades */}
                <span
                  className="absolute inset-[18%] rounded-full overflow-hidden"
                  style={{
                    background: 'radial-gradient(circle at 40% 36%, #1a1d28 0%, #0a0c14 55%, #03040a 100%)',
                    boxShadow: 'inset 0 0 8px rgb(0 0 0 / 0.95)',
                  }}
                >
                  <span
                    className="absolute inset-0"
                    style={{
                      background: `conic-gradient(from ${lensIndex * 40}deg, rgb(255 255 255 / 0.04) 0deg, transparent 30deg, rgb(255 255 255 / 0.03) 60deg, transparent 90deg, rgb(255 255 255 / 0.04) 120deg, transparent 150deg, rgb(255 255 255 / 0.03) 180deg, transparent 210deg, rgb(255 255 255 / 0.04) 240deg, transparent 270deg, rgb(255 255 255 / 0.03) 300deg, transparent 330deg)`,
                    }}
                  />
                </span>
                {/* inner glass element */}
                <span
                  className="absolute inset-[30%] rounded-full"
                  style={{
                    background: 'radial-gradient(circle at 38% 34%, #7c6bff 0%, #2b2a70 42%, #0a0c1a 80%)',
                    boxShadow: 'inset 0 0 6px rgb(0 0 0 / 0.9), 0 0 4px rgb(124 107 255 / 0.3)',
                  }}
                />
                {/* specular highlight */}
                <span className="absolute left-[22%] top-[18%] size-[20%] rounded-full bg-white/50 blur-[1px]" />
                <span className="absolute left-[30%] top-[26%] size-[8%] rounded-full bg-white/70" />
                {/* lens coating tint */}
                <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_70%_70%,rgb(91_110_232/0.12),transparent_60%)]" />
              </span>
            ))}

            {/* flash */}
            <span
              className="absolute size-[17px] rounded-full"
              style={{
                left: 92,
                top: 84,
                background: 'radial-gradient(circle at 40% 35%, #fff6d8, #c9a86a 65%, #6b512c)',
                boxShadow: '0 0 10px -2px rgb(255 236 190 / 0.7)',
              }}
            />
            {/* lidar / mic */}
            <span className="absolute left-[95px] top-[114px] size-[11px] rounded-full bg-[#120b10] ring-1 ring-white/15" />
            <span className="absolute left-[116px] top-[118px] size-[7px] rounded-full bg-[#0a0509] ring-1 ring-white/10" />
          </div>

          {/* brand mark */}
          <svg
            aria-hidden
            viewBox="0 0 48 48"
            className="absolute left-1/2 top-[64%] size-11 -translate-x-1/2 -translate-y-1/2"
            fill="none"
            stroke="#f6d2d7"
            strokeWidth="1.3"
            opacity="0.42"
          >
            <circle cx="24" cy="24" r="14" />
            <path d="M24 10 31.6 24 24 38 16.4 24Z" />
          </svg>

          <p className="absolute inset-x-0 bottom-5 text-center text-[10px] tracking-[0.3em] text-[#f6d2d7]/55">IPHONE 18 PRO</p>
        </div>

        {/* Machined titanium edges */}
        {[
          { key: 'right', transform: `rotateY(90deg) translateZ(${W / 2}px)`, style: { left: (W - D) / 2, width: D, height: H } },
          { key: 'left', transform: `rotateY(-90deg) translateZ(${W / 2}px)`, style: { left: (W - D) / 2, width: D, height: H } },
          { key: 'top', transform: `rotateX(90deg) translateZ(${H / 2}px)`, style: { top: (H - D) / 2, width: W, height: D } },
          { key: 'bottom', transform: `rotateX(-90deg) translateZ(${H / 2}px)`, style: { top: (H - D) / 2, width: W, height: D } },
        ].map((edge) => (
          <div
            key={edge.key}
            aria-hidden
            className="absolute rounded-[12px] bg-[linear-gradient(90deg,#b9877a,#f0d3c8_46%,#7b4740)]"
            style={{ ...edge.style, transform: edge.transform }}
          />
        ))}

        {/* Rounded vertical corners: faceted bevel planes that approximate a
            quarter-cylinder at each corner, so the phone reads as a curved
            iPhone rather than a flat-sided box. Angles differ per bevel so no
            two planes are coplanar (avoids z-fighting). */}
        {(() => {
          const inv = 1 / Math.sqrt(2)
          // Each corner: [cx, cz, angleSign for inward diagonal]
          const cornerDefs = [
            { cx: W / 2, cz: D / 2, sx: -1, sz: -1 }, // front-right
            { cx: -W / 2, cz: D / 2, sx: 1, sz: -1 }, // front-left
            { cx: W / 2, cz: -D / 2, sx: -1, sz: 1 }, // back-right
            { cx: -W / 2, cz: -D / 2, sx: 1, sz: 1 }, // back-left
          ]
          const bevels = [22.5, 45, 67.5]
          const radii = [5, 10, 15]
          const elems: any[] = []
          cornerDefs.forEach((cd, ci) => {
            bevels.forEach((angle, bi) => {
              const r = radii[bi]
              const cx = cd.cx + cd.sx * r * inv
              const cz = cd.cz + cd.sz * r * inv
              elems.push(
                <div
                  key={`bevel-${ci}-${bi}`}
                  aria-hidden
                  className="absolute rounded-[3px] bg-[linear-gradient(90deg,#b9877a,#f0d3c8_46%,#7b4740)]"
                  style={{
                    left: (W - 4) / 2,
                    top: 0,
                    width: 4,
                    height: H,
                    transform: `translateX(${cx - W / 2}px) translateZ(${cz}px) rotateY(${angle * cd.sx}px)`,
                    backfaceVisibility: 'hidden',
                  }}
                />,
              )
            })
          })
          return elems
        })()}

        {/* Side buttons, sat just proud of the left and right edges */}
        {[
          { top: 132, height: 46, side: -1 },
          { top: 190, height: 62, side: -1 },
          { top: 168, height: 78, side: 1 },
        ].map((button) => (
          <div
            key={`${button.top}-${button.side}`}
            aria-hidden
            className="absolute w-[4px] rounded-[3px] bg-[linear-gradient(180deg,#f2d6ca,#a2645a)]"
            style={{
              left: (W - D) / 2 + (button.side < 0 ? -2 : D - 2),
              top: button.top,
              height: button.height,
              transform: `rotateY(${button.side < 0 ? -90 : 90}deg) translateZ(${W / 2 + 1}px)`,
            }}
          />
        ))}

        {/* Front panel */}
        <div
          className="absolute inset-0 overflow-hidden rounded-[46px] p-[7px]"
          style={{
            transform: `translateZ(${D / 2}px)`,
            backfaceVisibility: 'hidden',
            background: 'linear-gradient(155deg,#ecc4b8 0%,#a8635a 16%,#6b3230 50%,#2a1216 86%,#8f4f4a 100%)',
            boxShadow: '0 50px 120px -30px rgb(0 0 0 / 0.95)',
          }}
        >
          <div
            data-phone-screen
            className="relative h-full w-full overflow-hidden rounded-[39px] bg-[#07060b]"
          >
            {children ?? <div className="h-full w-full bg-[#07060b]" />}

            {/* glass */}
            {sheen && (
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -inset-y-12 -left-1/3 w-1/2 animate-sheen bg-[linear-gradient(90deg,transparent,rgb(255_255_255/0.14),transparent)]" />
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(122deg,rgb(255_255_255/0.10)_0%,transparent_26%,transparent_74%,rgb(255_255_255/0.06)_100%)]" />
          </div>
        </div>
      </motion.div>
    </div>
  )
}

import { motion } from 'motion/react'
import type { ReactElement } from 'react'

// Small motion-graphic visual per feature card. Each fills its card's art area.
export const featureVisuals: Record<string, () => ReactElement> = {
  chip: ChipVisual,
  camera: CameraVisual,
  display: DisplayVisual,
  titanium: TitaniumVisual,
  battery: BatteryVisual,
  control: ControlVisual,
}

function ChipVisual() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="relative size-[168px]">
        <div className="absolute inset-0 animate-orbit rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgb(91_110_232/0.55)_80deg,transparent_170deg)] blur-[1px]" />
        <div className="absolute inset-3 animate-orbit-rev rounded-full border border-white/10" />
        <div className="absolute inset-6 rounded-full border border-dashed border-white/10" />
        <div className="absolute inset-[42px] grid place-items-center rounded-[18px] border border-white/15 bg-[linear-gradient(150deg,#20263a,#0a0c12)] shadow-[0_0_46px_-6px_rgb(91_110_232/0.75)]">
          <span className="text-[13px] font-semibold tracking-[0.16em] text-fg">A20</span>
        </div>
        {[0, 1, 2, 3].map((i) => (
          <motion.span
            key={i}
            className="absolute left-1/2 top-1/2 size-1.5 rounded-full bg-accent-2"
            animate={{ opacity: [0, 1, 0], scale: [0.6, 1, 0.6] }}
            transition={{ duration: 2.4, delay: i * 0.6, repeat: Infinity }}
            style={{ x: `${Math.cos((i * Math.PI) / 2) * 62}px`, y: `${Math.sin((i * Math.PI) / 2) * 62}px` }}
          />
        ))}
      </div>
    </div>
  )
}

function CameraVisual() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="relative flex items-center gap-4">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="relative grid place-items-center rounded-full bg-[radial-gradient(circle_at_34%_28%,#2c3040,#05060a_72%)] ring-1 ring-white/15"
            style={{ width: 62 + i * 10, height: 62 + i * 10 }}
          >
            <motion.div
              className="absolute inset-2 rounded-full border-2 border-accent/40 border-t-transparent"
              animate={{ rotate: 360 }}
              transition={{ duration: 5 + i * 2, repeat: Infinity, ease: 'linear' }}
            />
            <span className="size-3 rounded-full bg-accent/70 shadow-[0_0_12px_2px_rgb(91_110_232/0.6)]" />
          </div>
        ))}
        <motion.div
          className="absolute -inset-6 rounded-[26px] border border-dashed border-white/15"
          animate={{ scale: [1, 1.04, 1], opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </div>
  )
}

function DisplayVisual() {
  const rows = [
    { hz: '120Hz', duration: 2.2, width: '92%' },
    { hz: '90Hz', duration: 3.2, width: '78%' },
    { hz: '60Hz', duration: 4.6, width: '62%' },
  ]
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-3 px-7">
      {rows.map((row, i) => (
        <div key={row.hz} className="flex items-center gap-3">
          <span className="w-10 shrink-0 text-[10px] text-muted">{row.hz}</span>
          <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-black/10">
            <motion.span
              className="absolute inset-y-0 w-10 rounded-full bg-gradient-to-r from-transparent via-accent to-transparent"
              animate={{ x: ['-40px', '260px'] }}
              transition={{ duration: row.duration, repeat: Infinity, ease: 'linear', delay: i * 0.3 }}
            />
          </div>
          <motion.span
            className="size-1.5 shrink-0 rounded-full bg-accent-2"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: row.duration / 2, repeat: Infinity }}
          />
        </div>
      ))}
      <div className="mt-2 flex items-center justify-between text-[10px] text-muted">
        <span>1Hz</span>
        <span>adaptive refresh</span>
        <span>120Hz</span>
      </div>
    </div>
  )
}

function TitaniumVisual() {
  const faces = [
    { transform: 'translateZ(34px)', bg: 'linear-gradient(150deg,#4a443a,#26241f)' },
    { transform: 'rotateY(180deg) translateZ(34px)', bg: 'linear-gradient(150deg,#2a2723,#141518)' },
    { transform: 'rotateY(90deg) translateZ(34px)', bg: 'linear-gradient(90deg,#8d836d,#4d463a)' },
    { transform: 'rotateY(-90deg) translateZ(34px)', bg: 'linear-gradient(90deg,#4d463a,#8d836d)' },
    { transform: 'rotateX(90deg) translateZ(34px)', bg: 'linear-gradient(180deg,#948a72,#4b4438)' },
    { transform: 'rotateX(-90deg) translateZ(34px)', bg: 'linear-gradient(180deg,#4b4438,#948a72)' },
  ]
  return (
    <div className="absolute inset-0 grid place-items-center" style={{ perspective: 700 }}>
      <motion.div
        className="relative size-[72px]"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateX: [-18, -18], rotateY: [0, 360] }}
        transition={{ rotateY: { duration: 14, repeat: Infinity, ease: 'linear' }, rotateX: { duration: 0.1 } }}
      >
        {faces.map((face, i) => (
          <div key={i} className="absolute inset-0 rounded-[10px] shadow-[inset_0_1px_0_rgb(255_255_255/0.18)]" style={{ transform: face.transform, background: face.bg }} />
        ))}
      </motion.div>
      <div className="absolute bottom-6 text-[10px] uppercase tracking-[0.24em] text-muted">grade 5 titanium</div>
    </div>
  )
}

function BatteryVisual() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center px-7">
      <div className="flex items-baseline gap-2">
        <span className="text-[28px] font-semibold leading-none tracking-tight">45W</span>
        <span className="text-[11px] text-muted">wired</span>
      </div>
      <div className="mt-4 h-8 rounded-[10px] border border-white/12 p-1">
        <motion.div
          className="h-full rounded-[7px] bg-[linear-gradient(90deg,#6e8bff,#d9b26a)]"
          animate={{ width: ['16%', '94%'] }}
          transition={{ duration: 4.4, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
        />
      </div>
      <div className="mt-3 flex justify-between text-[10px] text-muted">
        <span>0%</span>
        <span>25W MagSafe</span>
        <span>100%</span>
      </div>
    </div>
  )
}

function ControlVisual() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="relative flex items-center gap-6">
        <div className="h-[86px] w-3 rounded-full bg-[linear-gradient(90deg,#8d836d,#4d463a)] shadow-[inset_0_1px_0_rgb(255_255_255/0.35)]" />
        <div className="relative grid size-14 place-items-center">
          {[0, 1].map((i) => (
            <span
              key={i}
              className="absolute size-12 animate-ping-ring rounded-full border border-accent/60"
              style={{ animationDelay: `${i * 1.1}s` }}
            />
          ))}
          <span className="relative grid size-9 place-items-center rounded-full border border-white/20 bg-black/[0.06]">
            <span className="size-3 rounded-full bg-accent" />
          </span>
        </div>
        <div className="text-[10px] leading-tight text-muted">
          half press
          <br />
          <span className="text-fg/70">focus lock</span>
        </div>
      </div>
    </div>
  )
}

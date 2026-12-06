import { cx } from '../lib/cx'

// Slow-moving colour fields behind the hero and closing sections.
// Pure CSS; each blob is a blurred radial gradient on its own animation.
export function Aurora({ className, intensity = 1 }: { className?: string; intensity?: number }) {
  return (
    <div aria-hidden className={cx('pointer-events-none absolute inset-0 overflow-hidden', className)} style={{ opacity: intensity }}>
      <div className="round absolute left-1/2 top-[-25%] h-[75%] w-[95%] -translate-x-1/2 animate-aurora-a rounded-full bg-[radial-gradient(closest-side,rgb(91_110_232/0.5),transparent)] blur-3xl" />
      <div className="round absolute left-[6%] top-[2%] h-[62%] w-[58%] animate-aurora-b rounded-full bg-[radial-gradient(closest-side,rgb(126_92_255/0.38),transparent)] blur-3xl" />
      <div className="round absolute right-[2%] top-[6%] h-[58%] w-[52%] animate-aurora-c rounded-full bg-[radial-gradient(closest-side,rgb(217_178_106/0.34),transparent)] blur-3xl" />
      <div className="round absolute left-1/2 top-[10%] h-[40%] w-[60%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(30_24_18/0.06),transparent)] blur-2xl" />
    </div>
  )
}

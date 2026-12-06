import { cx } from '../lib/cx'
import { brand } from '../content'

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cx(
        'depth relative grid size-8 shrink-0 place-items-center rounded-[11px] bg-gradient-to-br from-surface-2 to-raised text-accent-2',
        className,
      )}
    >
      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
        <path d="M4.5 15.5 C 3.5 8, 9 3, 15.5 4.5 C 19.5 5.5, 21.5 9, 20.5 12.5 C 19.5 16.5, 14 18.5, 8.5 17 C 5.5 16, 4.5 16.5, 4.5 15.5 Z" />
        <path d="M15.5 4.5 C 16.5 2.5, 18.5 2.5, 18.5 4 C 18.5 5, 17.5 5.5, 16.5 5.5 Z" />
      </svg>
    </span>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#" className={cx('inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-tight text-fg', className)}>
      <LogoMark />
      {brand.name}
    </a>
  )
}

import { useEffect, useState } from 'react'
import { Star } from 'lucide-react'

import { Button } from '../components/Button'
import { Logo } from '../components/Logo'
import { cx } from '../lib/cx'
import { nav, review } from '../content'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        className={cx(
          'relative flex h-14 w-full max-w-[1120px] items-center justify-between rounded-control-lg px-3 pl-4 transition-[background-color,box-shadow] duration-300',
          scrolled ? 'depth bg-bg/75 shadow-[0_10px_40px_-20px_rgb(0_0_0/0.9)] backdrop-blur-xl' : 'bg-transparent',
        )}
      >
        <div className="flex items-center gap-3">
          <Logo />
          <span aria-hidden className="hidden h-4 w-px bg-line sm:block" />
          <span className="hidden text-[13px] text-muted sm:block">{review.product}</span>
        </div>

        <ul className="hidden items-center gap-1 md:flex">
          {nav.links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="inline-flex h-9 items-center rounded-[12px] px-3 text-[14px] text-muted transition-colors hover:bg-black/[0.06] hover:text-fg"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-[10px] bg-black/[0.06] px-2.5 py-1.5 text-[12px] font-medium text-fg sm:inline-flex">
            <Star className="size-3 text-accent-2" />
            {review.score.toFixed(1)}
          </span>
          <Button href={nav.cta.href} className="h-9 rounded-[12px] px-4 text-[14px]">
            {nav.cta.label}
          </Button>
        </div>
      </nav>
    </header>
  )
}

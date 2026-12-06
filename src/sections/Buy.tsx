import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, X } from 'lucide-react'
import { useEffect, useState } from 'react'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { pricing } from '../content'
import { cx } from '../lib/cx'

export function Buy() {
  const [toast, setToast] = useState(false)

  // A stock notification pops up once the section has been on screen a while.
  useEffect(() => {
    const timer = setTimeout(() => setToast(true), 3200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="relative border-t border-line py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={pricing.eyebrow} title={pricing.title} description={pricing.note} />

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {pricing.tiers.map((tier, i) => (
            <Reveal key={tier.storage} delay={i * 0.08} className="h-full">
              <div
                className={cx(
                  'depth relative flex h-full flex-col rounded-card bg-surface p-6 transition-all duration-300 hover:-translate-y-1',
                  tier.popular ? '[--depth-edge:rgb(91_110_232/0.45)] shadow-[0_40px_80px_-40px_rgb(91_110_232/0.4)]' : 'shadow-glow',
                )}
              >
                {tier.popular && (
                  <span className="absolute right-5 top-5 rounded-[8px] bg-accent/15 px-2 py-1 text-[11px] font-medium text-accent">The one to get</span>
                )}
                <p className="text-[15px] font-semibold">{tier.storage}</p>
                <p className="mt-1 text-[12px] text-muted">{tier.note}</p>
                <p className="mt-6 text-[34px] font-semibold leading-none tracking-[-0.03em] tabular-nums">{tier.price}</p>
                <Button
                  variant={tier.popular ? 'primary' : 'secondary'}
                  className="mt-6 w-full"
                  onClick={() => setToast(true)}
                >
                  {pricing.cta}
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* Pop-up: stock notification */}
      <AnimatePresence>
        {toast && (
          <motion.aside
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="depth fixed bottom-4 right-4 z-50 w-[calc(100vw-2rem)] max-w-[320px] rounded-card-sm bg-surface/95 p-4 shadow-glow backdrop-blur-xl [--depth-edge:rgb(217_178_106/0.4)]"
            role="status"
          >
            <div className="flex items-start gap-3">
              <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-[10px] bg-accent-2/15">
                <span className="size-2 animate-pulse rounded-full bg-accent-2" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold">{pricing.toast.title}</p>
                <p className="mt-0.5 text-[12px] leading-snug text-muted">{pricing.toast.body}</p>
                <a
                  href="#verdict"
                  className="mt-2 inline-flex items-center gap-1 text-[12px] font-medium text-accent transition-colors hover:text-fg"
                >
                  {pricing.toast.action}
                  <ArrowUpRight className="size-3" />
                </a>
              </div>
              <button
                type="button"
                onClick={() => setToast(false)}
                aria-label="Dismiss"
                className="grid size-6 shrink-0 place-items-center rounded-[8px] text-faint transition-colors hover:bg-black/[0.08] hover:text-fg"
              >
                <X className="size-3.5" />
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </section>
  )
}
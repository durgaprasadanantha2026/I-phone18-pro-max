import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { ArrowRight, Star } from 'lucide-react'
import type { MouseEvent } from 'react'

import { Aurora } from '../components/Aurora'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Phone3D } from '../components/Phone3D'
import { PhoneScreen } from '../components/PhoneScreen'
import { hero, review } from '../content'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  // Pointer-driven 3D tilt.
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const rotateY = useSpring(useTransform(px, [-1, 1], [-20, 20]), { stiffness: 90, damping: 18 })
  const rotateX = useSpring(useTransform(py, [-1, 1], [12, -12]), { stiffness: 90, damping: 18 })

  function onMove(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    px.set(((event.clientX - rect.left) / rect.width) * 2 - 1)
    py.set(((event.clientY - rect.top) / rect.height) * 2 - 1)
  }

  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40">
      <Aurora />
      <div aria-hidden className="grid-lines absolute inset-x-0 top-0 h-[760px]" />
      <div aria-hidden className="noise pointer-events-none absolute inset-0" />

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="inline-flex items-center gap-2"
            >
              <span className="depth relative inline-flex h-8 items-center gap-2 rounded-[12px] bg-black/[0.05] pl-2.5 pr-3 text-[12px] text-muted backdrop-blur">
                <Star className="size-3.5 text-accent-2" />
                {hero.badge}
              </span>
              <span className="inline-flex h-8 items-center rounded-[12px] bg-black/[0.04] px-3 text-[12px] text-faint"></span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease }}
              className="mt-7 text-balance text-[48px] font-semibold leading-[0.98] tracking-[-0.045em] sm:text-[72px]"
            >
              {hero.title}
              <br />
              <span className="text-gradient">{hero.line2}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18, ease }}
              className="mt-6 max-w-xl text-pretty text-[16px] leading-relaxed text-muted sm:text-[17px]"
            >
              {hero.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.26, ease }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <Button size="lg" href={hero.primary.href}>
                {hero.primary.label}
                <ArrowRight />
              </Button>
              <Button size="lg" variant="secondary" href={hero.secondary.href}>
                {hero.secondary.label}
              </Button>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="mt-10 grid max-w-lg grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 sm:grid-cols-4"
            >
              {hero.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-[11px] uppercase tracking-[0.14em] text-faint">{stat.label}</dt>
                  <dd className="mt-1 text-[14px] font-medium text-fg">{stat.value}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease }}
            onMouseMove={onMove}
            onMouseLeave={() => {
              px.set(0)
              py.set(0)
            }}
            className="relative mx-auto flex flex-col items-center justify-center"
          >
            {/* Studio lighting: key light, rim light, fill */}
            <div
              aria-hidden
              className="absolute left-1/2 top-[2%] -z-10 h-[180px] w-[300px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.35),transparent)] blur-2xl"
            />
            <div
              aria-hidden
              className="absolute left-1/2 top-1/2 -z-10 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(91_110_232/0.4),rgb(126_92_255/0.2)_40%,transparent_70%)] blur-3xl"
            />
            <div
              aria-hidden
              className="absolute right-[5%] top-[30%] -z-10 h-[220px] w-[180px] rounded-full bg-[radial-gradient(closest-side,rgb(217_178_106/0.3),transparent)] blur-3xl"
            />

            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }} className="relative">
              <Phone3D rotateY={rotateY} rotateX={rotateX} className="scale-[0.88] sm:scale-[1.05]">
                <div className="pointer-events-none h-full w-full">
                  <PhoneScreen />
                </div>
              </Phone3D>

              {/* Realistic floor reflection + shadow */}
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-[106%] h-[110px] w-[260px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(91_110_232/0.28),rgb(217_178_106/0.12)_40%,transparent_78%)] blur-2xl opacity-80"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-[108%] h-[14px] w-[200px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(0_0_0/0.8),transparent)] blur-md"
              />
            </motion.div>

            {/* Ground shadow + subtle product stage */}
            <div
              aria-hidden
              className="mt-4 h-[18px] w-[230px] rounded-full bg-[radial-gradient(closest-side,rgb(0_0_0/0.85),transparent)] blur-lg"
            />
            <div
              aria-hidden
              className="-mt-2 h-[6px] w-[180px] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.08),transparent)] blur-sm"
            />
          </motion.div>
        </div>
      </Container>

      <p className="relative mx-auto mt-16 max-w-[1120px] px-5 text-[12px] text-muted sm:px-8">
        By {review.author} · Published {review.published} · {review.price}
      </p>
    </section>
  )
}

import { motion } from 'motion/react'

import { Container } from '../components/Container'
import { featureVisuals } from '../components/FeatureVisuals'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { features } from '../content'

export function Features() {
  return (
    <section id="features" className="scroll-mt-24 border-t border-line py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={features.eyebrow} title={features.title} description={features.description} />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.items.map((item, i) => {
            const Visual = featureVisuals[item.key]
            return (
              <Reveal key={item.key} delay={(i % 3) * 0.08} className="h-full">
                <motion.article
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="depth group relative flex h-full flex-col overflow-hidden rounded-card bg-surface shadow-glow transition-shadow duration-500 hover:shadow-[0_40px_90px_-30px_rgb(91_110_232/0.35)] hover:[--depth-edge:rgb(91_110_232/0.5)]"
                >
                  <div className="relative h-[220px] overflow-hidden border-b border-line bg-[radial-gradient(70%_60%_at_50%_0%,rgb(91_110_232/0.10),transparent)]">
                    <Visual />
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-surface to-transparent"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[11px] uppercase tracking-[0.16em] text-accent">{item.tag}</span>
                      <span className="rounded-[7px] bg-black/[0.06] px-2 py-0.5 text-[11px] text-muted">{item.stat}</span>
                    </div>
                    <h3 className="mt-3 text-[17px] font-semibold tracking-tight">{item.title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-muted">{item.body}</p>
                  </div>
                </motion.article>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

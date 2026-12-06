import { motion } from 'motion/react'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { pricing } from '../content'

interface ColorItem {
  name: string
  desc: string
}

export function Colors() {
  const colors = pricing.colors
  return (
    <section id="colors" className="relative scroll-mt-24 py-24 sm:py-32 overflow-x-lg">
      <Container>
        <SectionHeading
          eyebrow={colors.eyebrow}
          title={colors.title}
          description={colors.description}
        />

        <Reveal delay={0.1} className="mt-14 overflow-x-auto rounded-card border border-line bg-surface">
          {colors.tiers.map((color: ColorItem, i: number) => (
            <motion.div
              key={color.name}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.4, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="depth rounded-card bg-surface p-6 transition-all hover:-translate-y-1 hover:shadow-[0_10px_20px_-5px_rgb(91_110_232/0.3)]"
            >
              <p className="text-[12px] uppercase tracking-[0.14em] text-faint mb-3">{color.name}</p>
              <p className="text-[14px] font-medium text-fg">{color.desc}</p>

              <p className="mt-4 text-[24px] font-semibold leading-none tracking-[-0.02em] tabular-nums">
                From {colors.storageMap['256GB']} USD
              </p>

              <p className="mt-3 text-[12px] text-muted">
                256GB: {colors.storageMap['256GB']} USD
                512GB: {colors.storageMap['512GB']} USD
                1TB: {colors.storageMap['1TB']} USD
              </p>
            </motion.div>
          ))}
        </Reveal>

        <div className="mt-14 pt-14 border-t border-line bg-surface/50">
          <p className="text-[12px] text-muted">
            Concept review. iPhone 18 Pro specifications are illustrative, not published figures.
          </p>
        </div>
      </Container>
    </section>
  )
}
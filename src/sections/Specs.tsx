import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { specs } from '../content'

export function Specs() {
  return (
    <section id="specs" className="scroll-mt-24 border-t border-line py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={specs.eyebrow} title={specs.title} />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {specs.groups.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.07} className="h-full">
              <div className="depth relative h-full rounded-card-sm bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:[--depth-edge:rgb(91_110_232/0.35)]">
                <h3 className="text-[12px] uppercase tracking-[0.18em] text-accent">{group.title}</h3>
                <dl className="mt-4 flex flex-col">
                  {group.rows.map(([label, value]) => (
                    <div key={label} className="flex items-baseline justify-between gap-3 border-t border-line py-2.5 first:border-t-0">
                      <dt className="text-[13px] text-muted">{label}</dt>
                      <dd className="text-right text-[13px] font-medium text-fg">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

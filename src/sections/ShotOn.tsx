import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { shotOn } from '../content'

// Real frames from the review roll. The camera app on the 3D phone uses the
// same valley photo as one of its scenes.
export function ShotOn() {
  return (
    <section id="gallery" className="scroll-mt-24 border-t border-line py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={shotOn.eyebrow} title={shotOn.title} description={shotOn.description} />

        <div className="mt-14 grid gap-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center">
          {shotOn.frames.map((frame, i) => (
            <Reveal key={frame.src} delay={i * 0.1}>
              <figure className="depth group relative flex flex-col overflow-hidden rounded-card bg-surface shadow-glow transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_40px_90px_-30px_rgb(0_0_0/0.6)]">
                <div className="relative overflow-hidden" style={{ aspectRatio: frame.aspect }}>
                  <img
                    src={frame.src}
                    alt={frame.alt}
                    loading="lazy"
                    className="absolute inset-0 size-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-bg/70 px-2.5 py-1 text-[11px] font-medium tracking-wide text-fg/90 backdrop-blur">
                    {frame.badge}
                  </span>
                </div>
                <figcaption className="flex items-start justify-between gap-4 p-5">
                  <div>
                    <p className="text-[15px] font-semibold tracking-tight">{frame.title}</p>
                    <p className="mt-1 text-[13px] leading-relaxed text-muted">{frame.caption}</p>
                  </div>
                  <span className="shrink-0 rounded-[7px] bg-black/[0.06] px-2 py-0.5 text-[11px] tabular-nums text-muted">
                    {frame.exif}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

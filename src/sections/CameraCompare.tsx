import { Container } from '../components/Container'
import { BeforeAfter } from '../components/BeforeAfter'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { cameraCompare } from '../content'

export function CameraCompare() {
  return (
    <section id="camera-compare" className="scroll-mt-24 border-t border-line py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow={cameraCompare.eyebrow}
          title={cameraCompare.title}
          description={cameraCompare.description}
        />
        <Reveal className="mt-14">
          <BeforeAfter
            beforeSrc={cameraCompare.image}
            afterSrc={cameraCompare.image}
            beforeLabel={cameraCompare.beforeLabel}
            afterLabel={cameraCompare.afterLabel}
            beforeFilter={cameraCompare.beforeFilter}
            afterFilter={cameraCompare.afterFilter}
            aspect="16 / 9"
            alt={cameraCompare.alt}
          />
        </Reveal>
        <p className="mt-6 text-center text-[12px] text-muted">{cameraCompare.note}</p>
      </Container>
    </section>
  )
}

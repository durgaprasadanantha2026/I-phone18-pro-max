import { Container } from '../components/Container'
import { Logo } from '../components/Logo'
import { Markdown } from '../lib/Markdown'
import { siteContent } from '../data/siteContent'

export function ContentPage({ slug }: { slug: string }) {
  const entry = siteContent[slug]
  return (
    <section className="py-16">
      <Container>
        <a
          href="#"
          className="text-[13px] text-muted transition-colors hover:text-fg"
        >
          ← Back to home
        </a>
        <div className="mt-8 max-w-3xl">
          {entry ? (
            <>
              <h1 className="text-[36px] font-semibold tracking-tight text-fg">{entry.title}</h1>
              <div className="mt-6">
                <Markdown text={entry.body} />
              </div>
            </>
          ) : (
            <>
              <h1 className="text-[36px] font-semibold tracking-tight text-fg">Not found</h1>
              <p className="mt-4 text-muted">That page doesn't exist. Try the links in the footer.</p>
            </>
          )}
        </div>
        <div className="mt-12">
          <Logo />
        </div>
      </Container>
    </section>
  )
}
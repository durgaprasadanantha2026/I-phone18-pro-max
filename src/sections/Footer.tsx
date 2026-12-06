import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cx } from '../lib/cx'
import { Container } from '../components/Container'
import { Logo } from '../components/Logo'
import { brand, footer } from '../content'
export function Footer() {
  const [expanded, setExpanded] = useState(
    Object.fromEntries(footer.columns.map((c) => [c.title, false]))
  )

  const toggleColumn = (title: string) => {
    setExpanded((prev) => ({ ...prev, [title]: !prev[title] }))
  }

  return (
    <footer className="border-t border-line py-16">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-muted">{footer.blurb}</p>
            <p className="mt-4 text-[12px] text-muted">{brand.tagline}</p>
          </div>

          {footer.columns.map((column) => (
            <div key={column.title}>
              <div
                onClick={() => toggleColumn(column.title)}
                className={cx('flex items-center gap-2 cursor-pointer')}
              >
                <p
                  className={cx(
                    'text-[12px] uppercase tracking-[0.16em]',
                    expanded[column.title] ? 'text-fg' : 'text-faint',
                  )}
                >{column.title}</p>
                <ChevronDown
                  className={cx('size-4', expanded[column.title] ? 'rotate-180' : '')}
                />
              </div>
              {expanded[column.title] && (
                <ul className="mt-4 flex flex-col gap-2.5">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a
                        href={`#${link.toLowerCase()}`}
                        className="text-[13px] text-muted transition-colors hover:text-fg"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-[12px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.legal}</p>
          <p className="max-w-md sm:text-right">{footer.note}</p>
        </div>
      </Container>
    </footer>
  )
}


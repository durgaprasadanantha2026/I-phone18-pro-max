import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { compare } from '../content'
import { cx } from '../lib/cx'

export function Compare() {
  return (
    <section id="compare" className="scroll-mt-24 border-t border-line py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={compare.eyebrow} title={compare.title} description={compare.description} />

        <Reveal delay={0.1}>
          <div className="mt-14 overflow-x-auto rounded-card border border-line bg-surface">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-line">
                  <th className="sticky left-0 z-10 bg-surface px-4 py-4 text-[12px] font-medium uppercase tracking-[0.16em] text-muted">
                    &nbsp;
                  </th>
                  {compare.columns.map((col) => (
                    <th
                      key={col.id}
                      className={cx(
                        'px-4 py-4 text-center',
                        col.tag ? 'bg-black/[0.04]' : '',
                      )}
                    >
                      <p className="text-[14px] font-semibold tracking-tight text-fg">{col.name}</p>
                      {col.tag && (
                        <span className="mt-1 inline-block rounded-full bg-accent/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                          {col.tag}
                        </span>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compare.rows.map((row, i) => (
                  <tr key={row.label} className={cx('border-t border-line', i % 2 === 1 && 'bg-black/[0.015]')}>
                    <th className="sticky left-0 z-10 bg-surface px-4 py-3 text-left text-[13px] font-medium text-muted">
                      {row.label}
                    </th>
                    {row.values.map((value, j) => (
                      <td
                        key={j}
                        className={cx(
                          'px-4 py-3 text-center text-[13px] tabular-nums',
                          j === 0 ? 'font-semibold text-fg' : 'text-fg/75',
                        )}
                      >
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <p className="mt-6 text-center text-[12px] text-muted">{compare.note}</p>
      </Container>
    </section>
  )
}
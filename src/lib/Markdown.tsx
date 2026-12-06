
import type * as React from 'react'

type Block =
  | { kind: 'h2'; text: string }
  | { kind: 'h3'; text: string }
  | { kind: 'p'; text: string }
  | { kind: 'ul'; items: string[] }
  | { kind: 'ol'; items: string[] }
  | { kind: 'hr' }

function parseBlocks(md: string): Block[] {
  const lines = md.split('\n')
  const blocks: Block[] = []
  let para: string[] = []
  let list: string[] = []
  let listKind: 'ul' | 'ol' | null = null

  const flushPara = () => {
    if (para.length) {
      blocks.push({ kind: 'p', text: para.join(' ') })
      para = []
    }
  }
  const flushList = () => {
    if (list.length && listKind) {
      blocks.push({ kind: listKind, items: list })
      list = []
      listKind = null
    }
  }

  for (const raw of lines) {
    const line = raw.trim()
    if (line === '') {
      flushPara()
      flushList()
      continue
    }
    if (line === '---') {
      flushPara()
      flushList()
      blocks.push({ kind: 'hr' })
      continue
    }
    if (line.startsWith('### ')) {
      flushPara()
      flushList()
      blocks.push({ kind: 'h3', text: line.slice(4) })
      continue
    }
    if (line.startsWith('## ')) {
      flushPara()
      flushList()
      blocks.push({ kind: 'h2', text: line.slice(3) })
      continue
    }
    if (line.startsWith('# ')) {
      flushPara()
      flushList()
      blocks.push({ kind: 'h2', text: line.slice(2) })
      continue
    }
    const ulMatch = line.match(/^[-*]\s+(.*)$/)
    const olMatch = line.match(/^\d+\.\s+(.*)$/)
    if (ulMatch) {
      flushPara()
      if (listKind && listKind !== 'ul') flushList()
      listKind = 'ul'
      list.push(ulMatch[1])
      continue
    }
    if (olMatch) {
      flushPara()
      if (listKind && listKind !== 'ol') flushList()
      listKind = 'ol'
      list.push(olMatch[1])
      continue
    }
    flushList()
    para.push(line)
  }
  flushPara()
  flushList()
  return blocks
}

function renderInline(text: string): (string | React.ReactElement)[] {
  // bold **x**, italic *x*, code `x`
  const parts: (string | React.ReactElement)[] = []
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g
  let last = 0
  let match: RegExpExecArray | null
  let key = 0
  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index))
    const token = match[0]
    if (token.startsWith('**')) {
      parts.push(<strong key={key++}>{token.slice(2, -2)}</strong>)
    } else if (token.startsWith('`')) {
      parts.push(<code key={key++} className="rounded bg-black/5 px-1 py-0.5 text-[0.9em]">{token.slice(1, -1)}</code>)
    } else {
      parts.push(<em key={key++}>{token.slice(1, -1)}</em>)
    }
    last = match.index + token.length
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}

export function Markdown({ text }: { text: string }) {
  const blocks = parseBlocks(text)
  return (
    <div className="prose-content flex flex-col gap-4 text-[15px] leading-relaxed text-muted">
      {blocks.map((b, i) => {
        if (b.kind === 'h2') {
          return <h2 key={i} className="mt-6 text-[22px] font-semibold tracking-tight text-fg">{renderInline(b.text)}</h2>
        }
        if (b.kind === 'h3') {
          return <h3 key={i} className="mt-4 text-[17px] font-semibold text-fg">{renderInline(b.text)}</h3>
        }
        if (b.kind === 'p') {
          return <p key={i}>{renderInline(b.text)}</p>
        }
        if (b.kind === 'ul') {
          return (
            <ul key={i} className="flex flex-col gap-1.5 pl-5">
              {b.items.map((it, j) => (
                <li key={j} className="list-disc">{renderInline(it)}</li>
              ))}
            </ul>
          )
        }
        if (b.kind === 'ol') {
          return (
            <ol key={i} className="flex flex-col gap-1.5 pl-5">
              {b.items.map((it, j) => (
                <li key={j} className="list-decimal">{renderInline(it)}</li>
              ))}
            </ol>
          )
        }
        return <hr key={i} className="border-line" />
      })}
    </div>
  )
}
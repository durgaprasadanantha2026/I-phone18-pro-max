import { AnimatePresence, motion } from 'motion/react'
import { Send, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { brand, review, verdict } from '../content'
import { cx } from '../lib/cx'

type Message = { role: 'user' | 'assistant'; text: string }

type Entry = { keywords: string[]; answer: string }

const entries: Entry[] = [
  {
    keywords: ['battery', 'mah', 'hours', 'day', 'charge', 'charging', 'wired', 'magsafe'],
    answer:
      '4,200mAh silicon-carbon cell. Comfortably clears a heavy day; two days only on light use. 45W wired (10 minutes gets you through an evening out) and 25W MagSafe. No charger in the box.',
  },
  {
    keywords: ['camera', 'mp', 'megapixel', 'sensor', 'lens', 'main', 'photo', 'photos'],
    answer:
      'Three 48MP sensors (main f/1.4, ultra-wide f/1.9, 5x tetraprism telephoto), plus a 24MP autofocus front camera. The main sensor is two stops better in low light than the 17 Pro.',
  },
  {
    keywords: ['zoom', 'telephoto', '5x', 'optical'],
    answer: '5x optical tetraprism telephoto at 48MP — sharp enough to crop into twice and still keep detail.',
  },
  {
    keywords: ['night', 'low light', 'dark'],
    answer:
      'f/1.4 and a larger sensor give you roughly two stops over the 17 Pro in low light. The 1s manual shutter shot in traffic stayed sharp while the street blurred.',
  },
  {
    keywords: ['price', 'cost', 'how much', 'buy', 'storage', '256', '512', '1tb', 'tier'],
    answer:
      'From $1,199 (256GB), $1,399 (512GB — the one to get), $1,599 (1TB). Unlocked, SIM-free. Trade-in takes up to $540 off. 256GB fills fast if you shoot spatial video.',
  },
  {
    keywords: ['weight', 'heavy', 'grams', 'thin', 'thickness', 'mm'],
    answer: '172g and 8.1mm thin — down 19g from the 17 Pro. Grade-5 titanium frame.',
  },
  {
    keywords: ['chip', 'processor', 'a20', 'cpu', 'gpu', 'performance', 'ray tracing'],
    answer:
      'A20 Pro on 2nm: 6-core CPU, 6-core GPU with hardware ray tracing. Console games hold 120fps and the back stays cool after an hour. +42% GPU over the previous generation.',
  },
  {
    keywords: ['display', 'screen', 'hz', 'refresh', 'nits', 'brightness', 'island', 'dynamic'],
    answer:
      '6.3-inch LTPO panel, 1–120Hz adaptive, 2,600 nits peak. The Dynamic Island shrinks to 13.49mm wide (down from 20.76mm, ~35% smaller). Ceramic Shield 3 glass.',
  },
  {
    keywords: ['water', 'ip68', 'resistance', 'dust'],
    answer: 'IP68 water and dust resistance, same as the 17 Pro.',
  },
  {
    keywords: ['color', 'colour', 'finish', 'titanium', 'merlot'],
    answer: 'Merlot titanium finish — a deep burgundy. Grade-5 titanium, chamfered edges.',
  },
  {
    keywords: ['compare', 'vs', 'versus', '17 pro', 'pixel', 'galaxy', 's25'],
    answer:
      'Lighter (172g vs 191g), thinner (8.1 vs 8.25mm), faster charging (45W vs 30W), f/1.4 vs f/1.78 main camera, 48MP vs 12MP telephoto. See the "How it stacks up" table for the full comparison.',
  },
  {
    keywords: ['verdict', 'score', 'rating', 'review', 'worth', 'buy'],
    answer: `${review.score}/10 — ${verdict.label}. ${verdict.summary} Pros: ${verdict.pros.join('; ')}. Cons: ${verdict.cons.join('; ')}.`,
  },
  {
    keywords: ['spatial', 'video', '3d', 'headset'],
    answer:
      'Spatial photos and video capture hold up in 3D on a headset and on screen. The 512GB or 1TB tier is recommended if you shoot spatial video.',
  },
  {
    keywords: ['controls', 'camera control', 'action button', 'button'],
    answer:
      'Camera Control gets a two-stage press (half to lock focus, full to shoot); the Action button is programmable per app.',
  },
  {
    keywords: ['design', 'body', 'frame', 'titanium', 'plateau', 'camera bump'],
    answer:
      'One-piece camera plateau milled from the same titanium billet as the frame — no seam, no wobble on a desk. 8.1mm thin, 172g.',
  },
  {
    keywords: ['memory', 'ram', '12gb', 'storage capacity'],
    answer: '12GB of memory. Storage tiers: 256GB, 512GB, or 1TB.',
  },
  {
    keywords: ['ultra wide', 'ultrawide', 'wide', 'front', 'selfie', 'front camera'],
    answer:
      'Ultra-wide: 48MP f/1.9. Telephoto: 48MP 5x. Front: 24MP autofocus. Main: 48MP f/1.4.',
  },
  {
    keywords: ['glass', 'ceramic', 'shield', 'scratch', 'durability'],
    answer: 'Ceramic Shield 3 glass on the front.',
  },
  {
    keywords: ['score', 'breakdown', 'rating', 'design score', 'camera score', 'battery score'],
    answer:
      'Overall 9.2 (Excellent). Breakdown — Design 9.5, Performance 9.3, Camera 9.4, Battery 8.8, Value 8.2.',
  },
  {
    keywords: ['pros', 'cons', 'downsides', 'drawbacks', 'negatives', 'positives'],
    answer:
      'Pros: titanium body is light and rigid; three 48MP sensors with usable depth; 120Hz that holds under load; Camera Control two-stage shutter. Cons: battery merely good; 256GB base fills fast with spatial video; no charger in the box.',
  },
  {
    keywords: ['headphone', 'jack', '3.5', 'audio', 'wired headphones'],
    answer:
      'The review does not list a headphone jack; like recent iPhones it is wireless-only (AirPods).',
  },
  {
    keywords: ['release', 'when', 'available', 'ships', 'shipping', 'date', 'launch'],
    answer:
      'Review published 4 December 2026. Merlot Titanium 512GB ships 12 December. Unlocked, SIM-free.',
  },
  {
    keywords: ['author', 'who', 'wrote', 'reviewer', 'aarav'],
    answer: 'Reviewed by Aarav Mehta. Probe tests hardware for a fortnight.',
  },
  {
    keywords: ['software', 'ios', 'operating system', 'updates'],
    answer:
      'The review focuses on hardware; no iOS version or software feature list is included in the review content.',
  },
  {
    keywords: ['thickness', 'slim', 'profile'],
    answer: '8.1mm thick.',
  },
  {
    keywords: ['hi', 'hello', 'hey', 'greetings'],
    answer: `Hi! Ask me anything about the ${review.product} — camera, battery, price, design, or how it compares.`,
  },
  {
    keywords: ['thanks', 'thank you', 'thx'],
    answer: 'You are welcome. Anything else about the iPhone 18 Pro?',
  },
]

const suggestions = [
  'How good is the camera?',
  'What is the battery life?',
  'How much does it cost?',
  'Is it worth upgrading from the 17 Pro?',
  'What is the weight and size?',
]

function answerFor(question: string): string {
  const q = question.toLowerCase()
  const tokens = q.split(/[^a-z0-9]+/).filter(Boolean)
  let best = { score: 0, answer: '' }
  for (const entry of entries) {
    let score = 0
    for (const kw of entry.keywords) {
      if (q.includes(kw)) score += 3
      for (const t of tokens) {
        if (kw.includes(t) && t.length > 2) score += 1
      }
    }
    if (score > best.score) best = { score, answer: entry.answer }
  }
  if (best.score === 0) {
    return `I can answer questions about the ${review.product}'s camera, battery, chip, display, design, price, and how it compares. Try one of the suggested questions below.`
  }
  return best.answer
}

export function Chatbot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', text: `Hi — I'm the ${brand.name} assistant. Ask me anything about the ${review.product} review.` },
  ])
  const triggerRef = useRef<HTMLButtonElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault()
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    if (open) return
    triggerRef.current?.focus()
  }, [open])

  function send(text?: string) {
    const q = (text ?? input).trim()
    if (!q) return
    const a = answerFor(q)
    setMessages((m) => [...m, { role: 'user', text: q }, { role: 'assistant', text: a }])
    setInput('')
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="chatbot-title"
            className="fixed bottom-24 right-5 z-50 flex w-[min(380px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-card bg-surface shadow-[0_30px_80px_-20px_rgb(0_0_0/0.35)]"
            style={{ maxHeight: 'min(560px, 70vh)' }}
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <div>
                <p id="chatbot-title" className="text-[13px] font-semibold">Ask about the {review.product}</p>
                <p className="text-[11px] text-muted">Grounded in the review</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="grid size-7 place-items-center rounded-[8px] text-muted transition-colors hover:bg-black/[0.06] hover:text-fg"
              >
                <X className="size-4" />
              </button>
            </div>
            <div role="log" aria-live="polite" aria-relevant="additions" className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={cx(
                    'max-w-[88%] rounded-[14px] px-3 py-2 text-[13px] leading-relaxed',
                    m.role === 'user'
                      ? 'ml-auto bg-accent text-white'
                      : 'bg-black/[0.05] text-fg',
                  )}
                >
                  {m.text}
                </div>
              ))}
              {messages.length <= 1 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      className="rounded-full border border-line bg-surface px-3 py-1 text-[11.5px] text-muted transition-colors hover:bg-black/[0.04] hover:text-fg"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                send()
              }}
              className="flex items-center gap-2 border-t border-line px-3 py-3"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question…"
                className="flex-1 rounded-[12px] bg-black/[0.04] px-3 py-2 text-[13px] outline-none placeholder:text-faint focus:bg-black/[0.06]"
              />
              <button
                type="submit"
                aria-label="Send"
                className="grid size-9 place-items-center rounded-[12px] bg-accent text-white transition-transform active:scale-95"
              >
                <Send className="size-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Open product chat"
        aria-expanded={open}
        aria-haspopup="dialog"
        className="fixed bottom-5 right-5 z-50 grid size-14 place-items-center rounded-full bg-accent text-white shadow-[0_12px_30px_-8px_rgb(91_110_232/0.6)] transition-transform hover:scale-105 active:scale-95"
      >
        <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden>
          <path d="M4.5 15.5 C 3.5 8, 9 3, 15.5 4.5 C 19.5 5.5, 21.5 9, 20.5 12.5 C 19.5 16.5, 14 18.5, 8.5 17 C 5.5 16, 4.5 16.5, 4.5 15.5 Z" />
          <path d="M15.5 4.5 C 16.5 2.5, 18.5 2.5, 18.5 4 C 18.5 5, 17.5 5.5, 16.5 5.5 Z" />
        </svg>
      </button>
    </>
  )
}

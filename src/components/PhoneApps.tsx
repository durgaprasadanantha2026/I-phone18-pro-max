import { motion } from 'motion/react'
import {
  ArrowLeft,
  Bell,
  Bluetooth,
  CreditCard,
  Globe,
  Mail,
  Map,
  Moon,
  Music,
  Pause,
  Play,
  Search,
  ShoppingBag,
  SkipBack,
  SkipForward,
  Volume2,
  Wifi,
} from 'lucide-react'
import { useState } from 'react'

import { cx } from '../lib/cx'

// Shared chrome for every in-phone app.
function AppShell({
  title,
  onClose,
  children,
  right,
}: {
  title: string
  onClose: () => void
  children: React.ReactNode
  right?: React.ReactNode
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.22 }}
      className="relative flex h-full w-full flex-col bg-[#0a0810] pt-[30px]"
    >
      <div className="flex items-center justify-between px-2.5 pb-2">
        <button type="button" onClick={onClose} className="flex items-center gap-0.5 text-[8px] text-white/70">
          <ArrowLeft className="size-3" />
          Home
        </button>
        <span className="text-[8px] font-semibold tracking-wide text-white/90">{title}</span>
        <span className="min-w-[24px] text-right text-[7px] text-white/45">{right}</span>
      </div>
      <div className="flex-1 overflow-y-auto px-2.5 pb-3">{children}</div>
    </motion.div>
  )
}

// ---- Settings ----
export function SettingsApp({ onClose }: { onClose: () => void }) {
  const [toggles, setToggles] = useState({
    wifi: true,
    bluetooth: true,
    airplane: false,
    dark: true,
    notif: true,
  })
  const toggle = (key: keyof typeof toggles) =>
    setToggles((t) => ({ ...t, [key]: !t[key] }))

  const rows: { key: keyof typeof toggles; label: string; icon: React.ReactNode; sub: string }[] = [
    { key: 'wifi', label: 'Wi-Fi', icon: <Wifi className="size-3" />, sub: 'Probe-5G' },
    { key: 'bluetooth', label: 'Bluetooth', icon: <Bluetooth className="size-3" />, sub: 'On' },
    { key: 'airplane', label: 'Airplane Mode', icon: <Globe className="size-3" />, sub: '' },
    { key: 'dark', label: 'Dark Appearance', icon: <Moon className="size-3" />, sub: '' },
    { key: 'notif', label: 'Notifications', icon: <Bell className="size-3" />, sub: 'On' },
  ]

  return (
    <AppShell title="SETTINGS" onClose={onClose}>
      <div className="space-y-1.5">
        <p className="text-[6.5px] uppercase tracking-[0.14em] text-white/35">General</p>
        {rows.map((row) => (
          <button
            key={row.key}
            type="button"
            onClick={() => toggle(row.key)}
            className="flex w-full items-center gap-2 rounded-[8px] bg-white/[0.06] px-2 py-1.5"
          >
            <span className="grid size-6 place-items-center rounded-[6px] bg-white/10 text-white/80">{row.icon}</span>
            <span className="flex-1 text-left">
              <span className="block text-[8px] font-medium text-white/90">{row.label}</span>
              {row.sub && <span className="block text-[6.5px] text-white/45">{row.sub}</span>}
            </span>
            <span
              className={cx(
                'relative h-[12px] w-[22px] rounded-full transition-colors',
                toggles[row.key] ? 'bg-[#34c759]' : 'bg-white/20',
              )}
            >
              <span
                className={cx(
                  'absolute top-[2px] size-[8px] rounded-full bg-white transition-all',
                  toggles[row.key] ? 'left-[12px]' : 'left-[2px]',
                )}
              />
            </span>
          </button>
        ))}
      </div>
    </AppShell>
  )
}

// ---- Music ----
export function MusicApp({ onClose }: { onClose: () => void }) {
  const [playing, setPlaying] = useState(false)
  const progress = 34
  const tracks = ['Merlot (live)', 'Island Lights', 'City at 1s', 'Valley Road']
  const [track, setTrack] = useState(0)

  return (
    <AppShell title="MUSIC" onClose={onClose}>
      <div className="flex flex-col items-center gap-2 pt-2">
        <div className="relative size-24 overflow-hidden rounded-[12px] bg-gradient-to-br from-[#ff5f6d] to-[#c2185b] shadow-[0_12px_30px_-12px_rgb(255_95_109/0.6)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgb(255_255_255/0.3),transparent_60%)]" />
          <Music className="absolute left-1/2 top-1/2 size-8 -translate-x-1/2 -translate-y-1/2 text-white/80" />
        </div>
        <p className="mt-1 text-[9px] font-semibold text-white/90">{tracks[track]}</p>
        <p className="text-[7px] text-white/45">Probe Sessions · 3:42</p>
        <div className="mt-1 w-full">
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/15">
            <div className="h-full rounded-full bg-white transition-all" style={{ width: `${progress}%` }} />
          </div>
          <div className="mt-0.5 flex justify-between text-[6px] text-white/40">
            <span>1:16</span>
            <span>3:42</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => setTrack((t) => (t + tracks.length - 1) % tracks.length)} className="text-white/70">
            <SkipBack className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="grid size-9 place-items-center rounded-full bg-white text-black"
          >
            {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
          </button>
          <button type="button" onClick={() => setTrack((t) => (t + 1) % tracks.length)} className="text-white/70">
            <SkipForward className="size-4" />
          </button>
        </div>
        <div className="mt-1 flex w-full items-center gap-1.5">
          <Volume2 className="size-3 text-white/50" />
          <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/15">
            <div className="h-full w-[60%] rounded-full bg-white/60" />
          </div>
        </div>
      </div>
    </AppShell>
  )
}

// ---- Weather ----
export function WeatherApp({ onClose }: { onClose: () => void }) {
  const hours = [
    { t: 'Now', temp: 18, icon: '☀' },
    { t: '10', temp: 19, icon: '☀' },
    { t: '11', temp: 20, icon: '⛅' },
    { t: '12', temp: 21, icon: '⛅' },
    { t: '13', temp: 20, icon: '🌧' },
    { t: '14', temp: 18, icon: '🌧' },
  ]
  return (
    <AppShell title="WEATHER" onClose={onClose}>
      <div className="flex flex-col items-center pt-2">
        <p className="text-[7px] text-white/50">Cupertino</p>
        <p className="mt-0.5 text-[26px] font-light leading-none tabular-nums text-white/95">18°</p>
        <p className="mt-0.5 text-[8px] text-white/60">Sunny · H:21° L:12°</p>
        <div className="mt-3 flex w-full gap-1 overflow-x-auto">
          {hours.map((h) => (
            <div key={h.t} className="flex min-w-[28px] flex-col items-center gap-0.5 rounded-[6px] bg-white/[0.06] px-1 py-1">
              <span className="text-[6px] text-white/45">{h.t}</span>
              <span className="text-[10px]">{h.icon}</span>
              <span className="text-[7px] tabular-nums text-white/80">{h.temp}°</span>
            </div>
          ))}
        </div>
        <div className="mt-3 w-full space-y-1">
          {[
            { k: 'Wind', v: '8 km/h' },
            { k: 'Humidity', v: '42%' },
            { k: 'UV Index', v: '4' },
            { k: 'Pressure', v: '1013 hPa' },
          ].map((r) => (
            <div key={r.k} className="flex justify-between rounded-[6px] bg-white/[0.06] px-2 py-1">
              <span className="text-[7px] text-white/45">{r.k}</span>
              <span className="text-[7px] font-medium text-white/85">{r.v}</span>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  )
}

// ---- Wallet ----
export function WalletApp({ onClose }: { onClose: () => void }) {
  const cards = [
    { name: 'Probe Card', balance: '$4,280.12', color: 'from-[#2b2f3a] to-[#0d0f14]', last4: '4821' },
    { name: 'Merlot Debit', balance: '$1,102.50', color: 'from-[#7d3547] to-[#2c0f18]', last4: '9077' },
  ]
  return (
    <AppShell title="WALLET" onClose={onClose}>
      <div className="space-y-2 pt-1">
        {cards.map((c) => (
          <div key={c.last4} className={`relative overflow-hidden rounded-[10px] bg-gradient-to-br ${c.color} p-2.5 shadow-[0_10px_24px_-12px_rgb(0_0_0/0.8)]`}>
            <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_10%_0%,rgb(255_255_255/0.18),transparent_55%)]" />
            <div className="relative">
              <p className="text-[6.5px] uppercase tracking-[0.14em] text-white/50">{c.name}</p>
              <p className="mt-1 text-[11px] font-semibold tabular-nums text-white/95">{c.balance}</p>
              <div className="mt-2 flex items-center justify-between">
                <CreditCard className="size-3 text-white/60" />
                <span className="text-[6.5px] tabular-nums text-white/60">•••• {c.last4}</span>
              </div>
            </div>
          </div>
        ))}
        <div className="mt-2 space-y-1">
          <p className="text-[6.5px] uppercase tracking-[0.14em] text-white/35">Recent</p>
          {[
            { m: 'Apple Store', a: '-$1,199.00', t: 'Today' },
            { m: 'Probe Coffee', a: '-$4.80', t: 'Yesterday' },
            { m: 'Salary', a: '+$4,820.00', t: '2 days ago' },
          ].map((r) => (
            <div key={r.m} className="flex items-center justify-between rounded-[6px] bg-white/[0.06] px-2 py-1">
              <div>
                <p className="text-[7.5px] font-medium text-white/85">{r.m}</p>
                <p className="text-[6px] text-white/40">{r.t}</p>
              </div>
              <span className={`text-[7.5px] font-semibold tabular-nums ${r.a.startsWith('+') ? 'text-[#34c759]' : 'text-white/85'}`}>
                {r.a}
              </span>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  )
}

// ---- Messages ----
export function MessagesApp({ onClose }: { onClose: () => void }) {
  const threads = [
    { name: 'Aarav', preview: 'Shipped the review draft.', time: '2m', unread: 2 },
    { name: 'Probe Team', preview: 'New firmware build ready.', time: '1h', unread: 0 },
    { name: 'Mom', preview: 'Call me when free.', time: '3h', unread: 1 },
  ]
  return (
    <AppShell title="MESSAGES" onClose={onClose}>
      <div className="space-y-1 pt-1">
        {threads.map((t) => (
          <button key={t.name} type="button" className="flex w-full items-center gap-2 rounded-[8px] bg-white/[0.06] px-2 py-1.5">
            <span className="grid size-7 place-items-center rounded-full bg-gradient-to-br from-[#5ddc6b] to-[#1f9c46] text-[9px] font-semibold text-white">
              {t.name[0]}
            </span>
            <span className="flex-1 text-left">
              <span className="flex items-center justify-between">
                <span className="text-[8px] font-semibold text-white/90">{t.name}</span>
                <span className="text-[6px] text-white/40">{t.time}</span>
              </span>
              <span className="block text-[7px] text-white/50">{t.preview}</span>
            </span>
            {t.unread > 0 && (
              <span className="grid size-3.5 place-items-center rounded-full bg-[#007aff] text-[6px] font-bold text-white">
                {t.unread}
              </span>
            )}
          </button>
        ))}
      </div>
    </AppShell>
  )
}

// ---- Maps ----
export function MapsApp({ onClose }: { onClose: () => void }) {
  return (
    <AppShell title="MAPS" onClose={onClose}>
      <div className="relative h-full w-full overflow-hidden rounded-[10px]">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#1a2a1a,#2a3a2a_40%,#1a2a2a_70%,#0a1a1a)]" />
        <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'repeating-linear-gradient(0deg,transparent,transparent 14px,rgb(255_255_255/0.06) 14px,rgb(255_255_255/0.06) 15px), repeating-linear-gradient(90deg,transparent,transparent 14px,rgb(255_255_255/0.06) 14px,rgb(255_255_255/0.06) 15px)' }} />
        <div className="absolute left-[20%] top-[30%] size-2 rounded-full bg-[#ff3b30]" />
        <div className="absolute left-[55%] top-[50%] flex flex-col items-center">
          <Map className="size-4 text-[#007aff]" />
          <span className="mt-0.5 rounded-[3px] bg-white/90 px-1 text-[6px] font-semibold text-black">You</span>
        </div>
        <div className="absolute left-[70%] top-[20%] size-2 rounded-full bg-[#ff9500]" />
        <div className="absolute inset-x-2 top-2 flex items-center gap-1 rounded-full bg-white/90 px-2 py-1">
          <Search className="size-2.5 text-black/50" />
          <span className="text-[7px] text-black/50">Search places</span>
        </div>
      </div>
    </AppShell>
  )
}

// ---- Safari ----
export function SafariApp({ onClose }: { onClose: () => void }) {
  return (
    <AppShell title="SAFARI" onClose={onClose} right="probe.com">
      <div className="flex h-full flex-col gap-1.5 pt-1">
        <div className="flex items-center gap-1 rounded-full bg-white/10 px-2 py-1">
          <Globe className="size-2.5 text-white/50" />
          <span className="text-[7px] text-white/70">probe.com/review</span>
        </div>
        <div className="flex-1 overflow-hidden rounded-[8px] bg-white/[0.04]">
          <div className="flex h-full flex-col items-center justify-center gap-1 p-3 text-center">
            <Globe className="size-6 text-white/30" />
            <p className="text-[8px] font-medium text-white/70">Probe review</p>
            <p className="text-[6.5px] text-white/40">iPhone 18 Pro · smaller island, serious camera</p>
          </div>
        </div>
        <div className="flex items-center justify-around pt-1">
          {[ArrowLeft, ArrowLeft, Mail, ShoppingBag].map((Icon, i) => (
            <Icon key={i} className="size-3 text-white/40" />
          ))}
        </div>
      </div>
    </AppShell>
  )
}

// ---- Notes ----
export function NotesApp({ onClose }: { onClose: () => void }) {
  const notes = ['iPhone 18 Pro notes', 'Camera test results', 'Battery log']
  return (
    <AppShell title="NOTES" onClose={onClose}>
      <div className="space-y-1 pt-1">
        {notes.map((n) => (
          <button key={n} type="button" className="block w-full rounded-[8px] bg-white/[0.06] px-2 py-1.5 text-left">
            <p className="text-[8px] font-medium text-white/90">{n}</p>
            <p className="mt-0.5 text-[6.5px] text-white/40">Edited today</p>
          </button>
        ))}
        <button type="button" className="mt-2 w-full rounded-[8px] border border-dashed border-white/20 px-2 py-1.5 text-[7.5px] text-white/50">
          + New note
        </button>
      </div>
    </AppShell>
  )
}

// ---- Clock ----
export function ClockApp({ onClose }: { onClose: () => void }) {
  const now = new Date()
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  return (
    <AppShell title="CLOCK" onClose={onClose}>
      <div className="flex flex-col items-center gap-3 pt-2">
        <p className="text-[22px] font-light tabular-nums text-white/95">{time}</p>
        <p className="text-[7px] text-white/45">Cupertino · Pacific Time</p>
        <div className="w-full space-y-1">
          <p className="text-[6.5px] uppercase tracking-[0.14em] text-white/35">Alarms</p>
          {[
            { t: '07:00', label: 'Wake up', on: true },
            { t: '09:30', label: 'Review call', on: false },
          ].map((a) => (
            <div key={a.t} className="flex items-center justify-between rounded-[6px] bg-white/[0.06] px-2 py-1">
              <div>
                <p className="text-[9px] font-light tabular-nums text-white/90">{a.t}</p>
                <p className="text-[6px] text-white/40">{a.label}</p>
              </div>
              <span className={cx('h-[10px] w-[18px] rounded-full', a.on ? 'bg-[#34c759]' : 'bg-white/20')} />
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  )
}

// ---- Store ----
export function StoreApp({ onClose }: { onClose: () => void }) {
  const apps = [
    { name: 'Probe', sub: 'Hardware, tested honestly', color: 'from-[#6e8bff] to-[#1b45c9]' },
    { name: 'Camera Pro', sub: 'Pro capture tools', color: 'from-[#5b5f6b] to-[#22252c]' },
    { name: 'Valley Maps', sub: 'Offline hiking maps', color: 'from-[#4ad991] to-[#1a7f5a]' },
  ]
  return (
    <AppShell title="STORE" onClose={onClose}>
      <div className="space-y-1.5 pt-1">
        <p className="text-[6.5px] uppercase tracking-[0.14em] text-white/35">Featured</p>
        {apps.map((a) => (
          <button key={a.name} type="button" className="flex w-full items-center gap-2 rounded-[8px] bg-white/[0.06] px-2 py-1.5">
            <span className={`grid size-8 place-items-center rounded-[8px] bg-gradient-to-br ${a.color} text-[9px] font-bold text-white`}>
              {a.name[0]}
            </span>
            <span className="flex-1 text-left">
              <p className="text-[8px] font-medium text-white/90">{a.name}</p>
              <p className="text-[6.5px] text-white/45">{a.sub}</p>
            </span>
            <span className="rounded-full bg-white/15 px-2 py-0.5 text-[6.5px] font-semibold text-white/85">GET</span>
          </button>
        ))}
      </div>
    </AppShell>
  )
}

// Map of app id -> component. Home screen uses this.
export const APP_COMPONENTS: Record<string, React.ComponentType<{ onClose: () => void }>> = {
  settings: SettingsApp,
  music: MusicApp,
  weather: WeatherApp,
  wallet: WalletApp,
  messages: MessagesApp,
  maps: MapsApp,
  safari: SafariApp,
  notes: NotesApp,
  clock: ClockApp,
  store: StoreApp,
}

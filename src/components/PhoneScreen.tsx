import { motion } from 'motion/react'
import {
  Camera,
  ChevronLeft,
  Clock,
  CloudSun,
  Compass,
  Image as ImageIcon,
  Map,
  MessageSquare,
  Moon,
  Music,
  Settings,
  ShoppingBag,
  StickyNote,
  Wallet,
  Zap,
} from 'lucide-react'
import { useState, type ReactNode } from 'react'

import { APP_COMPONENTS } from './PhoneApps'
import { cx } from '../lib/cx'

const ZOOMS = [0.5, 1, 3, 5]
const QUALITY = ['12MP', '24MP', '48MP RAW']

type Shot = {
  id: number
  scene: number
  zoom: number
  quality: number
  exposure: number
  night: boolean
}

const SCENES: { label: string; art: ReactNode }[] = [
  {
    label: 'Harbour dusk',
    art: (
      <>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#16224a_0%,#3c4480_34%,#96688a_58%,#e0a18d_68%,#101426_80%,#070a14_100%)]" />
        <div className="absolute left-[46%] top-[52%] size-9 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#ffe9c0,#f0a878_62%,transparent_76%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[25%] bg-[linear-gradient(180deg,rgb(10_14_28/0.15),rgb(5_7_14/0.96))]" />
        <div className="absolute bottom-[25%] left-[16%] h-[8%] w-[15%] rounded-[2px] bg-[#0a0d18]/85" />
        <div className="absolute bottom-[25%] right-[22%] h-[13%] w-[21%] rounded-[2px] bg-[#0a0d18]/85" />
      </>
    ),
  },
  {
    label: 'Neon alley',
    art: (
      <>
        <div className="absolute inset-0 bg-[linear-gradient(150deg,#140a1e,#3a0f45_38%,#7a1c55_62%,#150710_100%)]" />
        <div className="absolute left-[18%] top-[16%] h-[48%] w-[13%] rounded-full bg-[radial-gradient(closest-side,rgb(255_106_196/0.85),transparent)] blur-[6px]" />
        <div className="absolute right-[14%] top-[30%] h-[42%] w-[10%] rounded-full bg-[radial-gradient(closest-side,rgb(91_110_232/0.85),transparent)] blur-[6px]" />
        <div className="absolute inset-x-0 bottom-0 h-[34%] bg-[linear-gradient(180deg,rgb(10_4_14/0.1),rgb(5_2_9/0.96))]" />
      </>
    ),
  },
  {
    label: 'Studio portrait',
    art: (
      <>
        <div className="absolute inset-0 bg-[linear-gradient(160deg,#3a2418,#6b4326_42%,#c48a5a_72%,#1d120c_100%)]" />
        <div className="absolute left-1/2 top-[42%] size-[46%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_40%_30%,#f8dfc0,#b07a4e_62%,#3b2416_100%)]" />
        <div className="absolute left-1/2 top-[60%] h-[44%] w-[76%] -translate-x-1/2 rounded-t-full bg-[#23150e]/90" />
      </>
    ),
  },
  {
    label: 'Merlot macro',
    art: (
      <>
        <div className="absolute inset-0 bg-[linear-gradient(160deg,#4a1a26,#7d3547_42%,#2b0f18_100%)]" />
        {[
          { left: '14%', top: '20%', size: '18%' },
          { left: '68%', top: '32%', size: '13%' },
          { left: '44%', top: '76%', size: '22%' },
        ].map((b) => (
          <div
            key={b.left}
            className="absolute rounded-full bg-[radial-gradient(circle,rgb(255_206_214/0.35),transparent_70%)] blur-[2px]"
            style={{ left: b.left, top: b.top, width: b.size, aspectRatio: '1' }}
          />
        ))}
        <div className="absolute left-1/2 top-1/2 size-[56%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_36%_30%,#d59aa0,#6b2a37_64%,#2a0d14_100%)]" />
      </>
    ),
  },
  {
    label: 'Alpine valley',
    art: (
      <img
        src="/images/alpine-valley.webp"
        alt="Alpine valley with snow-capped peaks and green slopes"
        className="absolute inset-0 size-full object-cover"
      />
    ),
  },
]

// Frames already on the review roll, so Photos has something to show before you
// have taken a shot.
const SAMPLES = [
  { src: '/images/alpine-valley.webp', label: 'Alpine valley' },
  { src: '/images/shot-on-iphone.webp', label: '1s handheld' },
]

const APPS = [
  { id: 'camera', label: 'Camera', Icon: Camera, tint: 'from-[#5b5f6b] to-[#22252c]' },
  { id: 'photos', label: 'Photos', Icon: ImageIcon, tint: 'from-[#ff9d5c] to-[#e0457b]' },
  { id: 'settings', label: 'Settings', Icon: Settings, tint: 'from-[#8b909c] to-[#3a3f4a]' },
  { id: 'music', label: 'Music', Icon: Music, tint: 'from-[#ff5f6d] to-[#c2185b]' },
  { id: 'maps', label: 'Maps', Icon: Map, tint: 'from-[#4ad991] to-[#1a7f5a]' },
  { id: 'messages', label: 'Messages', Icon: MessageSquare, tint: 'from-[#5ddc6b] to-[#1f9c46]' },
  { id: 'wallet', label: 'Wallet', Icon: Wallet, tint: 'from-[#2b2f3a] to-[#0d0f14]' },
  { id: 'weather', label: 'Weather', Icon: CloudSun, tint: 'from-[#59b8ff] to-[#2a5fd0]' },
]

const DOCK = [
  { id: 'safari', label: 'Safari', Icon: Compass, tint: 'from-[#4fb8ff] to-[#1560d8]' },
  { id: 'notes', label: 'Notes', Icon: StickyNote, tint: 'from-[#ffe066] to-[#e0a91b]' },
  { id: 'clock', label: 'Clock', Icon: Clock, tint: 'from-[#3a3f4a] to-[#15171c]' },
  { id: 'store', label: 'Store', Icon: ShoppingBag, tint: 'from-[#4f8bff] to-[#1b45c9]' },
]

function SceneArt({ scene, zoom = 1, exposure = 0 }: { scene: number; zoom?: number; exposure?: number }) {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ filter: `brightness(${1 + exposure * 0.2})` }}>
      <div
        className="absolute inset-0 origin-center transition-transform duration-500 ease-out"
        style={{ transform: `scale(${1 + (zoom - 1) * 0.22})` }}
      >
        {SCENES[scene].art}
      </div>
    </div>
  )
}

function StatusBar() {
  return (
    <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-4 pt-[9px] text-[9px] font-semibold text-white">
      <span className="tracking-tight">9:41</span>
      <span className="flex items-center gap-[5px]">
        <span className="flex items-end gap-[2px]">
          {[3, 5, 7, 9].map((h) => (
            <i key={h} className="block w-[2px] rounded-[1px] bg-white/85" style={{ height: h }} />
          ))}
        </span>
        <span className="flex h-[8px] w-[16px] items-center rounded-[3px] border border-white/50 p-[1.5px]">
          <i className="block h-full w-[72%] rounded-[1px] bg-white/85" />
        </span>
      </span>
    </div>
  )
}

function DynamicIsland() {
  return (
    <div className="absolute left-1/2 top-[6px] z-30 h-[17px] w-[56px] -translate-x-1/2 rounded-full bg-black shadow-[0_1px_2px_rgb(0_0_0/0.8)]">
      <span className="absolute right-[6px] top-1/2 size-[5px] -translate-y-1/2 rounded-full bg-[#101a33] ring-1 ring-white/20" />
    </div>
  )
}

export function PhoneScreen({ interactive = true }: { interactive?: boolean }) {
  const [app, setApp] = useState<string>('home')
  const [shots, setShots] = useState<Shot[]>([])

  const ActiveApp = app !== 'home' && app !== 'camera' && app !== 'photos' ? APP_COMPONENTS[app] : null

  return (
    <div className={cx('relative h-full w-full overflow-hidden bg-[#07060b] text-white', !interactive && 'pointer-events-none')}>
      {app === 'home' && (
          <motion.div
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.22 }}
            className="relative flex h-full w-full flex-col"
          >
            <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_18%_0%,#4a1d33_0%,#25101d_42%,#0a0710_100%)]" />
            <div className="absolute -left-12 top-20 size-40 rounded-full bg-[radial-gradient(closest-side,rgb(255_106_156/0.32),transparent)] blur-xl" />
            <div className="absolute -right-14 bottom-12 size-44 rounded-full bg-[radial-gradient(closest-side,rgb(217_178_106/0.26),transparent)] blur-xl" />

            <div className="relative z-10 grid grid-cols-4 gap-x-2 gap-y-4 px-3 pt-[34px]">
              {APPS.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => interactive && setApp(entry.id)}
                  className="group flex flex-col items-center gap-1"
                >
                  <span
                    className={cx(
                      'grid size-[34px] place-items-center rounded-[10px] bg-gradient-to-br text-white shadow-[0_4px_10px_-4px_rgb(0_0_0/0.9),inset_0_1px_0_rgb(255_255_255/0.25)] transition-transform group-active:scale-95',
                      entry.tint,
                    )}
                  >
                    <entry.Icon className="size-[17px]" strokeWidth={1.9} />
                  </span>
                  <span className="text-[7px] leading-none text-white/85">{entry.label}</span>
                </button>
              ))}
            </div>

            <div className="relative z-10 mt-auto mx-3 mb-2.5 flex items-center justify-around rounded-[18px] border border-white/10 bg-white/[0.12] px-3 py-2 backdrop-blur">
              {DOCK.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  aria-label={entry.label}
                  onClick={() => interactive && setApp(entry.id)}
                  className={cx(
                    'grid size-[30px] place-items-center rounded-[9px] bg-gradient-to-br text-white shadow-[0_4px_10px_-4px_rgb(0_0_0/0.9),inset_0_1px_0_rgb(255_255_255/0.25)]',
                    entry.tint,
                  )}
                >
                  <entry.Icon className="size-[15px]" strokeWidth={1.9} />
                </button>
              ))}
            </div>


          </motion.div>
        )}

        {app === 'camera' && (
          <CameraApp
            onClose={() => setApp('home')}
            onOpenPhotos={() => setApp('photos')}
            lastShot={shots[0]}
            onCapture={(shot) => setShots((current) => [{ ...shot, id: Date.now() }, ...current])}
          />
        )}

        {app === 'photos' && (
          <PhotosApp shots={shots} onClose={() => setApp('home')} onOpenCamera={() => setApp('camera')} />
        )}

        {ActiveApp && <ActiveApp onClose={() => setApp('home')} />}

      <StatusBar />
      <DynamicIsland />
    </div>
  )
}

function Chip({ active, onClick, children }: { active?: boolean; onClick?: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cx(
        'rounded-full px-2 py-[3px] text-[8px] font-semibold leading-none transition-colors',
        active ? 'bg-white text-black' : 'bg-white/15 text-white/85 hover:bg-white/25',
      )}
    >
      {children}
    </button>
  )
}

function CameraApp({
  onClose,
  onOpenPhotos,
  onCapture,
  lastShot,
}: {
  onClose: () => void
  onOpenPhotos: () => void
  onCapture: (shot: Omit<Shot, 'id'>) => void
  lastShot?: Shot
}) {
  const [scene, setScene] = useState(0)
  const [zoom, setZoom] = useState(1)
  const [quality, setQuality] = useState(2)
  const [exposure, setExposure] = useState(0)
  const [night, setNight] = useState(false)
  const [flash, setFlash] = useState(false)
  const [saved, setSaved] = useState(false)

  function shoot() {
    onCapture({ scene, zoom, quality, exposure, night })
    setFlash(true)
    setSaved(true)
    setTimeout(() => setFlash(false), 480)
    setTimeout(() => setSaved(false), 1500)
  }

  const detail = [58, 76, 100][quality]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="relative flex h-full w-full flex-col bg-[#050508] pt-[30px]"
    >
      <div className="flex items-center justify-between px-2.5 pb-1.5">
        <button type="button" onClick={onClose} className="flex items-center gap-0.5 text-[8px] text-white/70">
          <ChevronLeft className="size-3" />
          Home
        </button>
        <span className="text-[8px] font-semibold tracking-wide text-white/90">PHOTO</span>
        <span className="flex items-center gap-1 text-[7px] text-white/60">
          <Zap className="size-2.5" />
          {QUALITY[quality]}
        </span>
      </div>

      <div className="relative mx-2 overflow-hidden rounded-[10px] ring-1 ring-white/10" style={{ flex: '1 1 0%', minHeight: 0 }}>
        <SceneArt scene={scene} zoom={ZOOMS[zoom]} exposure={night ? exposure - 0.4 : exposure} />
        {night && <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_50%,transparent,rgb(30_40_90/0.45))]" />}

        {/* viewfinder chrome */}
        <div className="absolute inset-2 border border-white/15">
          <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/12" />
          <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-white/12" />
        </div>
        <div className="absolute left-2 top-2 flex items-center gap-1">
          <span className="rounded-[3px] bg-black/60 px-1 py-[1px] text-[6.5px] font-semibold tracking-wide text-accent-2">
            {QUALITY[quality]}
          </span>
          {night && <span className="rounded-[3px] bg-accent-2/90 px-1 py-[1px] text-[6.5px] font-bold text-black">NIGHT</span>}
        </div>
        <div className="absolute bottom-2 right-2 rounded-[3px] bg-black/60 px-1 py-[1px] text-[6.5px] font-semibold text-white/85">
          {ZOOMS[zoom]}× · EV {exposure > 0 ? '+' : ''}
          {exposure.toFixed(1)}
        </div>

        {/* scene picker */}
        <div className="absolute bottom-2 left-2 flex gap-1">
          {SCENES.map((s, i) => (
            <button
              key={s.label}
              type="button"
              aria-label={s.label}
              onClick={() => setScene(i)}
              className={cx(
                'relative h-5 w-5 overflow-hidden rounded-[4px] ring-1 transition-all',
                scene === i ? 'ring-2 ring-white' : 'ring-white/25 opacity-70 hover:opacity-100',
              )}
            >
              <SceneArt scene={i} />
            </button>
          ))}
        </div>

        {flash && <div className="absolute inset-0 animate-flash bg-white" />}
        {saved && (
          <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/70 px-2 py-1 text-[7px] font-semibold tracking-wide text-white">
            Saved to Photos
          </p>
        )}
      </div>

      <div className="flex items-center justify-center gap-1.5 px-2 pt-2">
        {ZOOMS.map((z, i) => (
          <Chip key={z} active={zoom === i} onClick={() => setZoom(i)}>
            {z}×
          </Chip>
        ))}
      </div>

      <div className="flex items-center justify-center gap-1.5 px-2 pt-1.5">
        {QUALITY.map((q, i) => (
          <Chip key={q} active={quality === i} onClick={() => setQuality(i)}>
            {q}
          </Chip>
        ))}
      </div>

      <div className="flex items-center gap-2 px-3 pt-1.5">
        <span className="text-[6.5px] uppercase tracking-[0.12em] text-white/40">Detail</span>
        <span className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/15">
          <span className="block h-full rounded-full bg-accent-2 transition-all duration-300" style={{ width: `${detail}%` }} />
        </span>
      </div>

      <div className="flex items-center gap-2 px-3 pt-1.5">
        <span className="w-3 text-[6.5px] tabular-nums text-white/45">EV</span>
        <input
          type="range"
          min={-2}
          max={2}
          step={0.1}
          value={exposure}
          onChange={(event) => setExposure(Number(event.target.value))}
          aria-label="Exposure"
          className="h-[3px] flex-1 accent-[#d9b26a]"
        />
        <span className="w-6 text-right text-[6.5px] tabular-nums text-white/70">
          {exposure > 0 ? '+' : ''}
          {exposure.toFixed(1)}
        </span>
      </div>

      <div className="flex items-center justify-between px-4 pb-3 pt-2">
        <button
          type="button"
          onClick={() => setNight((v) => !v)}
          aria-pressed={night}
          className={cx(
            'grid size-8 place-items-center rounded-full transition-colors',
            night ? 'bg-accent-2 text-black' : 'bg-white/12 text-white/80',
          )}
          aria-label="Night mode"
        >
          <Moon className="size-3.5" />
        </button>

        <button
          type="button"
          onClick={shoot}
          aria-label="Take photo"
          className="grid size-11 place-items-center rounded-full border-[2.5px] border-white/80 bg-white/15 active:scale-95"
        >
          <span className="size-7 rounded-full bg-white" />
        </button>

        <button type="button" onClick={onOpenPhotos} aria-label="Open photos" className="relative size-8 overflow-hidden rounded-[6px] ring-1 ring-white/25">
          <SceneArt scene={lastShot?.scene ?? scene} zoom={lastShot ? ZOOMS[lastShot.zoom] : 1} />
        </button>
      </div>
    </motion.div>
  )
}

function PhotosApp({
  shots,
  onClose,
  onOpenCamera,
}: {
  shots: Shot[]
  onClose: () => void
  onOpenCamera: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="relative flex h-full w-full flex-col bg-[#0a0810] pt-[30px]"
    >
      <div className="flex items-center justify-between px-2.5 pb-2">
        <button type="button" onClick={onClose} className="flex items-center gap-0.5 text-[8px] text-white/70">
          <ChevronLeft className="size-3" />
          Home
        </button>
        <span className="text-[8px] font-semibold tracking-wide text-white/90">PHOTOS</span>
        <span className="text-[7px] text-white/45">{shots.length} shots</span>
      </div>

      {shots.length === 0 ? (
        <div className="flex flex-1 flex-col gap-2 px-2">
          <p className="text-[6.5px] uppercase tracking-[0.14em] text-white/35">Review roll</p>
          <div className="grid grid-cols-2 gap-1">
            {SAMPLES.map((sample) => (
              <div key={sample.src} className="relative aspect-square overflow-hidden rounded-[6px] ring-1 ring-white/10">
                <img src={sample.src} alt={sample.label} className="size-full object-cover" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-1 pb-0.5 pt-2 text-[6px] font-medium text-white/90">
                  {sample.label}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-auto flex flex-col items-center gap-1.5 pb-2 text-center">
            <p className="text-[8px] leading-relaxed text-white/45">Your roll is empty. Open the Camera and press the shutter.</p>
            <button
              type="button"
              onClick={onOpenCamera}
              className="rounded-full bg-white px-3 py-1 text-[8px] font-semibold text-black"
            >
              Open camera
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-1 px-2">
            {shots.map((shot) => (
              <div key={shot.id} className="relative aspect-square overflow-hidden rounded-[6px] ring-1 ring-white/10">
                <SceneArt scene={shot.scene} zoom={ZOOMS[shot.zoom]} />
                <span className="absolute bottom-0.5 left-0.5 rounded-[2px] bg-black/60 px-1 text-[6px] font-semibold text-white/90">
                  {ZOOMS[shot.zoom]}×
                </span>
              </div>
            ))}
          </div>
          <div className="mt-auto space-y-1 px-3 pb-3 pt-3">
            <p className="text-[7px] uppercase tracking-[0.14em] text-white/35">Latest frame</p>
            <p className="text-[8.5px] font-medium text-white/85">
              {SCENES[shots[0].scene].label} · {QUALITY[shots[0].quality]} · {ZOOMS[shots[0].zoom]}× · EV{' '}
              {shots[0].exposure > 0 ? '+' : ''}
              {shots[0].exposure.toFixed(1)}
              {shots[0].night ? ' · Night' : ''}
            </p>
            <button
              type="button"
              onClick={onOpenCamera}
              className="mt-1 rounded-full bg-white/12 px-3 py-1 text-[8px] font-semibold text-white/85"
            >
              Shoot again
            </button>
          </div>
        </>
      )}
    </motion.div>
  )
}

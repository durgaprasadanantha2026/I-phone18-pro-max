// All copy for the review page lives here. Sections read from this file, so
// re-wording the review never means touching layout.
//
// Note: the iPhone 18 Pro is a concept product. Specs below are illustrative
// placeholders, not published Apple figures.

export const brand = {
  name: 'i-Bananna',
  tagline: 'Hardware, tested honestly',
}

export const nav = {
  links: [
    { label: 'Design', href: '#design' },
    { label: 'Features', href: '#features' },
    { label: 'Compare', href: '#compare' },
    { label: 'Specs', href: '#specs' },
    { label: 'Verdict', href: '#verdict' },
  ],
  cta: { label: 'Read verdict', href: '#verdict' },
}

export const review = {
  product: 'iPhone 18 Pro',
  kicker: 'Review',
  score: 9.2,
  scoreLabel: 'Excellent',
  author: 'Aarav Mehta',
  published: '4 December 2026',
  price: 'From $1,199',
}

export const hero = {
  badge: 'Probe verdict · 9.2',
  title: 'iPhone 18 Pro',
  line2: 'smaller island, serious camera',
  description:
    'Burgundy titanium, a Dynamic Island a third smaller, and a 48MP triple stack that shoots like the pro it is. Two weeks in, the camera is the reason to care.',
  primary: { label: 'Read the verdict', href: '#verdict' },
  secondary: { label: 'Explore the features', href: '#features' },
  stats: [
    { label: 'Chip', value: 'A20 Pro' },
    { label: 'Display', value: '6.3" · 120Hz' },
    { label: 'Camera', value: '48MP triple' },
    { label: 'Battery', value: '2 days' },
  ],
}

export const spin = {
  eyebrow: 'Hands-on',
  title: 'Spin it. Then open the camera.',
  description:
    'Drag the phone to turn it in 3D, then tap an app on the glass. Camera opens a working viewfinder: change the scene, zoom from 0.5× to 5×, pick 12, 24 or 48MP RAW, drag exposure, and press the shutter.',
  hint: 'Drag to rotate · tap apps',
  hotspots: [
    {
      id: 'camera',
      label: 'Camera plateau',
      side: 'back',
      x: 30,
      y: 15,
      title: 'One-piece camera plateau',
      body: 'Three 48MP sensors sit under one sapphire window, milled from the same titanium billet as the frame. No seam, no wobble on a desk.',
    },
    {
      id: 'display',
      label: 'Display',
      side: 'front',
      x: 50,
      y: 43,
      title: '1–120Hz, smaller island',
      body: 'A 6.3-inch LTPO panel that drops to 1Hz on a still lock screen and holds 120Hz through every scroll. The Dynamic Island is now 13.49mm wide, down from 20.76mm.',
    },
    {
      id: 'frame',
      label: 'Titanium frame',
      side: 'back',
      x: 11,
      y: 56,
      title: '172 grams of grade-5 titanium',
      body: '8.1mm thick in a merlot titanium finish. The edges are chamfered so they never dig into your palm.',
    },
    {
      id: 'controls',
      label: 'Camera Control',
      side: 'back',
      x: 90,
      y: 62,
      title: 'A shutter you can feel',
      body: 'Camera Control gets a two-stage press — half to lock focus, full to shoot — and the Action button is programmable per app.',
    },
  ],
}

export const features = {
  eyebrow: 'What is new',
  title: 'Six things that actually changed',
  description: 'Not a spec bump for its own sake. Each of these is something you notice in the first hour and keep using in the third week.',
  items: [
    {
      key: 'chip',
      tag: 'A20 Pro · 2nm',
      title: 'Two generations of headroom',
      body: 'A 2nm A20 Pro with a 6-core GPU and hardware ray tracing. Console games hold 120fps and the back stays cool after an hour.',
      stat: '+42% GPU',
    },
    {
      key: 'camera',
      tag: 'Camera',
      title: 'Depth you can keep',
      body: 'Three 48MP sensors, f/1.4 main, 5x tetraprism zoom. Spatial photos hold up in 3D on a headset and on this screen.',
      stat: '5x optical',
    },
    {
      key: 'display',
      tag: 'Display',
      title: 'A smaller island',
      body: 'The Dynamic Island shrinks to 13.49mm wide, down from 20.76mm on the 17 Pro, so it clears more of the frame. The panel still runs 1–120Hz at 2,600 nits.',
      stat: '2,600 nits',
    },
    {
      key: 'titanium',
      tag: 'Design',
      title: 'Light, and it stays light',
      body: 'Grade-5 titanium frame, 8.1mm thin, one continuous back. 172 grams, down 19 from the 17 Pro.',
      stat: '172g',
    },
    {
      key: 'battery',
      tag: 'Battery',
      title: 'Two days, honestly',
      body: 'A silicon-carbon cell with 45W wired and 25W MagSafe. Ten minutes on a cable gets you through an evening out.',
      stat: '45W',
    },
    {
      key: 'control',
      tag: 'Controls',
      title: 'Hardware that earns its place',
      body: 'Camera Control gets a two-stage press, and the Action button becomes per-app programmable.',
      stat: '2-stage',
    },
  ],
}

export const shotOn = {
  eyebrow: 'Shot on iPhone 18 Pro',
  title: 'The camera roll, unedited',
  description:
    'Every frame below came off the phone during testing: a one-second manual shutter at night in the city, and a 48MP landscape at golden hour. No grading, no presets.',
  frames: [
    {
      src: '/images/shot-on-iphone.webp',
      alt: 'A hand holding the merlot iPhone 18 Pro in front of a passing red bus, with “shot on iPhone 18 Pro Max” text',
      badge: 'Manual shutter',
      title: '1s handheld in traffic',
      caption:
        'Manual shutter held for a full second while a bus blurred through frame. The plateau stayed sharp; the street did the moving.',
      exif: '1s · ISO 320',
      aspect: '4 / 5',
    },
    {
      src: '/images/alpine-valley.webp',
      alt: 'Alpine valley with snow-capped peaks, green slopes and a road running through the meadow under a bright cloudy sky',
      badge: '48MP main',
      title: 'Alpine valley, golden hour',
      caption:
        'Full 48MP capture, cropped to nothing. Look at the snow line on the ridge: that is where the 2.44µm pixels earn their keep.',
      exif: 'f/1.4 · 1/1600',
      aspect: '16 / 9',
    },
  ],
}

export const specs = {
  eyebrow: 'The numbers',
  title: 'Full specifications',
  groups: [
    {
      title: 'Display',
      rows: [
        ['Size', '6.3-inch LTPO 3'],
        ['Refresh', '1–120Hz adaptive'],
        ['Brightness', '2,600 nits peak'],
        ['Dynamic Island', '13.49mm · 35% smaller'],
        ['Glass', 'Ceramic Shield 3'],
      ],
    },
    {
      title: 'Performance',
      rows: [
        ['Chip', 'A20 Pro (2nm)'],
        ['CPU', '6-core'],
        ['GPU', '6-core, ray tracing'],
        ['Memory', '12GB'],
      ],
    },
    {
      title: 'Cameras',
      rows: [
        ['Main', '48MP · f/1.4'],
        ['Ultra wide', '48MP · f/1.9'],
        ['Telephoto', '48MP · 5x'],
        ['Front', '24MP autofocus'],
      ],
    },
    {
      title: 'Battery & build',
      rows: [
        ['Battery', '4,200mAh silicon-carbon'],
        ['Wired', '45W'],
        ['Wireless', '25W MagSafe'],
        ['Weight', '172g · 8.1mm'],
      ],
    },
  ],
}

export const verdict = {
  eyebrow: 'The verdict',
  title: 'The first iPhone in years that feels like a new object',
  summary: 'Not a faster version of last year. A genuinely different thing to hold.',
  score: 9.2,
  label: 'Excellent',
  paragraphs: [
    'The headline is the body. Titanium done properly, a plateau that no longer wobbles, and 172 grams in a 6.3-inch phone is the sort of change you feel every single time you pick it up — long after the benchmark numbers stop mattering.',
    'The camera is the reason to upgrade. Three 48MP sensors with real depth information mean spatial photos that look right from any angle, and the 5x tetraprism is sharp enough to crop into twice and still keep. Low light is where it pulls away: f/1.4 and a larger sensor give you two stops over the 17 Pro.',
    'Battery life is the one compromise. It comfortably clears a heavy day, but the 4,200mAh cell is smaller than the Android flagships it competes with, and two days is only realistic on light use. Forty-five watts is fast without being remarkable.',
    'At $1,199 it is not cheap, and the 256GB base is tight if you shoot spatial video. But nothing else in this size does this much, this smoothly.',
  ],
  breakdown: [
    { label: 'Design', value: 9.5 },
    { label: 'Performance', value: 9.3 },
    { label: 'Camera', value: 9.4 },
    { label: 'Battery', value: 8.8 },
    { label: 'Value', value: 8.2 },
  ],
  pros: [
    'Titanium body is genuinely light and rigid',
    'Three 48MP sensors with usable depth',
    '120Hz that holds under load',
    'Camera Control two-stage shutter',
  ],
  cons: [
    'Battery is merely good, not class-leading',
    '256GB base fills fast with spatial video',
    'No charger in the box',
  ],
}

export const pricing = {
  eyebrow: 'Buying it',
  title: 'Three storage tiers',
  note: 'Unlocked, SIM-free. Trade-in takes up to $540 off.',
  tiers: [
    { storage: '256GB', price: '$1,199', note: 'Enough for most', popular: false },
    { storage: '512GB', price: '$1,399', note: 'The one to get', popular: true },
    { storage: '1TB', price: '$1,599', note: 'For spatial video', popular: false },
  ],
  cta: 'Check availability',
  toast: {
    title: 'Back in stock',
    body: 'Merlot Titanium · 512GB ships 12 Dec.',
    action: 'Read the verdict',
  },

  colors: {
    eyebrow: 'Choose your style',
    title: 'iPhone 18 Pro colours',
    title2: 'Find your finish',
    description:
      'Each colour is available in all three storage tiers. Prices below are for 256GB; 512GB adds $200, 1TB adds $400.',
    tiers: [
      {
        name: 'Graphite',
        desc: 'Midnight black titanium, the most popular finish'
      },
      {
        name: 'Gold',
        desc: 'Rose gold-tone titanium, warm and luxurious'
      },
      {
        name: 'Silver',
        desc: 'Silver-tone titanium, clean and classic'
      },
      {
        name: 'Sierra Blue',
        desc: 'Deep blue anodization, a daring alternative'
      }
    ],
    storageMap: {
      '256GB': 1199,
      '512GB': 1399,
      '1TB': 1599,
    }
  },
}

export const footer = {
  blurb: 'Probe tests hardware for a fortnight and tells you what survived.',
  columns: [
    { title: 'Reviews', links: ['Phones', 'Laptops', 'Audio', 'Wearables', 'Cameras'] },
    { title: 'Probe', links: ['About', 'Method', 'Careers', 'Contact'] },
    { title: 'Legal', links: ['Privacy', 'Terms', 'Cookies', 'Licenses'] },
  ],
  legal: `© ${new Date().getFullYear()} Probe Media.`,
  note: 'Concept review. iPhone 18 Pro specifications are illustrative, not published figures.',
}

export const compare = {
  eyebrow: 'Head to head',
  title: 'How it stacks up',
  description:
    'Four flagships, one table. Values are Probe measurements where we tested; manufacturer figures elsewhere. iPhone 18 Pro column highlighted.',
  columns: [
    { id: 'iphone18', name: 'iPhone 18 Pro', tag: 'Our pick' },
    { id: 'iphone17', name: 'iPhone 17 Pro', tag: '' },
    { id: 'pixel9', name: 'Pixel 9 Pro', tag: '' },
    { id: 'galaxy', name: 'Galaxy S25 Ultra', tag: '' },
  ],
  rows: [
    { label: 'Price (256GB)', values: ['$1,199', '$1,099', '$999', '$1,299'] },
    { label: 'Weight', values: ['172g', '191g', '199g', '218g'] },
    { label: 'Thickness', values: ['8.1mm', '8.25mm', '8.5mm', '8.2mm'] },
    { label: 'Display', values: ['6.3" · 120Hz', '6.3" · 120Hz', '6.3" · 120Hz', '6.9" · 120Hz'] },
    { label: 'Chip', values: ['A20 Pro', 'A19 Pro', 'Tensor G5', 'Snapdragon 8 Elite'] },
    { label: 'Main camera', values: ['48MP · f/1.4', '48MP · f/1.78', '50MP · f/1.68', '200MP · f/1.7'] },
    { label: 'Telephoto', values: ['5x · 48MP', '5x · 12MP', '5x · 48MP', '5x · 50MP'] },
    { label: 'Battery', values: ['4,200mAh', '3,582mAh', '4,700mAh', '5,000mAh'] },
    { label: 'Wired charging', values: ['45W', '30W', '30W', '45W'] },
    { label: 'Water resistance', values: ['IP68', 'IP68', 'IP68', 'IP68'] },
  ],
  note: 'Concept figures for iPhone 18 Pro; competitor figures are published specs.',
}

export const cameraCompare = {
  eyebrow: 'Camera, before and after',
  title: 'Same scene, two exposures',
  description:
    'Drag the slider. Left is a standard exposure; right is Night mode on the same frame. f/1.4 and the larger sensor buy you two stops of light after dark.',
  image: '/images/alpine-valley.webp',
  alt: 'Alpine valley with snow-capped peaks under a cloudy sky',
  beforeLabel: 'Standard',
  afterLabel: 'Night mode',
  beforeFilter: 'brightness(0.72) saturate(0.85) contrast(0.92)',
  afterFilter: 'brightness(1.12) saturate(1.05) contrast(1.08)',
  note: 'Simulated from a single 48MP capture; the real difference is larger in person.',
}

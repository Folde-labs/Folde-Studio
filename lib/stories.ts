import type { ProjectMedia } from '@/lib/projects'

export type StoryTheme = {
  /** The client's display face. */
  font: 'fraunces' | 'onest' | 'geist' | 'inter'
}

export type StoryBlock =
  /** A chapter of the written case study, from lib/projects. */
  | { kind: 'essay'; chapter: 'challenge' | 'approach' | 'execution' }
  /** One or more images side by side. `cols` is a CSS grid track list. */
  | { kind: 'row'; cols?: string; ratio: string; items: ProjectMedia[]; caption?: string }
  /** A line-up that slides sideways on its own. */
  | { kind: 'strip'; ratio: string; label: string; items: ProjectMedia[]; caption?: string }
  /** A few big words on colour. Wrap a phrase in *asterisks* to accent it. */
  | { kind: 'statement'; bg: string; fg: string; accent: string; text: string; body?: string }
  /** Website recording in a browser window on the brand colour. */
  | { kind: 'site'; bg: string; url: string; video: ProjectMedia }
  /** A tall film standing in a wide panel of its own backdrop. */
  | { kind: 'film'; title: string; accent: string; body: string; video: ProjectMedia }
  | { kind: 'reels'; title: string; intro: string; items: ProjectMedia[] }
  | { kind: 'scene'; name: 'ovrae-marks' | 'aya-marks' | 'aya-flavours' | 'aya-phones' | 'canann-marks' | 'canann-devices' | 'canann-banners' | 'itona-system' | 'itona-patterns'; caption?: string }

export type Story = {
  theme: StoryTheme
  /** Wide opening image. Also the cover that links here from the previous project. */
  hero: ProjectMedia
  /** The opening image already shows the client's name. */
  heroHasName?: boolean
  /** What to keep in view when the opening image is cropped, as a CSS object-position. */
  heroFocus?: string
  headline: string
  blocks: StoryBlock[]
}

const img = (src: string, width: number, height: number, alt: string): ProjectMedia => ({ src: `/projects/${src}.jpg`, width, height, alt })
const film = (src: string, width: number, height: number, alt: string, caption?: string): ProjectMedia => ({
  src: `/projects/${src}.mp4`, poster: `/projects/${src}-poster.jpg`, width, height, alt, caption, flow: true,
})

export const stories: Record<string, Story> = {
  ovrae: {
    theme: { font: 'fraunces' },
    hero: img('ovrae/shoot-floor', 2912, 1638, 'A woman in an olive O-print blazer lying on a deep red studio floor, heels raised'),
    heroFocus: '33% 50%',
    headline: 'Care, out loud',
    blocks: [
      { kind: 'row', ratio: '4 / 5', items: [
        film('ovrae/heart-lockups', 1728, 2160, 'Ovrae logo in motion: the wordmark in its heart, moving through the brand colours'),
        img('ovrae/range-podiums', 1960, 2456, 'The full Ovrae pad range on podiums with figs and pomegranates'),
      ] },
      { kind: 'scene', name: 'ovrae-marks' },
      { kind: 'row', ratio: '4 / 5', items: [
        film('ovrae/o-print', 1728, 2160, 'The Ovrae O print drifting through the brand colours'),
        img('ovrae/brand-board', 2160, 2700, 'Ovrae brand board with the wordmark, campaign, O mark, palette and typefaces'),
      ] },
      { kind: 'essay', chapter: 'challenge' },
      { kind: 'statement', bg: '#f2a9cf', fg: '#5a1428', accent: '#5a1428', text: 'One line draws a face, a heart *and a drop.*', body: 'Everything grows from a single illustration. The wordmark always sits in the open heart at its centre.' },
      { kind: 'essay', chapter: 'approach' },
      { kind: 'row', ratio: '16 / 9', items: [img('ovrae/range', 2912, 1638, 'Five Ovrae pad boxes in a row: liners, regular, super, overnight and extra long')] },
      { kind: 'row', cols: '1fr 1fr', ratio: '4 / 5', items: [
        img('ovrae/box-in-hand', 1960, 2456, 'A hand holding out the burgundy and orange Ovrae overnight box'),
        film('ovrae/overnight-turn', 1728, 2160, 'The Ovrae overnight box turning to show each side'),
      ] },
      { kind: 'essay', chapter: 'execution' },
      { kind: 'statement', bg: '#5a1428', fg: '#ece3d0', accent: '#ff7700', text: 'Soft is the *new loud.*' },
      { kind: 'row', ratio: '4 / 5', items: [
        img('ovrae/shoot-quartet', 1960, 2456, 'Four women in O-print blazers against a burgundy backdrop'),
        img('ovrae/shoot-orange-open', 1960, 2456, 'A woman holding open an orange O-print blazer against burgundy'),
      ] },
      { kind: 'row', ratio: '4 / 5', items: [
        img('ovrae/shoot-trio-olive', 1960, 2456, 'Three women in O-print blazers posing together against olive'),
        img('ovrae/shoot-seated', 1960, 2456, 'A woman in an orange O-print blazer seated on a burgundy block'),
      ] },
      { kind: 'row', ratio: '4 / 5', items: [
        img('ovrae/shoot-cream', 1960, 2456, 'A woman in a cream O-print blazer, one foot on a burgundy block'),
        img('ovrae/shoot-duo', 1960, 2456, 'Two women posing back to back in burgundy and orange blazers'),
        img('ovrae/shoot-cape', 1960, 2456, 'A woman striding forward in a burgundy O-print cape'),
      ] },
      { kind: 'reels', title: 'Soft, in motion.', intro: 'Four reels, one rhythm. Slow camera moves, soft dissolves, and every film ends in the heart.', items: [
        film('ovrae/reel-campaign', 1080, 1920, 'Ovrae campaign reel', 'The campaign'),
        film('ovrae/reel-flow', 1080, 1920, 'Find your flow reel showing the pad range', 'Find your flow'),
        film('ovrae/reel-hold', 1080, 1920, 'The Hold patch reel', 'The Hold'),
        film('ovrae/reel-ooh', 1080, 1920, 'Ovrae out-of-home reel', 'Out of home'),
      ] },
      { kind: 'row', ratio: '2 / 3', items: [
        img('ovrae/campaign-throne', 1792, 2686, 'A woman in an orange O-print blazer sitting on a giant Ovrae overnight box'),
        img('ovrae/the-hold', 1792, 2686, 'Two hands cradling The Hold, an orange crescent-shaped patch'),
      ] },
      { kind: 'strip', ratio: '4 / 5', label: 'Posters, stickers and still life', items: [
        img('ovrae/shoot-pink', 2160, 2700, 'Two women in burgundy sets on and beside a burgundy bench against pink'),
        img('ovrae/day-two', 2160, 2700, 'Campaign poster reading Day two. Still running.'),
        img('ovrae/stickers', 2160, 2700, 'Ovrae stickers around a plate of puff-puff and a cup of tea'),
        img('ovrae/shoe-balance', 2160, 2700, 'An Ovrae overnight box balanced on the sole of a raised heel'),
        img('ovrae/still-life', 1904, 2540, 'Ovrae boxes stacked with books, folded cloth and a burgundy heel'),
        img('ovrae/shoot-trio-boxes', 1960, 2456, 'Three women in O-print blazers holding Ovrae boxes against olive'),
      ] },
      { kind: 'row', ratio: '4 / 5', items: [
        img('ovrae/station', 2160, 2700, 'Ovrae lightbox concept on a station platform'),
        img('ovrae/poster-soft', 2160, 2700, 'Campaign poster reading Soft is the new loud'),
      ] },
      { kind: 'row', ratio: '4 / 5', caption: 'Campaign and out-of-home images are concept visuals made with AI-generated models, ahead of the launch shoot.', items: [
        img('ovrae/billboard', 1960, 2456, 'Ovrae billboard concept over a palm-lined road, reading Find your flow on olive green'),
        img('ovrae/hoarding', 2160, 2700, 'Ovrae hoarding concept under a flyover'),
        img('ovrae/find-your-flow', 2160, 2700, 'Find your flow street display concept with three Ovrae posters'),
        img('ovrae/shop-window', 2160, 2700, 'Ovrae shop window concept at dusk'),
      ] },
    ],
  },

  tirra: {
    theme: { font: 'inter' },
    hero: img('tirra/hero', 2400, 2068, 'Two friends in neon jackets looking at a phone against a deep blue sky'),
    headline: 'From viral infamy to earned trust',
    blocks: [
      { kind: 'row', ratio: '4 / 5', items: [
        img('tirra/in-hand', 1786, 1800, 'A hand holding a phone with the Tirra home screen on lime green'),
        { ...img('tirra/home-screen', 1500, 2538, 'The Tirra home screen with balance, assets and recent transactions'), backdrop: '#9aea6f' },
      ] },
      { kind: 'essay', chapter: 'challenge' },
      { kind: 'statement', bg: '#9bec6f', fg: '#04161a', accent: '#04161a', text: 'Clarity over features.', body: 'People who have been burned need proof, not promises. So the live exchange rate comes first, every step confirms itself, and sending money takes 30% fewer steps.' },
      { kind: 'row', ratio: '2 / 1', items: [img('tirra/chat', 3184, 1600, 'Tirra website section reading Send $50 to your sister in Lagos, with a phone showing the money has landed')] },
      { kind: 'row', ratio: '4 / 5', caption: 'No internet? Still works. One account across the app, WhatsApp and USSD.', items: [
        img('tirra/card-whatsapp', 1440, 1800, 'A woman in lime glasses smiling at her phone on a green background, with a WhatsApp card'),
        img('tirra/card-ussd', 1440, 1800, 'USSD card with a phone keypad dialling Tirra'),
        img('tirra/card-app', 1440, 1800, 'Mobile app card showing a total balance of $6,905.00'),
      ] },
      { kind: 'row', ratio: '3483 / 2253', items: [img('tirra/product-board', 2200, 1423, 'Tirra screens for entering an amount, converting naira to dollars and confirming a transfer')] },
      { kind: 'essay', chapter: 'approach' },
      { kind: 'row', ratio: '16 / 9', items: [film('tirra/how-it-works', 2560, 1440, 'How Tirra works in four steps: create an account, verify your identity, fund your wallet, then send, spend or cash out')] },
      { kind: 'row', ratio: '1600 / 904', items: [{ src: '/tirra-app-dark-1.jpg', width: 1600, height: 904, alt: 'Two phones showing Tirra onboarding on black perforated steel' }] },
      { kind: 'strip', ratio: '4 / 5', label: 'What the Tirra card does', items: [
        img('tirra/card-topup', 1440, 1800, 'Top up with stablecoins: a card for adding $200 from a USDC wallet'),
        img('tirra/card-virtual', 1440, 1800, 'Instant virtual card creation: hands holding a phone with a card created message'),
        img('tirra/card-freeze', 1440, 1800, 'Freeze and unfreeze instantly: the Tirra virtual debit card'),
        img('tirra/card-spend', 1440, 1800, 'Real-time spending notifications: a chart of the month with Shoprite, Bolt and Netflix'),
      ] },
      { kind: 'row', ratio: '2 / 1', items: [img('tirra/tap', 3200, 1600, 'Turn your phone into a contactless card: a phone tapped on a payment terminal, payment approved')] },
      { kind: 'row', ratio: '2 / 1', items: [img('tirra/market-stall', 3200, 1600, 'From the market stall to the checkout page: payment cards over a fruit and tomato stall')] },
      { kind: 'essay', chapter: 'execution' },
      { kind: 'site', bg: '#9bec6f', url: 'tirra-six.vercel.app', video: film('tirra/website-flow', 2160, 1350, 'Tirra website, scrolled from top to bottom') },
      { kind: 'row', ratio: '3200 / 1740', items: [img('tirra/ramps', 3200, 1740, 'Convert stablecoins to fiat instantly: two friends with a phone beside a live converter')] },
      { kind: 'row', ratio: '2 / 1', items: [film('tirra/first-transfer', 2560, 1280, 'A woman in a green jumper reading a Tirra chat, beside a phone playing the sign-up flow')] },
      { kind: 'row', ratio: '2 / 1', items: [img('tirra/lagos', 3200, 1600, 'Building the payment infrastructure West Africa deserves, over the Lagos waterfront')] },
      { kind: 'row', ratio: '1900 / 1134', items: [img('tirra/one-platform', 1900, 1134, 'Tirra launch graphic reading One platform for all payments. No limits.')] },
    ],
  },

  canann: {
    theme: { font: 'onest' },
    hero: { src: '/canann-hero.jpg', width: 2000, height: 1333, alt: 'A student in a checked uniform concentrating on her work' },
    headline: 'Running the tech behind small actions, big impact',
    blocks: [
      { kind: 'scene', name: 'canann-marks' },
      { kind: 'essay', chapter: 'challenge' },
      { kind: 'site', bg: '#39a46b', url: 'canannimpact.org', video: film('canann/website-flow', 2160, 1350, 'Canann website, scrolled from top to bottom') },
      { kind: 'scene', name: 'canann-devices' },
      { kind: 'essay', chapter: 'approach' },
      { kind: 'statement', bg: '#f2b705', fg: '#0c201a', accent: '#14532f', text: 'Then the work *left the screen.*', body: 'A partner’s job does not end at launch. When Canann took Tech a Child into classrooms with YALI Network Abuja, a network of young leaders, the students needed something to gather around. So we designed the banners, the posters and the kit.' },
      { kind: 'strip', ratio: '3 / 2', label: 'Canann in schools', items: [
        img('canann/class-laptop', 2400, 1600, 'A volunteer showing students around a laptop'),
        img('canann/journals', 2400, 1600, 'A stack of blue offline tech journals'),
        img('canann/lesson', 2400, 1600, 'A volunteer and students leaning over a lesson together'),
        img('canann/device', 2400, 1600, 'A student handling a computer part with a volunteer'),
        img('canann/hall', 2400, 1600, 'A hall full of students during a Canann visit'),
      ] },
      { kind: 'scene', name: 'canann-banners' },
      { kind: 'row', ratio: '16 / 9', caption: 'In use: the Tech a Child banner at a lesson with YALI Network Abuja.', items: [img('canann/yali-classroom', 1920, 1080, 'Volunteers helping students at laptops beside a Tech a Child banner')] },
      { kind: 'row', ratio: '4 / 5', items: [
        img('canann/yali-poster', 1200, 1500, 'Tech in School poster in partnership with YALI Network Abuja'),
        img('canann/yali-handover', 1200, 1500, 'Tech a Child laptop handover day post'),
        img('canann/yali-december', 1200, 1500, 'Canann Hello December post'),
      ] },
      { kind: 'essay', chapter: 'execution' },
      { kind: 'row', ratio: '3 / 2', items: [img('canann/merch-notebook', 1800, 1200, 'My Tech Journal notebook on a wooden table beside a coffee')] },
      { kind: 'row', ratio: '1 / 1', caption: 'Kit shown as mock-ups.', items: [
        img('canann/merch-polo-green', 1800, 1810, 'Dark green Canann polo shirt on a hanger'),
        img('canann/merch-cap', 1800, 1800, 'Dark green Canann cap'),
      ] },
      { kind: 'row', ratio: '1 / 1', caption: 'Campaign for Canann’s International Men’s Day webinar.', items: [
        img('canann/webinar-friend', 1400, 1400, 'Webinar poster reading A chatbot can reply. A friend can listen.'),
        img('canann/webinar-three-days', 1400, 1400, 'Webinar countdown poster reading 3 days to go'),
        img('canann/webinar-today', 1400, 1400, 'Webinar poster reading Together, we listen'),
      ] },
      { kind: 'row', ratio: '1600 / 916', items: [{ src: '/canann-advocacy.jpg', width: 1600, height: 916, alt: 'Students holding up Canann placards' }] },
    ],
  },

  itona: {
    theme: { font: 'geist' },
    hero: img('itona/guidelines-poster', 2880, 1620, 'Itona logo on a flowing green gradient'),
    heroHasName: true,
    headline: 'Answers you can check',
    blocks: [
      { kind: 'scene', name: 'itona-system' },
      { kind: 'row', ratio: '1 / 1', items: [
        img('itona/logo-canvas', 1800, 1800, 'Itona logo in forest on canvas'),
        img('itona/logo-forest', 1800, 1800, 'Itona logo in white on forest green'),
        img('itona/logo-signal', 1800, 1800, 'Itona logo in forest on signal green'),
        img('itona/logo-aura', 1800, 1800, 'Itona logo in white on the flowing green aura'),
      ] },
      { kind: 'row', ratio: '16 / 9', items: [film('itona/guidelines', 2880, 1620, 'Itona brand guidelines in motion')] },
      { kind: 'essay', chapter: 'challenge' },
      { kind: 'statement', bg: '#34d27b', fg: '#0b2a20', accent: '#f3f3ee', text: 'One cut: the moment an answer *gets checked.*', body: 'Itona means direction in Yoruba. The whole brand rises on one diagonal, from the question at the bottom left to its source at the top right.' },
      { kind: 'row', ratio: '16 / 10', items: [img('itona/mark-process', 3200, 2000, 'Rejected directions for the Itona mark beside the final mark with its single cut')] },
      { kind: 'row', ratio: '1 / 1', items: [
        img('itona/mark-light', 1800, 1800, 'The Itona mark on mist'),
        img('itona/mark-dark', 1800, 1800, 'The Itona mark in signal green on forest'),
        img('itona/mark-sizes', 1800, 1800, 'The Itona mark at five sizes, down to 16 pixels'),
      ] },
      { kind: 'essay', chapter: 'approach' },
      { kind: 'strip', ratio: '1 / 1', label: 'Itona diagrams', items: [
        img('itona/diagram-path', 1800, 1800, 'Diagram: a path from a question to its source'),
        img('itona/diagram-fork', 1800, 1800, 'Diagram: one question reaching a different source for each founder'),
        img('itona/diagram-missing', 1800, 1800, 'Diagram: a path stopping short of a missing source'),
        img('itona/diagram-chain', 1800, 1800, 'Diagram: an answer traced through a summary to the original'),
        img('itona/diagram-coverage', 1800, 1800, 'Diagram: a grid of what is covered and what is not'),
        img('itona/diagram-coverage-added', 1800, 1800, 'Diagram: the same grid with new sources added'),
        img('itona/diagram-scorecard', 1800, 1800, 'Diagram: fifteen questions waiting to be checked'),
      ] },
      { kind: 'row', ratio: '3 / 2', items: [
        img('itona/aura-dark', 2700, 1800, 'The Itona aura: a band of green light on forest'),
        img('itona/aura-light', 2700, 1800, 'The Itona aura in its light version'),
      ] },
      { kind: 'row', ratio: '1 / 1', items: [
        img('itona/blocks-dark', 1800, 1800, 'Three green columns rising to the right on forest'),
        img('itona/stroke-light', 1800, 1800, 'A field of diagonal strokes on canvas'),
        img('itona/blocks-light', 1800, 1800, 'Three green columns rising to the right on canvas'),
      ] },
      { kind: 'row', ratio: '16 / 10', items: [img('itona/showcase', 3200, 2000, 'Itona brand board with the logo, palette, type, mark, app screen, pattern and moss texture')] },
      { kind: 'row', cols: '1fr 1fr', ratio: '4 / 5', items: [
        img('itona/photo-moss', 1600, 2400, 'Bright green moss over rock'),
        img('itona/photo-jar', 1600, 2016, 'An open cream jar in sunlight'),
      ] },
      { kind: 'row', cols: '1fr 1fr', ratio: '3 / 2', caption: 'Brand photography direction. Photos by Nicholas Bullett, Birgith Roosipuu, Tom Rumble and Tosin Ayano.', items: [
        img('itona/photo-stamp', 1600, 1067, 'Hands pressing an ink stamp onto paper'),
        img('itona/photo-market', 1600, 900, 'A busy Lagos market under umbrellas'),
      ] },
      { kind: 'essay', chapter: 'execution' },
      { kind: 'row', ratio: '16 / 10', items: [img('itona/product-flow', 3200, 2000, 'Five Itona phone screens: ask, the answer, check in, what happened and the track record')] },
      { kind: 'row', ratio: '4 / 5', caption: 'Design in progress. The decisions shown are samples.', items: [
        img('itona/answer-card', 2160, 2700, 'Itona answer card listing the evidence it stands on, with a thin evidence warning'),
        img('itona/check-in', 2160, 2700, 'Itona check-in card asking what actually happened'),
      ] },
      { kind: 'row', ratio: '1 / 1', items: [
        img('itona/icons', 1800, 1800, 'Eight square-cut Itona icons on mint'),
        img('itona/answer', 1800, 1800, 'Itona answer card with its sources marked verified and summary'),
      ] },
      { kind: 'strip', ratio: '4 / 5', label: 'Itona post frames', items: [
        img('itona/post-3', 2160, 2700, 'Itona post reading Designing I don’t know'),
        img('itona/post-2', 2160, 2700, 'Itona post reading Same question, different founder, different answer'),
        img('itona/post-4', 2160, 2700, 'Itona post reading Who checks the checker?'),
        img('itona/post-6', 2160, 2700, 'Itona post reading I asked founders for their hardest questions'),
      ] },
      { kind: 'row', ratio: '3060 / 2765', items: [img('itona/board', 3060, 2765, 'Itona brand board: logo, palette, type, post, pattern, icons and photography')] },
      { kind: 'scene', name: 'itona-patterns' },
    ],
  },

  'aya-vibe': {
    theme: { font: 'fraunces' },
    hero: img('aya-vibe/sky-hero', 2880, 1694, 'A woman in a cream shirt holding a cold bottle of Aya Vibes up to a bright blue sky'),
    heroFocus: '76% 30%',
    headline: 'Sip slow. Vibe loud',
    blocks: [
      { kind: 'scene', name: 'aya-marks', caption: 'The logo is the client’s own. The colours, pattern, website and everything else around it are ours.' },
      { kind: 'essay', chapter: 'challenge' },
      { kind: 'scene', name: 'aya-flavours' },
      { kind: 'statement', bg: '#3a2414', fg: '#fff4e2', accent: '#f2b630', text: 'The tigernut *is the brand.*', body: 'Its uneven outline frames the photos. Its grooves and freckles make the pattern. Gold does most of the talking, and each flavour colour appears only with its flavour.' },
      { kind: 'essay', chapter: 'approach' },
      { kind: 'row', ratio: '4 / 5', items: [
        img('aya-vibe/colour', 1600, 2000, 'Aya Vibes palette: Aya Gold, Nut Brown, Milk and three flavour colours'),
        img('aya-vibe/pattern', 1600, 2000, 'Aya Vibes tigernut shape used as a pattern and a photo frame'),
      ] },
      { kind: 'film', title: 'Watch it *pour.*', accent: '#b98000', body: 'Five real ingredients, one creamy base. The film opens the website and does the explaining.', video: film('aya-vibe/film', 720, 1280, 'Aya Vibes product film: ingredients, the pour and the bottle') },
      { kind: 'row', ratio: '1 / 1', items: [
        film('aya-vibe/loop-stickers', 2160, 2160, 'Aya Vibes stickers landing on a bowl of tigernuts'),
        img('aya-vibe/bag', 2100, 1919, 'Aya Vibes gold delivery bag with the tigernut pattern'),
      ] },
      { kind: 'row', cols: '4fr 3fr', ratio: '', items: [
        img('aya-vibe/people-shades', 2400, 1800, 'A woman in big bold sunglasses and a white shirt, laughing as she drinks a bottle of Aya Vibes'),
        film('aya-vibe/loop-seal', 2160, 2160, 'Aya Vibes seal turning on gold'),
      ] },
      { kind: 'essay', chapter: 'execution' },
      { kind: 'site', bg: '#f2b630', url: 'ayavibes.vercel.app', video: film('aya-vibe/website-flow', 2160, 1350, 'Aya Vibes website, scrolled from top to bottom') },
      { kind: 'scene', name: 'aya-phones' },
      { kind: 'row', cols: '1780fr 1206fr 1780fr', ratio: '', caption: 'Photos of people on this page are concept visuals, ahead of the brand’s own shoot.', items: [
        img('aya-vibe/happy-girl', 1780, 1780, 'A girl with braided hair laughing'),
        img('aya-vibe/happy-yellow', 1458, 2152, 'A woman with curly hair and pearl earrings laughing against a yellow wall'),
        img('aya-vibe/happy-boy', 1780, 1780, 'A boy laughing under a tree'),
      ] },
    ],
  },
}

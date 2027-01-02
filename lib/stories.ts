import type { ProjectMedia } from '@/lib/projects'

export type StoryTheme = {
  /** The client's display face. */
  font: 'fraunces' | 'onest' | 'geist' | 'inter'
}

export type StoryBlock =
  /** A chapter of the written case study, from lib/projects. */
  | { kind: 'essay'; chapter: 'challenge' | 'approach' | 'execution' }
  /** An extra chapter, written here. */
  | { kind: 'essay'; chapter?: undefined; title: string; text: string }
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
  /** Two matching boards: the old brand beside the new one. */
  | { kind: 'compare'; before: ProjectMedia[]; after: ProjectMedia[]; caption?: string }
  | { kind: 'reels'; title: string; intro: string; bg?: string; fg?: string; items: ProjectMedia[] }
  | { kind: 'scene'; name: 'ovrae-marks' | 'aya-marks' | 'aya-flavours' | 'aya-phones' | 'canann-marks' | 'canann-devices' | 'canann-banners' | 'itona-system'; caption?: string }

export type Story = {
  theme: StoryTheme
  /** Wide opening image. Also the cover that links here from the previous project. */
  hero: ProjectMedia
  /** The opening image already shows the client's name. */
  heroHasName?: boolean
  /** What to keep in view when the opening image is cropped, as a CSS object-position. */
  heroFocus?: string
  /** Makes the hero shorter on phones, so a wide logo in it isn't cut off. */
  heroShortOnPhones?: boolean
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
    hero: img('ovrae/shoot-floor-v3', 2688, 1512, 'A woman in an olive O-print blazer lying on a deep red studio floor, heels raised'),
    heroFocus: '33% 50%',
    headline: 'Care, out loud',
    blocks: [
      { kind: 'row', ratio: '4 / 5', items: [
        film('ovrae/heart-lockups', 1728, 2160, 'Ovrae logo in motion: the wordmark in its heart, moving through the brand colours'),
        img('ovrae/range-podiums-v2', 1080, 1350, 'The full Ovrae pad range on podiums with figs and pomegranates'),
        film('ovrae/o-print', 1728, 2160, 'The Ovrae O print drifting through the brand colours'),
      ] },
      { kind: 'scene', name: 'ovrae-marks' },
      { kind: 'essay', chapter: 'challenge' },
      { kind: 'compare', caption: 'Before: soft, sage and quiet. After: care, out loud.', before: [
        img('ovrae/before-boxes', 1500, 1000, 'Before: muted sage and dusty pink boxes among dried grass'),
        img('ovrae/before-logo', 1400, 1400, 'Before: the wordmark in green on beige'),
        img('ovrae/before-poster', 1400, 1400, 'Before: a beige post reading Sleep through the night'),
        img('ovrae/before-mood', 1280, 853, 'Before: a moodboard of sage, terracotta and sand interiors'),
      ], after: [
        img('ovrae/after-boxes', 1800, 1200, 'After: pink, burgundy, blue and cream boxes on podiums with figs and pomegranates'),
        img('ovrae/after-logo', 1400, 1400, 'After: the wordmark in its heart, green and pink'),
        img('ovrae/after-poster', 1080, 1080, 'After: a woman holding open an orange O-print blazer'),
        img('ovrae/after-street', 1080, 720, 'After: a burgundy street hoarding reading Soft is the new loud'),
      ] },
      { kind: 'statement', bg: '#f2a9cf', fg: '#5a1428', accent: '#5a1428', text: 'One line draws a face, a heart *and a drop.*', body: 'Everything grows from a single illustration. The wordmark always sits in the open heart at its centre.' },
      { kind: 'essay', chapter: 'approach' },
      { kind: 'row', ratio: '16 / 9', items: [
        img('ovrae/range-v2', 2880, 1620, 'Five Ovrae pad boxes in a row: liners, regular, super, overnight and extra long'),
      ] },
      { kind: 'row', ratio: '4 / 5', items: [
        img('ovrae/box-in-hand-v2', 980, 1228, 'A hand holding out the burgundy and orange Ovrae overnight box'),
        film('ovrae/overnight-turn-v2', 1080, 1350, 'The Ovrae overnight box turning to show each side'),
        img('ovrae/shoe-balance-v2', 1080, 1350, 'An Ovrae overnight box balanced on the sole of a raised heel'),
      ] },
      { kind: 'essay', chapter: 'execution' },
      { kind: 'statement', bg: '#5a1428', fg: '#ece3d0', accent: '#ff7700', text: 'Soft is the *new loud.*' },
      { kind: 'row', ratio: '4 / 5', items: [
        img('ovrae/shoot-quartet-v2', 1080, 1350, 'Four women in O-print blazers against a burgundy backdrop'),
        img('ovrae/shoot-orange-open-v2', 1080, 1350, 'A woman holding open an orange O-print blazer against burgundy'),
        img('ovrae/shoot-trio-olive-v2', 1080, 1350, 'Three women in O-print blazers posing together against olive'),
      ] },
      { kind: 'row', ratio: '4 / 5', items: [
        img('ovrae/shoot-seated-v2', 980, 1228, 'A woman in an orange O-print blazer seated on a burgundy block'),
        img('ovrae/shoot-cream-v2', 1080, 1350, 'A woman in a cream O-print blazer, one foot on a burgundy block'),
        img('ovrae/shoot-duo-v2', 980, 1228, 'Two women posing back to back in burgundy and orange blazers'),
      ] },
      { kind: 'reels', title: 'Soft, in motion.', intro: 'Four reels, one rhythm. Slow camera moves, soft dissolves, and every film ends in the heart.', items: [
        film('ovrae/reel-campaign', 1080, 1920, 'Ovrae campaign reel', 'The campaign'),
        film('ovrae/reel-flow', 1080, 1920, 'Find your flow reel showing the pad range', 'Find your flow'),
        film('ovrae/reel-hold', 1080, 1920, 'The Hold patch reel', 'The Hold'),
        film('ovrae/reel-ooh', 1080, 1920, 'Ovrae out-of-home reel', 'Out of home'),
      ] },
      { kind: 'row', ratio: '2 / 3', items: [
        img('ovrae/campaign-throne-v2', 896, 1343, 'A woman in an orange O-print blazer sitting on a giant Ovrae overnight box'),
        img('ovrae/the-hold-v2', 896, 1343, 'Two hands cradling The Hold, an orange crescent-shaped patch'),
        img('ovrae/patch-in-hand', 980, 1228, 'A hand holding up The Hold, an orange crescent-shaped patch'),
      ] },
      { kind: 'strip', ratio: '4 / 5', label: 'Posters, stickers and still life', items: [
        img('ovrae/shoot-pink-v2', 1080, 1350, 'Two women in burgundy sets on and beside a burgundy bench against pink'),
        img('ovrae/day-two-v2', 1080, 1350, 'Campaign poster reading Day two. Still running.'),
        img('ovrae/stickers-v2', 1080, 1350, 'Ovrae stickers around a plate of puff-puff and a cup of tea'),
        img('ovrae/shoot-cape-v2', 1080, 1350, 'A woman striding forward in a burgundy O-print cape'),
        img('ovrae/still-life-v2', 952, 1270, 'Ovrae boxes stacked with books, folded cloth and a burgundy heel'),
        img('ovrae/shoot-trio-boxes-v2', 1080, 1350, 'Three women in O-print blazers holding Ovrae boxes against olive'),
        img('ovrae/brand-board', 2160, 2700, 'Ovrae brand board with the wordmark, campaign, O mark, palette and typefaces'),
      ] },
      { kind: 'row', ratio: '4 / 5', items: [
        img('ovrae/billboard-v2', 980, 1228, 'Ovrae billboard concept over a palm-lined road, reading Find your flow on olive green'),
        img('ovrae/station-v2', 1080, 1350, 'Ovrae lightbox concept on a station platform'),
        img('ovrae/shop-window-v2', 1080, 1350, 'Ovrae shop window concept at dusk'),
      ] },
      { kind: 'row', ratio: '4 / 5', items: [
        img('ovrae/hoarding-v2', 1080, 1350, 'Ovrae hoarding concept under a flyover'),
        img('ovrae/poster-soft-v2', 1080, 1350, 'Campaign poster reading Soft is the new loud'),
        img('ovrae/find-your-flow-v2', 1080, 1350, 'Find your flow street display concept with three Ovrae posters'),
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
      { kind: 'compare', caption: 'Before: Azawire. After: Tirra.', before: [
        img('tirra/before-billboard', 1800, 1125, 'Before: a blue and green Azawire billboard reading Seamless banking'),
        img('tirra/before-logo', 1000, 1000, 'Before: the Azawire logo in white on blue'),
        img('tirra/before-post', 1060, 1060, 'Before: an Azawire post reading Seamless payments, boundless possibilities'),
        img('tirra/before-app', 1800, 1200, 'Before: three Azawire app opening screens in blue and green'),
      ], after: [
        img('tirra/after-website', 1800, 1125, 'After: the Tirra website, three friends with a phone against a blue sky'),
        img('tirra/after-logo', 1400, 1400, 'After: the Tirra logo on a phone against lime green'),
        img('tirra/after-post', 1400, 1400, 'After: a lime Tirra campaign reading Global payments with stablecoins'),
        img('tirra/after-app', 1800, 1200, 'After: Tirra screens for sending, converting and confirming a transfer'),
      ] },
      { kind: 'statement', bg: '#9bec6f', fg: '#04161a', accent: '#04161a', text: 'Clarity over features.', body: 'People who have been burned need proof, not promises. So the live exchange rate comes first, every step confirms itself, and sending money takes 30% fewer steps.' },
      { kind: 'row', ratio: '2 / 1', items: [img('tirra/chat', 3184, 1600, 'Tirra website section reading Send $50 to your sister in Lagos, with a phone showing the money has landed')] },
      { kind: 'row', ratio: '4 / 5', caption: 'No internet? Still works. One account across the app, WhatsApp and USSD.', items: [
        img('tirra/card-whatsapp', 1440, 1800, 'A woman in lime glasses smiling at her phone on a green background, with a WhatsApp card'),
        img('tirra/card-ussd', 1440, 1800, 'USSD card with a phone keypad dialling Tirra'),
        img('tirra/card-app', 1440, 1800, 'Mobile app card showing a total balance of $6,905.00'),
      ] },
      { kind: 'row', ratio: '3483 / 2253', items: [img('tirra/product-board', 2200, 1423, 'Tirra screens for entering an amount, converting naira to dollars and confirming a transfer')] },
      { kind: 'essay', chapter: 'approach' },
      { kind: 'reels', title: 'Tirra, in motion.', intro: 'The logo, the brand system and the product, moving as one.', bg: '#04262f', fg: '#f3f8ec', items: [
        film('tirra/reel-logo', 1080, 1920, 'The Tirra logo drawn point by point, then standing over mountains', 'The logo'),
        film('tirra/reel-system', 1080, 1920, 'The Tirra brand system: currency pattern, app screens, poster and logo', 'The brand system'),
        film('tirra/reel-send', 1080, 1920, 'Sending money on Tirra, from choosing a person to the receipt', 'Sending money'),
        film('tirra/reel-card', 1080, 1920, 'The Tirra card, from delivery to tapping to pay', 'The card'),
      ] },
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
    hero: img('itona/cover-v2', 2880, 1620, 'Itona logo with its new rounded frame, on dark glass over a flowing green gradient'),
    heroHasName: true,
    heroShortOnPhones: true,
    headline: 'Ask for directions',
    blocks: [
      { kind: 'row', ratio: '8 / 5', items: [img('itona/brand-board', 3200, 2000, 'Itona brand board: rounded logo, palette, type, a phone screen, the green path through a field, and real product bottles')] },
      { kind: 'essay', chapter: 'challenge' },
      { kind: 'row', ratio: '3 / 1', items: [img('itona/banner', 3000, 1000, 'Itona banner reading Where do I start? Right here. beside a row of dark purple bottles')] },
      { kind: 'essay', chapter: 'approach' },
      { kind: 'row', cols: '1fr 1fr', ratio: '1 / 1', items: [
        img('itona/logo-journey', 2160, 2160, 'Nine steps to one logo: folder, solid path, letter i, thin path, thin lines, bars across, bars upright, one cut, and today’s rounded mark'),
        img('itona/mark-dark-v2', 1800, 1800, 'The Itona mark in a rounded signal green frame on forest'),
      ] },
      { kind: 'row', ratio: '1 / 1', items: [
        img('itona/logo-canvas-v2', 1800, 1800, 'Itona logo with a forest green frame on canvas'),
        img('itona/logo-forest-v2', 1800, 1800, 'Itona logo with a signal green frame on forest'),
        img('itona/logo-signal-v2', 1800, 1800, 'Itona logo in one dark colour on signal green'),
        img('itona/logo-aura-v2', 1580, 1580, 'Itona logo on dark glass over the green gradient'),
      ] },
      { kind: 'scene', name: 'itona-system' },
      { kind: 'row', ratio: '16 / 9', items: [film('itona/guidelines-v2', 1920, 1080, 'Itona brand guidelines in motion')] },
      { kind: 'row', ratio: '1 / 1', items: [
        img('itona/mark-light-v2', 1800, 1800, 'The Itona mark in a rounded forest frame on mist'),
        img('itona/mark-sizes-v2', 1800, 1800, 'The rounded Itona mark at five sizes, from large to very small'),
        img('itona/diagram-path', 1800, 1800, 'Diagram: a path from a question to its source'),
      ] },
      { kind: 'row', ratio: '1 / 1', caption: 'The brand and its bottles, before and after.', items: [
        img('itona/before-after-brand', 2160, 2160, 'Before and after: the first Itona brand board, with some parts blurred, above today’s board'),
        img('itona/before-after-bottles', 2160, 2160, 'First, then, now: the same post with a cartoon bottle, a drawn bottle and a real serum bottle'),
      ] },
      { kind: 'essay', chapter: 'execution' },
      { kind: 'row', ratio: '8 / 5', caption: 'Before: a full dashboard. After: one question.', items: [
        img('itona/product-before', 1280, 800, 'Before: the first Itona product, a dashboard with a menu, a long answer, a form and a test all on one screen'),
        img('itona/product-now', 2160, 1350, 'After: Itona asking What are you making? with buttons for soap, skincare, pads, hair care and something else'),
      ] },
      { kind: 'row', ratio: '3 / 5', items: [
        img('itona/ask-decide', 780, 1300, 'Itona asking What are you deciding? with three pill buttons: set a price, pick a launch date, choose where to sell'),
        img('itona/ask-cost', 780, 1300, 'Itona asking What does one cost you to make? with 1,450 naira typed in'),
        img('itona/ask-answer', 780, 1300, 'Itona answer: start at 3,000 naira and test 3,600. It says the evidence is thin, shows what is missing and suggests a two-week test'),
      ] },
      { kind: 'row', ratio: '1 / 1', items: [
        img('itona/before-after-buttons', 2160, 2160, 'Before and after: square buttons and cards beside pill buttons and soft cards'),
        img('itona/icons-v2', 1800, 1800, 'Eight round Itona icons with soft line ends, on mint'),
      ] },
      { kind: 'row', ratio: '16 / 9', items: [film('itona/brandbook-tour', 1920, 1080, 'A tour of the interactive Itona brandbook')] },
      { kind: 'essay', title: 'Made for people who make things', text: 'The posts use questions founders ask, next to real products. The same green path runs through the signs, the cards, the tote and the landscape.' },
      { kind: 'strip', ratio: '4 / 5', label: 'Itona posts', items: [
        img('itona/post-start', 1080, 1350, 'Itona post reading Where do I start? above a red and a yellow soap bottle'),
        img('itona/post-maker', 1080, 1350, 'Itona post reading Who can make it for me? above a glow serum bottle'),
        img('itona/post-price', 1080, 1350, 'Itona post reading What should I charge? with a tilted beard oil bottle'),
        img('itona/post-heat', 1080, 1350, 'Itona post reading Will it melt in Lagos heat? above a jar of body butter'),
        img('itona/post-import', 1080, 1350, 'Itona post reading Import it, or make it here? above two sanitary pads'),
        img('itona/post-made', 1080, 1350, 'Itona post reading You made it. Now what? above an unlabelled pump bottle'),
      ] },
      { kind: 'row', ratio: '32 / 15', items: [img('itona/world-sign', 1920, 900, 'A dark green road sign reading Aa in a bright green field')] },
      { kind: 'row', ratio: '8 / 5', items: [
        img('itona/world-billboard', 1600, 1000, 'A glowing green Itona billboard at night reading We don’t know yet. Here’s how to find out.'),
        img('itona/world-posters', 1600, 1000, 'Three Itona posters on a concrete wall'),
      ] },
      { kind: 'row', ratio: '8 / 5', items: [img('itona/world-cards', 1600, 1000, 'Itona business cards in cream, forest and striped green on a dark green block')] },
      { kind: 'row', cols: '1fr 1fr', ratio: '4 / 5', items: [
        img('itona/world-tote', 1120, 1400, 'A cream tote bag with the Itona mark, hanging on a green wall'),
        img('itona/world-notebook', 1120, 1400, 'A dark green notebook with the Itona mark and a bright green strap'),
      ] },
      { kind: 'row', ratio: '16 / 9', items: [film('itona/world-tour', 1920, 1080, 'A tour of the Itona brand world')] },
      { kind: 'row', cols: '1fr 1fr', ratio: '4 / 5', items: [
        img('itona/photo-serum', 2000, 2963, 'An amber dropper bottle with a blank label on orange'),
        img('itona/photo-butter', 2000, 2615, 'A black jar with a blank label against turquoise water'),
      ] },
      { kind: 'row', cols: '1fr 1fr', ratio: '4 / 3', caption: 'Product photos by Andrew Davies, Point Normal, embrace comfort, NutraSeller Manufacturing, Birgith Roosipuu and pmv chamara, all on Unsplash.', items: [
        img('itona/photo-soap', 2000, 1466, 'A red and a yellow pump bottle on violet blue'),
        img('itona/photo-pads', 2000, 2000, 'An open sanitary pad and a wrapped one on pink'),
      ] },
      { kind: 'row', cols: '1fr 1fr', ratio: '4 / 5', items: [
        film('itona/reel-brand', 1080, 1350, 'Itona brand reel'),
        film('itona/reel-short', 1080, 1350, 'Itona short reel'),
      ] },
      { kind: 'row', ratio: '32 / 15', caption: 'Design in progress. The decisions shown are samples.', items: [img('itona/world-night', 1920, 900, 'The green path at night, lit by small round lamps, leading to a pale block on a hill')] },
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
        img('aya-vibe/people-shades-v2', 1600, 1200, 'A woman in big bold sunglasses and a white shirt, laughing as she drinks a bottle of Aya Vibes'),
        film('aya-vibe/loop-seal', 2160, 2160, 'Aya Vibes seal turning on gold'),
      ] },
      { kind: 'essay', chapter: 'execution' },
      { kind: 'site', bg: '#f2b630', url: 'ayavibes.vercel.app', video: film('aya-vibe/website-flow', 2160, 1350, 'Aya Vibes website, scrolled from top to bottom') },
      { kind: 'scene', name: 'aya-phones' },
      { kind: 'row', cols: '1780fr 1206fr 1780fr', ratio: '', items: [
        img('aya-vibe/happy-girl-v2', 1080, 1080, 'A girl with braided hair laughing'),
        img('aya-vibe/happy-yellow-v2', 960, 1417, 'A woman with curly hair and pearl earrings laughing against a yellow wall'),
        img('aya-vibe/happy-boy-v2', 1080, 1080, 'A boy laughing under a tree'),
      ] },
    ],
  },
}

export type ProjectMedia = {
  src: string
  width: number
  height: number
  alt: string
  /** Set for .mp4 files: the still shown before the video plays. */
  poster?: string
  /** Website recordings: play silently on a loop while on screen. */
  flow?: boolean
  caption?: string
  /** Show the whole image on this colour instead of cropping it to fill. */
  backdrop?: string
}

export type ProjectData = {
  num: string
  client: string
  type: string
  year: string
  tagline: string
  heroStat: string
  heroStatLabel: string
  heroStatContext: string
  overview: string
  challengeLabel: string
  challenge: string
  approachLabel: string
  approach: string
  execution: string
  outcomeText: string
  callout: { eyebrow: string; heading: string; items: string[] }
  metrics: { value: string; label: string; desc: string }[]
  quote: { text: string; author: string }
  tags: string[]
  next: string
  bgClass: string
  heroSvg: React.ReactNode
  gallerySvgs: [React.ReactNode, React.ReactNode, React.ReactNode]
  videoCaption: string
  heroImage?: string
  artifactUrl?: string
  liveUrl?: string
}

export const projects: Record<string, ProjectData> = {
  ovrae: {
    num: '01',
    client: 'OVRAE',
    type: 'Brand Identity, Packaging & Campaign',
    year: '2026',
    tagline: `Soft on you. Loud about it. A period care brand made to be seen, not hidden in a black nylon bag.`,
    heroStat: '5',
    heroStatLabel: 'Flow levels, one system',
    heroStatContext: `Liners, regular, super, overnight and extra long, each with its own colourway.`,
    overview: `Ovrae is a period care brand preparing to launch with organic cotton pads, a carry tin and a pain relief patch. Its first direction was soft, sage and quiet. It looked like every other wellness brand, and it whispered about the very thing Ovrae wants women to stop whispering about. We rebuilt the identity around a bolder idea: care, out loud.`,
    challengeLabel: 'You shouldn’t have to manage',
    challenge: `Period products are bought quickly and wrapped in black nylon. The founder’s notebook was full of what that feels like: the itch, the glue that gives up, the stain check, asking a stranger for a pad. The brand had to say those things plainly, with humour and warmth, and still feel like something you would leave out on the shelf.`,
    approachLabel: 'One drawing holds the brand',
    approach: `Everything grows from a single flowing illustration: a woman’s profile, a heart, a drop and petals in one continuous line. The wordmark always sits in the open heart at its centre. Dark olive leads, burgundy follows and orange is the loud accent, with pale pink, periwinkle and cream in support. Fraunces gives the brand its voice, and Archivo keeps the details clear.`,
    execution: `Each pad box gives every side a job. The front is a block of colour with the product name set large, plus a row of dots for absorbency. One side carries the manifesto, one carries the illustration, and the back holds the information. We extended the system to The Hold, a crescent-shaped patch designed to feel like a hug, then to a campaign, out-of-home concepts, a launch carousel, motion and a social feed.`,
    outcomeText: `Ovrae now has one system that runs from the shelf to the street: a range you can read by colour, a voice that sounds like a friend, and a campaign ready for the launch shoot.`,
    callout: { eyebrow: '', heading: '', items: [] },
    metrics: [
      { value: '5', label: 'Flow levels', desc: 'Liners, regular, super, overnight and extra long, told apart by colour and a row of dots' },
      { value: '4', label: 'Sides, four jobs', desc: 'Name, manifesto, illustration and information, one to each side of the box' },
      { value: '60', label: 'Social posts', desc: 'Designed for before and after launch, written from the founder’s own notes' },
    ],
    quote: { text: '', author: '' },
    tags: ['Brand Identity', 'Packaging Design', 'Campaign', 'Motion', 'Period Care'],
    next: 'tirra',
    bgClass: 'wk1',
    videoCaption: '',
    heroImage: '/projects/ovrae/hero.jpg',
    heroSvg: (
      <svg width="260" height="260" viewBox="0 0 260 260" fill="none">
        <circle cx="130" cy="130" r="120" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        <circle cx="130" cy="130" r="90"  stroke="rgba(255,255,255,0.2)"  strokeWidth="1.5" />
        <circle cx="130" cy="130" r="60"  stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
        <circle cx="130" cy="130" r="30"  fill="rgba(255,255,255,0.9)" />
        <circle cx="130" cy="130" r="14"  fill="rgba(255,255,255,0.4)" />
        {[0,30,60,90,120,150,180,210,240,270,300,330].map((deg) => {
          const rad = (deg * Math.PI) / 180
          return (
            <line key={deg}
              x1={130 + 32 * Math.cos(rad)} y1={130 + 32 * Math.sin(rad)}
              x2={130 + 88 * Math.cos(rad)} y2={130 + 88 * Math.sin(rad)}
              stroke="rgba(255,255,255,0.15)" strokeWidth="1"
            />
          )
        })}
      </svg>
    ),
    gallerySvgs: [
      <svg key="g1" width="100%" height="100%" viewBox="0 0 400 500" fill="none">
        <circle cx="200" cy="200" r="140" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
        <circle cx="200" cy="200" r="100" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
        <circle cx="200" cy="200" r="60"  stroke="rgba(255,255,255,0.7)" strokeWidth="2.5" />
        <circle cx="200" cy="200" r="24"  fill="rgba(255,255,255,0.95)" />
        <rect x="60" y="390" width="280" height="6" rx="3" fill="rgba(255,255,255,0.15)" />
        <rect x="60" y="406" width="180" height="6" rx="3" fill="rgba(255,255,255,0.1)" />
        <rect x="60" y="422" width="220" height="6" rx="3" fill="rgba(255,255,255,0.08)" />
      </svg>,
      <svg key="g2" width="100%" height="100%" viewBox="0 0 300 300" fill="none">
        <rect x="24" y="40" width="252" height="28" rx="4" fill="rgba(255,255,255,0.9)" />
        <rect x="24" y="82" width="200" height="20" rx="4" fill="rgba(255,255,255,0.65)" />
        <rect x="24" y="116" width="240" height="16" rx="4" fill="rgba(255,255,255,0.45)" />
        <rect x="24" y="146" width="180" height="12" rx="4" fill="rgba(255,255,255,0.3)" />
        <rect x="24" y="172" width="210" height="10" rx="4" fill="rgba(255,255,255,0.2)" />
        <rect x="24" y="196" width="160" height="8"  rx="4" fill="rgba(255,255,255,0.15)" />
        <rect x="24" y="240" width="60" height="60" rx="8" fill="rgba(255,255,255,0.9)" />
        <rect x="96" y="240" width="60" height="60" rx="8" fill="rgba(255,255,255,0.5)" />
        <rect x="168" y="240" width="60" height="60" rx="8" fill="rgba(255,255,255,0.2)" />
      </svg>,
      <svg key="g3" width="100%" height="100%" viewBox="0 0 300 300" fill="none">
        {[0,1,2,3,4,5,6,7,8].map((i) => (
          <circle key={i}
            cx={36 + (i % 3) * 80}
            cy={48 + Math.floor(i / 3) * 80}
            r={28}
            fill={`rgba(255,255,255,${0.95 - i * 0.08})`}
          />
        ))}
        <rect x="24" y="250" width="252" height="8" rx="4" fill="rgba(255,255,255,0.1)" />
        <rect x="24" y="268" width="180" height="8" rx="4" fill="rgba(255,255,255,0.07)" />
      </svg>,
    ],
  },

  tirra: {
    num: '02',
    client: 'TIRRA',
    type: 'Fintech Rebrand & Product Design',
    year: '2025',
    tagline: `Rebuilt from viral infamy to earned trust — a complete rebrand that turned perception damage into a product people would move money through.`,
    heroStat: '600+',
    heroStatLabel: 'Waitlist Signups',
    heroStatContext: `More than 600 people joined Tirra’s relaunch waitlist.`,
    overview: `Tirra — formerly Azawire — launched into one of the hardest positions a fintech product can occupy: the internet had already passed judgement. "Azawire" had gone viral in Nigerian fintech circles for all the wrong reasons, and the name had become synonymous with scam. But the problem wasn't the UI — it was perception. Public sentiment analysis and user review audits made it clear the real audience was people who had lost trust in crypto products entirely, and needed proof, not promises, before they'd tap a single button. The brief was to rebuild from the ground up.`,
    challengeLabel: 'The Challenge',
    challenge: `A rebrand in fintech is not just a visual exercise — it is a trust rebuild. Before the redesign, Azawire had 100 users, a 30% activation rate, and 10% retention: a product technically live but emotionally rejected. The redesign had to do two things simultaneously — create a new identity credible enough to erase the old association, and redesign the product experience so that first-time users could understand and complete a transaction without dropping off. Three surfaces — iOS, Android, and a web landing page — had to ship as one coherent system, under one new name, at the same time.`,
    approachLabel: 'The Approach',
    approach: `We defined Tirra's inner world as "clarity over features" — a product that earns every tap instead of overwhelming users with a feature-heavy dashboard. The North Star was deceptively simple: show the live exchange rate. The most honest signal was also the most trust-building one, and it became the filter for every screen, every flow, and every word. The visual world reframes Tirra from a scam-adjacent app to a credible financial product — a distinct, ownable design system with tokens, components, and interaction patterns that replaced the scattered, feature-led hierarchy of Azawire. Every screen, from onboarding to the send flow, reads like a guided journey rather than a dashboard of options, with visible status transparency and confirmation feedback at every step.`,
    execution: `Applied across iOS, Android, and the web landing page simultaneously, this system makes Tirra feel like one cohesive voice instead of three disconnected surfaces. The core transaction flow was simplified, reducing steps by 30%. Onboarding was rebuilt around the user's trust journey rather than the product's feature list. The rebrand was delivered end-to-end — name, token, and component system shipped together across all 3 surfaces in 8 months, before raising a single round of funding.`,
    outcomeText: `The result is the first cohesive identity Tirra has ever had — connecting every screen in the product under one coherent system. Users could finally explain what the product was for, something they couldn't do before the redesign. Before the redesign, Azawire had just 100 users, a 30% activation rate, and 10% retention — a product technically live but emotionally rejected. After the rebrand, Tirra grew to a 600+ person waitlist, with 250+ active pilot users and over 1,000 beta transactions processed. The product secured key infrastructure partnerships with Sudo, SafeHaven MFB, Bridge by Stripe, and cNGN — all before raising a single round of funding. More than a rebrand, Tirra became proof that clarity — not capital — is what earns trust back first.`,
    callout: {
      eyebrow: 'Deliverables',
      heading: 'End-to-End Rebrand Across 3 Surfaces',
      items: [
        'Full rebrand: new name (Tirra), wordmark, and ownable visual token system',
        'Product design system: tokens, components, and interaction patterns',
        'Core transaction flow redesign: 30% fewer steps',
        'Trust-first onboarding rebuilt around the user\'s skepticism journey',
        'iOS, Android, and web landing page redesigned in parallel',
        'Visible status transparency: confirmation and feedback at every step',
        'Web landing page anchored on live exchange rate as primary trust signal',
      ],
    },
    metrics: [
      { value: '600+',  label: 'Waitlist Signups',    desc: 'People who joined the Tirra relaunch waitlist' },
      { value: '30%',   label: 'Fewer Steps',   desc: 'Taken out of the core transaction flow' },
      { value: '1,000+', label: 'Beta Transactions',  desc: 'Processed by 250+ active pilot users before a single funding round' },
    ],
    quote: {
      text: `Before the rebrand, users couldn't explain what the product was for. After, they were funding wallets and moving money through it. That shift didn't come from new features — it came from clarity.`,
      author: 'Founder, Tirra',
    },
    tags: ['Fintech', 'Product Design', 'Brand Rebrand', 'Crypto', 'Nigeria'],
    next: 'canann',
    bgClass: 'wk2',
    videoCaption: 'Product walkthrough — trust-first rebrand across iOS, Android, and web, 2025',
    heroImage: '/tirra-lifestyle.jpg',
    liveUrl: 'https://tirra-six.vercel.app',
    heroSvg: (
      <svg width="260" height="260" viewBox="0 0 260 260" fill="none">
        <polygon points="130,10 250,230 10,230" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" fill="none" />
        <polygon points="130,40 225,215 35,215"  stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" fill="none" />
        <polygon points="130,70 200,200 60,200"  stroke="rgba(255,255,255,0.55)" strokeWidth="2" fill="none" />
        <polygon points="130,95 178,185 82,185"  fill="rgba(255,255,255,0.15)" />
        <circle cx="130" cy="155" r="20" fill="rgba(255,255,255,0.95)" />
        <circle cx="130" cy="155" r="9"  fill="rgba(255,255,255,0.4)" />
      </svg>
    ),
    gallerySvgs: [
      <svg key="g1" width="100%" height="100%" viewBox="0 0 400 500" fill="none">
        <polygon points="200,40 370,460 30,460" stroke="rgba(255,255,255,0.3)" strokeWidth="2" fill="none" />
        <polygon points="200,80 340,440 60,440"  fill="rgba(255,255,255,0.06)" />
        <polygon points="200,120 310,420 90,420" fill="rgba(255,255,255,0.06)" />
        <rect x="80" y="340" width="240" height="32" rx="4" fill="rgba(255,255,255,0.9)" />
        <rect x="80" y="384" width="160" height="20" rx="4" fill="rgba(255,255,255,0.4)" />
        <circle cx="200" cy="280" r="36" fill="rgba(255,255,255,0.85)" />
      </svg>,
      <svg key="g2" width="100%" height="100%" viewBox="0 0 300 300" fill="none">
        <rect x="16" y="16" width="124" height="124" rx="8" fill="rgba(255,255,255,0.15)" />
        <rect x="160" y="16" width="124" height="60" rx="8" fill="rgba(255,255,255,0.15)" />
        <rect x="160" y="88" width="124" height="52" rx="8" fill="rgba(255,255,255,0.1)" />
        <rect x="16" y="160" width="60" height="124" rx="8" fill="rgba(255,255,255,0.1)" />
        <rect x="88" y="160" width="196" height="56" rx="8" fill="rgba(255,255,255,0.15)" />
        <rect x="88" y="228" width="196" height="56" rx="8" fill="rgba(255,255,255,0.1)" />
        <circle cx="78" cy="78" r="22" fill="rgba(255,255,255,0.7)" />
      </svg>,
      <svg key="g3" width="100%" height="100%" viewBox="0 0 300 300" fill="none">
        <rect x="20" y="20" width="260" height="146" rx="6" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        <polygon points="150,55 150,125 215,90" fill="rgba(255,255,255,0.7)" />
        <rect x="20" y="186" width="80" height="48" rx="4" fill="rgba(255,255,255,0.12)" />
        <rect x="110" y="186" width="80" height="48" rx="4" fill="rgba(255,255,255,0.12)" />
        <rect x="200" y="186" width="80" height="48" rx="4" fill="rgba(255,255,255,0.12)" />
        <rect x="20" y="250" width="120" height="8" rx="4" fill="rgba(255,255,255,0.15)" />
        <rect x="20" y="268" width="80" height="8" rx="4" fill="rgba(255,255,255,0.1)" />
      </svg>,
    ],
  },

  canann: {
    num: '03',
    client: 'CANANN',
    type: 'Technology Partnership, Web & Campaign Design',
    year: '2026',
    tagline: `Folde Studio is Canann’s technology partner: we built and look after their website, and design what the team carries into every classroom.`,
    heroStat: `1,800+`,
    heroStatLabel: `Students Trained`,
    heroStatContext: `Secondary school students trained across four public schools in Cross River State, with two Tech Clubs that keep them learning afterwards.`,
    overview: `Folde Studio is Canann’s technology partner. We built and look after their website, and we design what the team carries into every classroom. Canann Impact Foundation brings devices, offline tech journals and practical AI lessons into public secondary schools in Cross River State, then keeps students learning through Tech Clubs. It launched into a space crowded with generic NGO sites, but it had something stronger than stock photos: 1,800+ students trained, four schools visited and 27 volunteers. The brief was to build a home for that work that feels as warm and human as the classrooms it comes from.`,
    challengeLabel: 'The Challenge',
    challenge: `Nonprofit digital design has a recurring problem: the websites that ask for the most trust often do the least to earn it. Generic stock photography, vague impact claims, and guilt-first copywriting have trained donors to tune out. Canann needed to break that pattern — not by looking more like a charity, but by looking more credible. The site had to lead with evidence over emotion, turning real impact numbers and real community stories into a platform that felt closer to a modern social enterprise than a traditional NGO appeal.`,
    approachLabel: 'The Approach',
    approach: `The line “Where small actions lead to big impact” became the filter for every headline, cause and call to action. We moved Canann from charity to movement: warm photography of real students and volunteers, real numbers near the top of the page, and a clean editorial layout. Each of the four causes, Tech in School, Pad a Girl, GroundUp Skills and Green Workforce, has its own story, a clear funding goal and a direct way to support it.`,
    execution: `Built in Next.js with Framer Motion, the site covers the homepage, four causes, donations, the team and a blog. Every cause shows who it is for, what has been raised and what is still needed, and the site states that 95% of funds go directly to programmes. The same identity then travelled into classrooms through Tech in School, run with YALI Network Abuja, on banners, posters and social posts.`,
    outcomeText: `Canann now has a website that shows its work plainly: who it reaches, what it needs and where support goes. Visitors can follow a cause from its story to its funding goal and give in the same place, and the team carries the same identity into every school it visits.`,
    callout: {
      eyebrow: 'Deliverables',
      heading: 'A Movement-Focused Digital Platform',
      items: [
        'Brand identity and North Star strategy: "Where small actions lead to big impact"',
        'Homepage editorial system: proof-first layout with live impact counters',
        'Four individual cause pages — Tech in School, Pad a Girl, GroundUp Skills, Green Workforce',
        'Donation flow UX: transparent, traceable giving from first click to confirmation',
        'Impact storytelling framework: photography direction and volunteer and learner features',
        'Built in Next.js with Framer Motion animations for a live momentum feel',
        'Cause-as-campaign visual system: individual identity per programme within a unified brand',
      ],
    },
    metrics: [
      { value: '1,800+', label: 'Students Trained', desc: 'In public secondary schools across Cross River State' },
      { value: '4', label: 'Schools Visited', desc: 'With two Tech Clubs formed to keep students learning' },
      { value: '27', label: 'Dedicated Volunteers', desc: 'Running sessions, mentoring clubs and building the offline journals' },
    ],
    quote: {
      text: `For the first time, when a donor lands on our site, they can see exactly where their money goes. That's what we needed — not just a website, but proof.`,
      author: 'Director, Canann Impact Foundation',
    },
    tags: ['Nonprofit', 'Web Design', 'Social Impact', 'Next.js', 'Nigeria'],
    next: 'itona',
    bgClass: 'wk3',
    videoCaption: 'Platform walkthrough — cause pages, donation flow, and impact system, 2026',
    heroImage: '/canann-hero.jpg',
    liveUrl: 'https://canannimpact.org',
    heroSvg: (
      <svg width="260" height="260" viewBox="0 0 260 260" fill="none">
        <rect x="20" y="40" width="220" height="24" rx="12" fill="rgba(255,255,255,0.9)" />
        <rect x="20" y="78" width="148" height="18" rx="9" fill="rgba(255,255,255,0.65)" />
        <rect x="20" y="112" width="185" height="18" rx="9" fill="rgba(255,255,255,0.45)" />
        <rect x="20" y="146" width="110" height="18" rx="9" fill="rgba(255,255,255,0.3)" />
        <rect x="20" y="186" width="220" height="52" rx="12" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
        <circle cx="44" cy="212" r="12" fill="rgba(255,255,255,0.6)" />
        <rect x="66" y="205" width="100" height="8" rx="4" fill="rgba(255,255,255,0.4)" />
        <rect x="66" y="219" width="70" height="6" rx="3" fill="rgba(255,255,255,0.2)" />
      </svg>
    ),
    gallerySvgs: [
      <svg key="g1" width="100%" height="100%" viewBox="0 0 400 500" fill="none">
        <rect x="100" y="30" width="200" height="440" rx="24" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
        <rect x="116" y="70" width="168" height="12" rx="6" fill="rgba(255,255,255,0.5)" />
        <rect x="116" y="94" width="120" height="8" rx="4" fill="rgba(255,255,255,0.25)" />
        <rect x="116" y="124" width="168" height="80" rx="10" fill="rgba(255,255,255,0.12)" />
        <circle cx="152" cy="164" r="16" fill="rgba(255,255,255,0.6)" />
        <rect x="180" y="156" width="88" height="8" rx="4" fill="rgba(255,255,255,0.4)" />
        <rect x="180" y="170" width="60" height="6" rx="3" fill="rgba(255,255,255,0.2)" />
        <rect x="116" y="220" width="168" height="80" rx="10" fill="rgba(255,255,255,0.08)" />
        <rect x="116" y="316" width="168" height="80" rx="10" fill="rgba(255,255,255,0.06)" />
        <rect x="116" y="430" width="72" height="28" rx="14" fill="rgba(255,255,255,0.8)" />
        <rect x="200" y="430" width="84" height="28" rx="14" fill="rgba(255,255,255,0.15)" />
      </svg>,
      <svg key="g2" width="100%" height="100%" viewBox="0 0 300 300" fill="none">
        {[0,1,2,3,4,5].map((i) => (
          <rect key={i}
            x={16 + (i % 2) * 144} y={16 + Math.floor(i / 2) * 96}
            width="126" height="80" rx="8"
            fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.15)" strokeWidth="1"
          />
        ))}
        <rect x="32" y="36"  width="80" height="8" rx="4" fill="rgba(255,255,255,0.6)" />
        <rect x="32" y="52"  width="56" height="6" rx="3" fill="rgba(255,255,255,0.25)" />
        <rect x="32" y="68"  width="94" height="20" rx="10" fill="rgba(255,255,255,0.7)" />
      </svg>,
      <svg key="g3" width="100%" height="100%" viewBox="0 0 300 300" fill="none">
        <rect x="20"  y="120" width="60" height="60" rx="8" fill="rgba(255,255,255,0.8)" />
        <rect x="120" y="120" width="60" height="60" rx="8" fill="rgba(255,255,255,0.5)" />
        <rect x="220" y="120" width="60" height="60" rx="8" fill="rgba(255,255,255,0.3)" />
        <path d="M82 150 L118 150" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M182 150 L218 150" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M113 145 L118 150 L113 155" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M213 145 L218 150 L213 155" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="20" y="50" width="260" height="40" rx="8" fill="rgba(255,255,255,0.07)" />
        <rect x="32" y="62" width="100" height="8" rx="4" fill="rgba(255,255,255,0.3)" />
        <rect x="20" y="220" width="260" height="40" rx="8" fill="rgba(255,255,255,0.07)" />
        <rect x="32" y="232" width="80" height="8" rx="4" fill="rgba(255,255,255,0.2)" />
      </svg>,
    ],
  },

  itona: {
    num: '04',
    client: 'ITONA',
    type: 'Brand & Product Design',
    year: '2026',
    tagline: 'Answers you can check. A brand and product for founders making decisions with AI.',
    heroStat: '',
    heroStatLabel: '',
    heroStatContext: '',
    overview: 'Most AI answers sound equally sure, whether they rest on a thousand data points or three. Itona is a decision tool that shows the difference. Ask it a question, tell it what you know, and it shows what the answer stands on, what is missing and how strong the evidence is. Folde Studio is designing the brand and the product together.',
    challengeLabel: 'Confidence isn’t accuracy',
    challenge: 'A price, a hire or a launch date can look precise even when the evidence behind it is thin. The interface had to make uncertainty easy to see without making the answer hard to use. It also had to come back later and ask the question most tools skip: did it work?',
    approachLabel: 'From the question to its source',
    approach: 'Itona means direction in Yoruba, so the whole brand rises on one diagonal, with the question at the bottom left and its source at the top right. We tried solid bands, thin strokes, vertical bars and a letter i before settling on a mark with a single cut: the moment an answer gets checked. Forest and signal green, square corners and Geist carry that clarity through every surface.',
    execution: 'In the product, each answer sits directly above the evidence it stands on. Facts the founder added are marked, gaps are labelled as missing, and a strength signal sums it up. When the evidence is thin, Itona suggests a small test before committing. On the agreed day it checks back, and those check-ins build a track record. The work so far covers the mark, guidelines, patterns, motion and a first working version of the product.',
    outcomeText: '',
    callout: { eyebrow: '', heading: '', items: [] },
    metrics: [],
    quote: { text: '', author: '' },
    tags: ['Brand Identity', 'Product Design', 'Motion', 'AI'],
    next: 'aya-vibe',
    bgClass: 'wk5',
    videoCaption: '',
    heroImage: '/itona-case.png',
    artifactUrl: 'https://claude.ai/artifact/5HvyFz3mrjPpKcZn4Sjktc',
    heroSvg: <svg />,
    gallerySvgs: [<svg key="one" />, <svg key="two" />, <svg key="three" />],
  },

  'aya-vibe': {
    num: '05',
    client: 'AYA VIBES',
    type: 'Brand System & Website',
    year: '2026',
    tagline: 'Sip slow. Vibe loud. A Nigerian classic, bottled for the way we live now.',
    heroStat: '3',
    heroStatLabel: 'Flavours, one gold thread',
    heroStatContext: '',
    overview: 'In Hausa, aya means tigernut, and kunun aya is the creamy tigernut drink many Nigerians grew up on. Aya Vibes bottles it in three flavours: Irish Cream, Banana and Strawberry. The founder already had a logo she loved and asked us to build on it, not rebrand it. What was missing was a complete world around it, and a simple way for people to order.',
    challengeLabel: 'An old favourite, a new vibe',
    challenge: 'The easy route was to dress the drink up as a premium plant-based product. That would have thrown away its best asset: people already know it and love it. The work had to stay proudly Nigerian, feel young and social, and make ordering as easy as sending a message.',
    approachLabel: 'The tigernut is the brand',
    approach: 'Everything comes from the nut itself. Its soft, uneven outline frames photos and stickers, and its grooves and freckles make the pattern. Aya Gold does most of the work, with Nut Brown and Milk beside it, and each flavour colour appears only with its flavour. Fraunces brings the warmth, Poppins keeps things clear, and the voice talks the way you would describe the drink to a friend on WhatsApp.',
    execution: 'The website opens on the bottle, lets people swipe through the flavours, shows the five ingredients in the base, and turns a basket into a ready-written WhatsApp order. Around it we built brand guidelines, a delivery bag, stickers and motion, all drawn from the same few pieces.',
    outcomeText: 'Aya Vibes now has a live website and a brand kit that works as hard on a delivery bag as it does in a story.',
    callout: { eyebrow: '', heading: '', items: [] },
    metrics: [],
    quote: { text: '', author: '' },
    tags: ['Brand System', 'Web Design', 'Social', 'Motion', 'Food & Drink'],
    next: 'ovrae',
    bgClass: 'wk6',
    videoCaption: '',
    heroImage: '/projects/aya-vibe/sky-hero.jpg',
    liveUrl: 'https://ayavibes.vercel.app',
    heroSvg: <svg />,
    gallerySvgs: [<svg key="one" />, <svg key="two" />, <svg key="three" />],
  },
}

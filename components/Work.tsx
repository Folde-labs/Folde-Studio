'use client'

import { Chevron } from '@/components/Icons'
import { useState, useRef, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { fraunces } from '@/lib/caseFonts'
import ItonaMark from '@/components/ItonaMark'

type Project = {
  id: string
  num: string
  client: string
  type: string
  stat: string
  statLabel: string
  desc: string
  tags: string[]
  bg: string
  image: string
  /** Shown over a slow push-in on the image, like the opening of the brand's reel. */
  line?: string
  logoSvg: React.ReactNode
  cardSvg: React.ReactNode
}

const projects: Project[] = [
  {
    id: 'ovrae',
    num: '01',
    client: 'OVRAE',
    type: 'Brand Identity, Packaging & Campaign',
    stat: '5',
    statLabel: 'FLOW LEVELS, ONE SYSTEM',
    desc: 'Rebuilt a period care brand to be seen, not hidden. One flowing illustration, a loud palette and a pad range you can read by colour, carried from the box to the billboard.',
    tags: ['Brand Identity', 'Packaging Design', 'Campaign'],
    bg: 'wk1',
    image: '/projects/ovrae/card-podiums.jpg',
    line: 'Five flows. One soft rule.',
    logoSvg: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
        <circle cx="13" cy="13" r="11" stroke="currentColor" strokeWidth="2" />
        <circle cx="13" cy="13" r="5" fill="currentColor" />
      </svg>
    ),
    cardSvg: (
      <svg width="96" height="96" viewBox="0 0 96 96" fill="none">
        <circle cx="48" cy="48" r="44" stroke="rgba(255,255,255,0.85)" strokeWidth="3" />
        <circle cx="48" cy="48" r="28" stroke="rgba(255,255,255,0.6)" strokeWidth="2" />
        <circle cx="48" cy="48" r="12" fill="rgba(255,255,255,0.9)" />
        <circle cx="48" cy="48" r="6" fill="rgba(255,255,255,0.5)" />
      </svg>
    ),
  },
  {
    id: 'tirra',
    num: '02',
    client: 'TIRRA',
    type: 'Fintech Rebrand & Product Design',
    stat: '600+',
    statLabel: 'PERSON WAITLIST',
    desc: `Rebuilt a crypto banking product from viral infamy to earned trust — new name, new identity, new design system across iOS, Android, and web. Transaction steps reduced by 30%. Zero funding raised.`,
    tags: ['Fintech', 'Product Design', 'Rebrand'],
    bg: 'wk2',
    image: '/projects/tirra/card.jpg',
    logoSvg: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
        <polygon points="13,2 24,22 2,22" stroke="currentColor" strokeWidth="2" fill="none" strokeLinejoin="round" />
      </svg>
    ),
    cardSvg: (
      <svg width="96" height="96" viewBox="0 0 96 96" fill="none">
        <polygon points="48,6 90,78 6,78" stroke="rgba(255,255,255,0.85)" strokeWidth="3" fill="none" strokeLinejoin="round" />
        <polygon points="48,24 76,72 20,72" fill="rgba(255,255,255,0.18)" strokeLinejoin="round" />
        <circle cx="48" cy="52" r="8" fill="rgba(255,255,255,0.85)" />
      </svg>
    ),
  },
  {
    id: 'aya-vibe',
    num: '03',
    client: 'AYA VIBES',
    type: 'Brand System & Website',
    stat: '3',
    statLabel: 'FLAVOURS, ONE GOLD THREAD',
    desc: 'Built on the founder’s own logo to give a much-loved Nigerian tigernut drink a full brand world, and a website that takes orders on WhatsApp.',
    tags: ['Brand System', 'Web Design', 'Motion'],
    bg: 'wk6',
    image: '/projects/aya-vibe/card-coconut-v3.jpg',
    logoSvg: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
        <path d="M13 3c6 0 10 4 9.5 10S18 23 12 23 3 18.500 3.500 12.500 7 3 13 3Z" stroke="currentColor" strokeWidth="2" />
        <path d="M8 9c3 1.500 7 1.500 10 0M7 14c4 1.500 8 1.500 12 0M9 19c2.500 1 5.500 1 8 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    cardSvg: null,
  },
  {
    id: 'canann',
    num: '04',
    client: 'CANANN',
    type: 'Technology Partnership, Web & Campaign Design',
    stat: '27',
    statLabel: 'DEDICATED VOLUNTEERS',
    desc: 'We are Canann’s technology partner. We built and look after their website, and design the banners, journals and campaigns the team takes into classrooms.',
    tags: ['Tech Partner', 'Web Design', 'Campaign'],
    bg: 'wk3',
    image: '/projects/canann/card.jpg',
    logoSvg: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
        <rect x="4" y="6" width="18" height="3" rx="1.5" fill="currentColor" />
        <rect x="4" y="12" width="12" height="3" rx="1.5" fill="currentColor" />
        <rect x="4" y="18" width="15" height="3" rx="1.5" fill="currentColor" />
      </svg>
    ),
    cardSvg: (
      <svg width="96" height="96" viewBox="0 0 96 96" fill="none">
        <rect x="8" y="14" width="80" height="18" rx="9" fill="rgba(255,255,255,0.9)" />
        <rect x="8" y="40" width="54" height="18" rx="9" fill="rgba(255,255,255,0.7)" />
        <rect x="8" y="66" width="66" height="18" rx="9" fill="rgba(255,255,255,0.5)" />
      </svg>
    ),
  },
  {
    id: 'itona',
    num: '05',
    client: 'ITONA',
    type: 'Brand & Product Design',
    stat: '',
    statLabel: '',
    desc: 'A brand and product for founders making decisions with AI. Every answer shows what it stands on, what is missing and how strong the evidence is.',
    tags: ['Brand Identity', 'Product Design', 'AI'],
    bg: 'wk5',
    image: '/projects/itona/guidelines-poster.jpg',
    logoSvg: <ItonaMark size={26} />,
    cardSvg: <ItonaMark size={96} />,
  },
]

function parseStat(stat: string) {
  const match = stat.match(/^([^0-9]*)(\d+)([^0-9]*)$/)
  if (!match) return { prefix: '', num: 0, suffix: '' }
  return { prefix: match[1], num: parseInt(match[2]), suffix: match[3] }
}

function WorkItem({ p }: { p: Project }) {
  const router = useRouter()
  const { prefix, num, suffix } = parseStat(p.stat)
  const [cursor, setCursor] = useState({ x: -100, y: -100 })
  const [count, setCount] = useState(num)
  const ref = useRef<HTMLDivElement>(null)
  const animRef = useRef<number | null>(null)

  const handleMouseEnter = () => {
    if (animRef.current) cancelAnimationFrame(animRef.current)
    const startTime = performance.now()
    const duration = 900
    const animate = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * num))
      if (progress < 1) {
        animRef.current = requestAnimationFrame(animate)
      }
    }
    animRef.current = requestAnimationFrame(animate)
  }

  const handleMouseLeave = () => {
    if (animRef.current) cancelAnimationFrame(animRef.current)
    setCount(num)
    setCursor({ x: -100, y: -100 })
  }

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    setCursor({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }, [])

  return (
    <div
      ref={ref}
      className="work-item"
      onClick={() => router.push(`/work/${p.id}`)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
    >
      <div className={`work-card-bg ${p.bg}${p.line ? ` ${fraunces.variable}` : ''}`}>
        <Image
          src={p.image}
          alt={p.client}
          className={`work-card-img${p.line ? ' work-card-push' : ''}`}
          width={p.line ? 2000 : 1440}
          height={p.line ? 2500 : 1440}
          quality={90}
          sizes={p.id === 'itona' ? '100vw' : '(max-width: 768px) 100vw, 60vw'}
        />
        {p.line && <span className="work-card-line" aria-hidden="true">{p.line}</span>}
      </div>

      <div className="work-info-overlay">
        <div className="work-item-logo">
          <span className="work-item-logo-icon">{p.logoSvg}</span>
          <span className="work-item-logo-name">{p.client}</span>
        </div>
        <div className="work-item-bottom">
          {p.stat && <div className="work-item-stat">
            <span className="work-item-stat-num">{prefix}{count}{suffix}</span>
            <span className="work-item-stat-label">{p.statLabel}</span>
          </div>}
          <p className="work-item-desc">{p.desc}</p>
          <div className="work-item-tags">
            {p.tags.map((tag) => (
              <span key={tag} className="work-item-tag">{tag}</span>
            ))}
          </div>
          <Link
            href={`/work/${p.id}`}
            className="work-item-cta"
            onClick={(e) => e.stopPropagation()}
          >
            View Case Study
            <Chevron size={12} />
          </Link>
        </div>
      </div>

      <div
        className="work-cursor"
        style={{ left: cursor.x, top: cursor.y }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" width="44" height="44">
          <path d="M8 5v14l11-7z" />
        </svg>
      </div>
    </div>
  )
}

export function WorkGrid() {
  return (
    <div className="work-grid">
      {projects.map((p) => (
        <WorkItem key={p.client} p={p} />
      ))}
    </div>
  )
}

export default function Work() {
  return (
    <section id="work">
      <div className="work-header">
        <div>
          <span className="section-label">Selected Work</span>
          <h2 className="section-title">The work<br />comes first.</h2>
        </div>
        <Link href="/work" className="work-all-link">
          View All Projects
          <Chevron size={14} />
        </Link>
      </div>
      <WorkGrid />
    </section>
  )
}

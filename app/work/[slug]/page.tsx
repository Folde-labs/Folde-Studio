import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import CaseStory from '@/components/CaseStory'
import { Chevron } from '@/components/Icons'
import { caseFonts } from '@/lib/caseFonts'
import { projectCards } from '@/lib/projectCards'
import { projects, type ProjectData } from '@/lib/projects'
import { stories } from '@/lib/stories'

export async function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = projects[slug]
  if (!p) return {}
  return {
    title: `${p.client} — ${p.type} Case Study`,
    description: p.tagline,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      type: 'article',
      url: `/work/${slug}`,
      title: `${p.client} — ${p.type} | Folde Studio`,
      description: p.tagline,
      images: [{ url: heroImg(p), alt: `${p.client} case study` }],
    },
  }
}

function heroImg(p: ProjectData) {
  if (p.heroImage) return p.heroImage
  const n = p.bgClass.replace('wk', '')
  return `/work${n}.${n === '1' || n === '4' ? 'png' : 'avif'}`
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = projects[slug]
  const story = stories[slug]
  if (!p || !story) notFound()
  const next = projectCards.find((card) => card.slug === p.next)
  const nextHero = p.next ? stories[p.next]?.hero : undefined

  return (
    <>
      <Nav />
      <main className={`case-page ${caseFonts}`} data-font={story.theme.font}>
        <header className="case-open">
          <div className={`case-open-art${story.heroShortOnPhones ? ' is-short' : ''}`}>
            <Image src={story.hero.src} alt={story.hero.alt} width={story.hero.width} height={story.hero.height} sizes="(max-width: 700px) 180vw, 100vw" quality={90} preload style={{ objectPosition: story.heroFocus }} />
            <div className="case-open-shade" />
            <h1 className={`case-open-name${story.heroHasName ? ' sr-only' : ''}`}>{p.client}</h1>
          </div>
          <div className="case-open-top">
            <span>{p.type}, {p.year}</span>
            <a href="#details">Project details <Chevron className="chevron-down" /></a>
          </div>
        </header>

        <section className="case-intro" id="details">
          <div className="case-intro-side">
            <dl>
              <dt>Scope</dt><dd>{p.type}</dd>
              <dt>Year</dt><dd>{p.year}</dd>
            </dl>
            {p.liveUrl && <a className="case-link" href={p.liveUrl} target="_blank" rel="noopener noreferrer">Visit live site <Chevron size={14} /></a>}
            {p.artifactUrl && <a className="case-link" href={p.artifactUrl} target="_blank" rel="noopener noreferrer">Explore Itona artifact <Chevron size={14} /></a>}
          </div>
          <div>
            <h2 className="case-lead">{story.headline}</h2>
            <p className="case-essay-text">{p.overview}</p>
          </div>
        </section>

        <CaseStory blocks={story.blocks} project={p} />

        {p.outcomeText && <section className="case-essay"><h2>What changed</h2><p className="case-essay-text">{p.outcomeText}</p></section>}
        {(p.metrics.length > 0 || p.quote.text) && <section className="case-results">
          {p.metrics.length > 0 && <div className="case-result-grid">{p.metrics.map((m) => <div className="case-result" key={m.label}><strong>{m.value}</strong><span>{m.label}</span><p>{m.desc}</p></div>)}</div>}
          {p.quote.text && <blockquote className="case-quote">“{p.quote.text}”<cite>{p.quote.author}</cite></blockquote>}
        </section>}

        {next && nextHero && (
          <Link href={`/work/${next.slug}`} className="case-next">
            <Image src={nextHero.src} alt="" width={nextHero.width} height={nextHero.height} sizes="(max-width: 700px) 180vw, 100vw" quality={90} style={{ objectPosition: stories[next.slug].heroFocus }} />
            <span className="case-open-shade" />
            <span className="case-next-label">Next project <Chevron size={22} /></span>
            <strong className={stories[next.slug].heroHasName ? 'case-open-name sr-only' : 'case-open-name'}>{next.name}</strong>
          </Link>
        )}
      </main>
      <Footer />
    </>
  )
}

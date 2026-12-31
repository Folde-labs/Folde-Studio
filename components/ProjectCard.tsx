import Image from 'next/image'
import type { CSSProperties } from 'react'
import type { ProjectCardData } from '@/lib/projectCards'

export default function ProjectCard({ card, preload = false }: { card: ProjectCardData; preload?: boolean }) {
  return (
    <span className="project-card" style={{ '--card-fg': card.fg } as CSSProperties}>
      <Image src={`/projects/${card.slug}/${card.cover ?? 'cover'}.jpg`} alt="" width={1200} height={1800} quality={90} sizes="(max-width: 700px) 60vw, 30vw" preload={preload} />
      <span className="project-card-shade" />
      <span className="project-card-top"><span>{card.scope}</span><span>{card.year}</span></span>
      <span className="project-card-name">{card.name}</span>
    </span>
  )
}

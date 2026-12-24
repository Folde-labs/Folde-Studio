'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import ProjectCard from '@/components/ProjectCard'
import { projectCards } from '@/lib/projectCards'

const count = projectCards.length

/** Looping stack of project covers. Pauses on hover and focus, and stays still for reduced motion. */
export default function HeroGallery() {
  const [active, setActive] = useState(0)
  const [held, setHeld] = useState(false)

  useEffect(() => {
    if (held || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => setActive((i) => (i + 1) % count), 2600)
    return () => window.clearInterval(timer)
  }, [held])

  return (
    <div className="hero-gallery" role="group" aria-label="Selected projects" onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
      <div className="hero-gallery-stage">
        {projectCards.map((card, i) => {
          const step = (i - active + count) % count
          const pos = step > count / 2 ? step - count : step
          const front = pos === 0
          return (
            <Link
              key={card.slug}
              href={`/work/${card.slug}`}
              className="hero-gallery-item"
              data-pos={pos}
              aria-label={`${card.name}, ${card.scope}`}
              aria-hidden={Math.abs(pos) > 1}
              tabIndex={Math.abs(pos) > 1 ? -1 : 0}
              onClick={(e) => { if (!front) { e.preventDefault(); setActive(i) } }}
            >
              <ProjectCard card={card} preload={i === 0} />
            </Link>
          )
        })}
      </div>
    </div>
  )
}

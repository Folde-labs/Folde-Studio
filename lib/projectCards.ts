/** Tall cover cards for the home gallery. */
export const projectCards = [
  { slug: 'ovrae', name: 'Ovrae', scope: 'Brand & campaign', year: '2026', fg: '#fff' },
  { slug: 'tirra', name: 'Tirra', scope: 'Fintech rebrand', year: '2025', fg: '#fff' },
  { slug: 'aya-vibe', name: 'Aya Vibes', scope: 'Brand & website', year: '2026', fg: '#fff' },
  { slug: 'canann', name: 'Canann', scope: 'Tech partner', year: '2026', fg: '#fff' },
  { slug: 'itona', name: 'Itona', scope: 'Brand & product', year: '2026', fg: '#fff' },
] as const

export type ProjectCardData = (typeof projectCards)[number]

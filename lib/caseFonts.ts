import { Anton, Fraunces, Geist, Onest } from 'next/font/google'

// Client typefaces, used only on case studies so each page speaks in its own voice.
export const fraunces = Fraunces({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-fraunces', preload: false })
const anton = Anton({ subsets: ['latin'], weight: '400', variable: '--font-anton', preload: false })
const geist = Geist({ subsets: ['latin'], variable: '--font-geist', preload: false })
const onest = Onest({ subsets: ['latin'], variable: '--font-onest', preload: false })

export const caseFonts = `${fraunces.variable} ${anton.variable} ${geist.variable} ${onest.variable}`

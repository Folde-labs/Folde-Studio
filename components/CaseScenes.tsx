import AutoStrip from '@/components/AutoStrip'
import Image from 'next/image'
import type { CSSProperties } from 'react'
import ItonaMark from '@/components/ItonaMark'

/** Client marks drawn as a mask, so one file can take any brand colour. */
function Mask({ src, ratio, color, width, label }: { src: string; ratio: string; color: string; width: string; label: string }) {
  return <span role="img" aria-label={label} className="scene-mask" style={{ aspectRatio: ratio, width, background: color, maskImage: `url(${src})`, WebkitMaskImage: `url(${src})` }} />
}

export function OvraeMarks() {
  const tiles = [['#5a1428', '#ff7700'], ['#ff7700', '#5a1428'], ['#8e9cf2', '#3a4a2a'], ['#ece3d0', '#5a1428']]
  return (
    <div className="scene-tiles">
      {tiles.map(([bg, fg]) => <div key={bg} style={{ background: bg }}><Mask src="/projects/ovrae/wordmark.svg" ratio="402 / 86" color={fg} width="58%" label="Ovrae wordmark" /></div>)}
    </div>
  )
}

export function CanannMarks() {
  const tiles = [['#0c201a', '#f3efe6'], ['#f3efe6', '#14532f'], ['#4cc283', '#0c201a'], ['#f2b705', '#14532f']]
  return (
    <div className="scene-tiles">
      {tiles.map(([bg, fg]) => <div key={bg} style={{ background: bg }}><Mask src="/projects/canann/mark.svg" ratio="30 / 33" color={fg} width="30%" label="Canann mark" /></div>)}
    </div>
  )
}

export function AyaMarks() {
  const tiles = [['#fff4e2', 'colour'], ['#3a2414', 'cream'], ['#f2b630', 'ink']]
  return (
    <div className="scene-tiles scene-tiles-3">
      {tiles.map(([bg, logo]) => <div key={bg} style={{ background: bg }}><Image src={`/projects/aya-vibe/logo-${logo}.webp`} alt="Aya Vibes logo" width={900} height={1027} sizes="25vw" /></div>)}
    </div>
  )
}

type Bit = [name: string, w: number, h: number, left: string, top: string, size: string, turn: string, drift: string]

const flavours: { name: string; bg: string; bits: Bit[] }[] = [
  { name: 'Irish Cream', bg: '#b98d5e', bits: [
    ['coconut-chunk', 230, 175, '-6%', '30%', '32%', '-18deg', '-70px'], ['date-1', 129, 150, '80%', '36%', '16%', '20deg', '-110px'],
    ['tigernut-1', 72, 77, '12%', '58%', '10%', '0deg', '-50px'], ['coconut-half', 181, 197, '74%', '74%', '32%', '12deg', '-80px'],
  ] },
  { name: 'Banana', bg: '#d6a93f', bits: [
    ['banana-slices', 135, 118, '2%', '34%', '24%', '-14deg', '-90px'], ['tigernut-2', 72, 86, '82%', '32%', '10%', '20deg', '-50px'],
    ['banana-slices', 135, 118, '76%', '70%', '25%', '40deg', '-70px'], ['ginger-slices', 167, 147, '0%', '76%', '24%', '10deg', '-110px'],
  ] },
  { name: 'Strawberry', bg: '#d87790', bits: [
    ['strawberry-pair', 960, 726, '-12%', '70%', '46%', '-8deg', '-90px'], ['tigernut-2', 72, 86, '8%', '36%', '10%', '-30deg', '-60px'],
    ['strawberry-pair', 960, 726, '74%', '34%', '36%', '150deg', '-110px'], ['tigernut-1', 72, 77, '80%', '78%', '11%', '40deg', '-70px'],
  ] },
]

export function AyaFlavours() {
  return (
    <div className="scene-flavours">
      {flavours.map((f) => (
        <div key={f.name} style={{ background: f.bg }}>
          <strong>{f.name}</strong>
          {f.bits.map(([name, w, h, left, top, size, turn, drift], i) => (
            <Image key={i} className="scene-bit" src={`/projects/aya-vibe/cut-${name}.webp`} alt="" width={w} height={h} style={{ left, top, width: size, rotate: turn, '--drift': drift } as CSSProperties} />
          ))}
          <Image className="scene-bottle" src="/projects/aya-vibe/bottle.webp" alt={`A bottle of Aya Vibes ${f.name}`} width={784} height={2060} quality={90} sizes="(max-width: 700px) 45vw, 20vw" />
        </div>
      ))}
    </div>
  )
}

/** One screen per panel, with room around it. */
export function AyaPhones() {
  const phones = [['home', '#f2afc0', 'choosing a flavour', 768, 1662], ['ingredients', '#f2b630', 'the five ingredients', 780, 1688]] as const
  return (
    <div className="scene-phones">
      {phones.map(([src, bg, label, w, h]) => <div key={src} style={{ background: bg }}><Image src={`/projects/aya-vibe/phone-${src}.jpg`} alt={`Aya Vibes website on a phone: ${label}`} width={w} height={h} quality={90} sizes="(max-width: 700px) 60vw, 30vw" /></div>)}
    </div>
  )
}

/** Sections of the live website on the devices people open it with. */
export function CanannDevices() {
  const phones = [['phone-numbers', 'the numbers behind the work'], ['phone-causes', 'the Tech in School cause']]
  return (
    <div className="scene-devices">
      <div style={{ background: '#0c201a' }}>
        <div className="device-laptop"><Image src="/projects/canann/screen-causes.jpg" alt="Canann website on a laptop: the causes page" width={2880} height={1800} quality={90} sizes="(max-width: 700px) 90vw, 55vw" /></div>
      </div>
      <div style={{ background: '#f2b705' }}>
        {phones.map(([src, label]) => <Image key={src} className="device-phone" src={`/projects/canann/${src}.jpg`} alt={`Canann website on a phone: ${label}`} width={1170} height={2532} quality={90} sizes="(max-width: 700px) 45vw, 20vw" />)}
      </div>
    </div>
  )
}

export function CanannBanners() {
  const banners = [['green', 'Closing the digital gap, one child at a time'], ['ready', 'She’s ready to build'], ['doodle', 'Tech a Child'], ['seat', 'Every child deserves a seat at the screen']]
  return (
    <AutoStrip label="Canann roll-up banners" className="scene-banners">
      {banners.map(([src, text]) => <figure key={src}><Image src={`/projects/canann/banner-${src}.jpg`} alt={`Canann roll-up banner: ${text}`} width={850} height={2000} sizes="(max-width: 700px) 50vw, 22vw" /></figure>)}
    </AutoStrip>
  )
}

export function ItonaSystem() {
  return (
    <div className="itona-system-grid">
      <div className="itona-mark"><ItonaMark /><strong>itona</strong></div>
      <div className="itona-palette">
        <div style={{ background: '#0B2A20', color: '#fff' }}>Forest <span>#0B2A20</span></div>
        <div style={{ background: '#34D27B' }}>Signal <span>#34D27B</span></div>
        <div style={{ background: '#C6EBD4' }}>Mint <span>#C6EBD4</span></div>
        <div style={{ background: '#DCE5E0' }}>Mist <span>#DCE5E0</span></div>
        <div style={{ background: '#F3F3EE' }}>Canvas <span>#F3F3EE</span></div>
      </div>
      <div className="itona-type"><strong>Aa</strong><span>Geist<br />Light · Regular · Medium</span></div>
    </div>
  )
}

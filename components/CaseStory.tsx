import Image from 'next/image'
import AutoStrip from '@/components/AutoStrip'
import FlowVideo from '@/components/FlowVideo'
import { AyaFlavours, AyaMarks, AyaPhones, CanannBanners, CanannDevices, CanannMarks, ItonaSystem, OvraeMarks } from '@/components/CaseScenes'
import type { ProjectData, ProjectMedia } from '@/lib/projects'
import type { StoryBlock } from '@/lib/stories'

const scenes = {
  'ovrae-marks': OvraeMarks, 'aya-marks': AyaMarks, 'aya-flavours': AyaFlavours, 'aya-phones': AyaPhones,
  'canann-marks': CanannMarks, 'canann-devices': CanannDevices, 'canann-banners': CanannBanners,
  'itona-system': ItonaSystem,
}

function Media({ item, share }: { item: ProjectMedia; share: number }) {
  if (item.poster) return <FlowVideo compact src={item.src} poster={item.poster} width={item.width} height={item.height} label={item.alt} />
  return <Image src={item.src} alt={item.alt} width={item.width} height={item.height} quality={90} sizes={`(max-width: 700px) 100vw, ${Math.round(100 / share)}vw`} style={item.backdrop ? { objectFit: 'contain', background: item.backdrop } : undefined} />
}

function Accented({ text, color }: { text: string; color: string }) {
  return text.split('*').map((part, i) => (i % 2 ? <em key={i} style={{ color }}>{part}</em> : part))
}

function BrowserFrame({ url, video, bg }: { url: string; video: ProjectMedia; bg: string }) {
  return (
    <div className="story-site" style={{ background: bg }}>
      <div className="story-browser">
        <div className="story-browser-bar" aria-hidden="true"><i /><i /><i /><span>{url}</span></div>
        {video.poster && <FlowVideo src={video.src} poster={video.poster} width={video.width} height={video.height} label={video.alt} />}
      </div>
    </div>
  )
}

export default function CaseStory({ blocks, project }: { blocks: StoryBlock[]; project: ProjectData }) {
  const chapters = {
    challenge: { title: project.challengeLabel, text: project.challenge },
    approach: { title: project.approachLabel, text: project.approach },
    execution: { title: project.executionLabel ?? 'The work', text: project.execution },
  }
  return blocks.map((block, i) => {
    if (block.kind === 'essay') {
      const { title, text } = block.chapter ? chapters[block.chapter] : block
      return (
        <section key={i} className="case-essay">
          <h2>{title}</h2>
          <p className="case-essay-text">{text}</p>
        </section>
      )
    }
    if (block.kind === 'statement') return (
      <section key={i} className="story-statement" style={{ background: block.bg, color: block.fg }}>
        <h2><Accented text={block.text} color={block.accent} /></h2>
        {block.body && <p>{block.body}</p>}
      </section>
    )
    if (block.kind === 'site') return <BrowserFrame key={i} {...block} />
    if (block.kind === 'reels') return (
      <section className="case-reels" key={i} aria-label={block.title} style={{ background: block.bg, color: block.fg }}>
        <div className="case-reels-head"><h2>{block.title}</h2><p>{block.intro}</p></div>
        <AutoStrip label={block.title} className="case-reels-strip">
          {block.items.map((item) => <figure key={item.src}><Media item={item} share={4} /><figcaption>{item.caption}</figcaption></figure>)}
        </AutoStrip>
      </section>
    )
    if (block.kind === 'compare') return (
      <section key={i} className="story-block">
        <div className="story-compare">
          {([['Before', block.before], ['After', block.after]] as const).map(([label, items]) => (
            <div key={label} className="story-compare-side" role="group" aria-label={label}>
              <span className="story-compare-label" aria-hidden="true">{label}</span>
              {items.map((item) => <figure key={item.src} style={{ aspectRatio: `${item.width} / ${item.height}` }}><Media item={item} share={2} /></figure>)}
            </div>
          ))}
        </div>
        {block.caption && <p className="story-caption">{block.caption}</p>}
      </section>
    )
    if (block.kind === 'strip') return (
      <AutoStrip key={i} label={block.label} className="story-strip" loop>
        {block.items.map((item) => <figure key={item.src} style={{ aspectRatio: block.ratio }}><Media item={item} share={1.25} /></figure>)}
      </AutoStrip>
    )
    if (block.kind === 'film') return (
      <section key={i} className="story-film" aria-label={block.video.alt}>
        <h2><Accented text={block.title} color={block.accent} /></h2>
        <FlowVideo compact src={block.video.src} poster={block.video.poster ?? ''} width={block.video.width} height={block.video.height} label={block.video.alt} />
        <p>{block.body}</p>
      </section>
    )
    const Scene = block.kind === 'scene' ? scenes[block.name] : null
    return (
      <section key={i} className="story-block">
        {Scene ? <Scene /> : block.kind === 'row' && (
          <div className={`story-row story-row-${block.items.length}`} style={block.cols ? { gridTemplateColumns: block.cols } : undefined}>
            {block.items.map((item) => <figure key={item.src} style={{ aspectRatio: block.ratio || `${item.width} / ${item.height}` }}><Media item={item} share={block.items.length} /></figure>)}
          </div>
        )}
        {block.caption && <p className="story-caption">{block.caption}</p>}
      </section>
    )
  })
}

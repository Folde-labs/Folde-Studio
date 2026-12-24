'use client'

import { useEffect, useRef, useState } from 'react'

type Props = { src: string; poster: string; width: number; height: number; label: string; compact?: boolean }

/** Silent looping screen recording: plays while on screen, with a pause button. */
export default function FlowVideo({ src, poster, width, height, label, compact = false }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  const pausedByUser = useRef(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) pausedByUser.current = true
    video.muted = true // some browsers only autoplay when this is set directly
    let visible = false
    const sync = () => {
      if (visible && !pausedByUser.current) video.play().catch(() => {})
      else video.pause()
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() }, { threshold: 0.15 })
    // A first attempt can be refused while the file loads or the tab is hidden, so try again.
    const retry = () => { if (visible && video.paused) sync() }
    observer.observe(video)
    // Start downloading about a screen and a half early, so it is ready to play on arrival.
    const loader = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      video.preload = 'auto'
      loader.disconnect()
    }, { rootMargin: '150% 0px' })
    loader.observe(video)
    video.addEventListener('canplay', retry)
    document.addEventListener('visibilitychange', retry)
    window.addEventListener('pointerdown', retry)
    window.addEventListener('scrollend', retry)
    return () => {
      observer.disconnect()
      loader.disconnect()
      video.removeEventListener('canplay', retry)
      document.removeEventListener('visibilitychange', retry)
      window.removeEventListener('pointerdown', retry)
      window.removeEventListener('scrollend', retry)
    }
  }, [])

  const toggle = () => {
    const video = ref.current
    if (!video) return
    pausedByUser.current = !video.paused
    if (video.paused) video.play().catch(() => {})
    else video.pause()
  }

  return (
    <div className="flow-video">
      <video ref={ref} muted loop playsInline preload="none" poster={poster} width={width} height={height} aria-label={label} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
        <source src={src} type="video/mp4" />
      </video>
      <button type="button" className={`flow-video-toggle${compact ? ' flow-video-toggle-compact' : ''}`} onClick={toggle} aria-label={`${playing ? 'Pause' : 'Play'} ${label}`}>
        {compact ? (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
            {playing ? <path d="M3 2h3v10H3zM8 2h3v10H8z" /> : <path d="M3.500 1.500v11l9-5.500z" />}
          </svg>
        ) : playing ? 'Pause' : 'Play'}
      </button>
    </div>
  )
}

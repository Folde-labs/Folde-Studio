'use client'

import { useEffect, useRef, useState } from 'react'

type Props = { src: string; poster: string; width: number; height: number; label: string; compact?: boolean; className?: string }

/** Silent looping screen recording: plays while on screen, with a pause button. */
export default function FlowVideo({ src, poster, width, height, label, compact = false, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  const pausedByUser = useRef(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) pausedByUser.current = true
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !pausedByUser.current) video.play().catch(() => {})
      else video.pause()
    }, { threshold: 0.25 })
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  const toggle = () => {
    const video = ref.current
    if (!video) return
    pausedByUser.current = !video.paused
    if (video.paused) video.play().catch(() => {})
    else video.pause()
  }

  // A passed class means a quiet thumbnail: no button, and it stays still for people who ask for less motion.
  if (className) return <video ref={ref} className={className} muted loop playsInline preload="none" poster={poster} width={width} height={height} aria-label={label}><source src={src} type="video/mp4" /></video>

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

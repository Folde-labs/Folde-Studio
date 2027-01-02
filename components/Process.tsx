'use client'

import { useEffect, useRef, useState } from 'react'
import { Spark } from '@/components/Icons'

/**
 * One film does both jobs: it loops silently in the page, and Play opens that same
 * element with sound. Nothing is downloaded twice, so it starts straight away.
 */
export default function Process() {
  const [open, setOpen] = useState(false)
  const [waiting, setWaiting] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const playRef = useRef<HTMLButtonElement>(null)
  const openRef = useRef(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = true // some browsers only autoplay when this is set directly
    const observer = new IntersectionObserver(([entry]) => {
      if (openRef.current) return
      if (entry.isIntersecting) video.play().catch(() => {})
      else video.pause()
    }, { rootMargin: '100% 0px' })
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  function play() {
    const video = videoRef.current
    if (!video) return
    openRef.current = true
    setOpen(true)
    video.currentTime = 0
    video.muted = false
    video.play().catch(() => {})
  }

  function close() {
    const video = videoRef.current
    openRef.current = false
    setOpen(false)
    if (!video) return
    video.muted = true
    video.play().catch(() => {})
    playRef.current?.focus({ preventScroll: true })
  }

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', onKey)
    const overflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = overflow
    }
  }, [open])

  return (
    <section id="process">
      <div className="reel-top reveal">
        <div className="why-eyebrow"><span className="why-star"><Spark /></span><span>Showreel — 2026</span></div>
        <h2 className="reel-headline">
          <span className="reel-line-light">Let&apos;s</span>{' '}
          <span className="reel-line-bold">GET REEL</span>
        </h2>
      </div>

      <div className="reel-stage">
        <div
          className={open ? 'reel-player is-open' : 'reel-player'}
          onClick={open ? close : undefined}
          {...(open ? { role: 'dialog', 'aria-modal': true, 'aria-label': 'Showreel' } : {})}
        >
          <video
            ref={videoRef}
            className="reel-stage-video"
            poster="/folde-reel-2026-v3-poster.jpg"
            controls={open}
            loop
            playsInline
            preload="none"
            onClick={(e) => { if (open) e.stopPropagation() }}
            onWaiting={() => setWaiting(true)}
            onPlaying={() => setWaiting(false)}
          >
            <source src="/folde-reel-2026-v3-phone.mp4" type="video/mp4" media="(max-width: 768px)" />
            <source src="/folde-reel-2026-v3.mp4" type="video/mp4" />
          </video>
          {open && waiting && <span className="reel-loading" role="status">Loading</span>}
          {open && (
            <button ref={closeRef} className="reel-lightbox-close" onClick={close}>
              <svg width="14" height="14" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              Close
            </button>
          )}
        </div>
        {!open && <div className="reel-stage-scrim" aria-hidden="true" />}
        <button ref={playRef} className="reel-play-center" onClick={play} aria-label="Play showreel" hidden={open}>
          <div className="reel-play-circle">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
            <span className="reel-play-inner-text">Play Reel</span>
          </div>
        </button>
      </div>
    </section>
  )
}

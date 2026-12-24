'use client'

import { useEffect, useRef, useState } from 'react'

export default function Loader() {
  const [progress, setProgress] = useState(0)
  const [exiting, setExiting] = useState(false)
  const [gone, setGone] = useState(false)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    const duration = 2600
    const start = performance.now()

    const animate = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 2.8)
      setProgress(Math.round(eased * 100))
      if (t < 1) {
        rafRef.current = requestAnimationFrame(animate)
      } else {
        setProgress(100)
        setTimeout(() => {
          setExiting(true)
          setTimeout(() => setGone(true), 800)
        }, 320)
      }
    }
    rafRef.current = requestAnimationFrame(animate)

    // Safety net: never let the loader block the site if the rAF loop stalls
    const failsafe = setTimeout(() => {
      setProgress(100)
      setExiting(true)
      setTimeout(() => setGone(true), 800)
    }, duration + 2000)

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      clearTimeout(failsafe)
    }
  }, [])

  if (gone) return null

  return (
    <div className={`loader${exiting ? ' loader--exit' : ''}`}>
      <div className="loader-track">
        <div className="loader-line" style={{ width: `${progress}%` }} />
        <span className="loader-label" style={{ left: `${progress}%` }}>
          FOLDE STUDIO
        </span>
      </div>

      <div className="loader-panel-wrap">
        <video
          ref={(video) => {
            if (!video) return
            video.muted = true // some browsers only autoplay when this is set directly
            video.play().catch(() => {})
          }}
          className="loader-panel-img"
          src="/loader-panel.mp4"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
      </div>

      <span className="loader-count" aria-hidden="true">
        {String(progress).padStart(2, '0')}
      </span>
    </div>
  )
}

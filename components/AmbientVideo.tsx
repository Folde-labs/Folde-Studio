'use client'

import { useEffect, useRef } from 'react'

/** Silent looping background film. Downloads only as it nears the screen and rests when out of view. */
export default function AmbientVideo({ src, className }: { src: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    video.muted = true // some browsers only autoplay when this is set directly
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {})
      else video.pause()
    }, { rootMargin: '60% 0px' })
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return <video ref={ref} className={className} src={src} muted loop playsInline preload="none" aria-hidden="true" />
}

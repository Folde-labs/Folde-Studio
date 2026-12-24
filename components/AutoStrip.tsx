'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

type Props = { label: string; className?: string; loop?: boolean; children: ReactNode }

/**
 * A row that drifts sideways on its own. `loop` runs endlessly by repeating the row;
 * without it the row travels to the end and back. Swiping still works, and it has a pause button.
 */
export default function AutoStrip({ label, className = '', loop = false, children }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)
  const [moves, setMoves] = useState(loop)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => setMoves(loop || el.scrollWidth > el.clientWidth + 8)
    measure()
    const resize = new ResizeObserver(measure)
    resize.observe(el)
    return () => resize.disconnect()
  }, [loop])

  useEffect(() => {
    const el = ref.current
    if (!el || paused || !moves || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0, last = 0, pos = el.scrollLeft, dir = 1, holdUntil = 0, touching = false, visible = false
    const tick = (now: number) => {
      const dt = Math.min(now - last, 50)
      last = now
      if (visible && !touching && now > holdUntil && !el.matches(':focus-visible')) {
        if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft
        pos += (dir * dt * 55) / 1000
        const max = el.scrollWidth - el.clientWidth
        if (loop) {
          const groups = el.querySelectorAll<HTMLElement>('.auto-strip-group')
          const span = groups[1].offsetLeft - groups[0].offsetLeft
          if (pos >= span) pos -= span
        } else if (pos >= max) { pos = max; dir = -1; holdUntil = now + 1200 }
        else if (pos <= 0) { pos = 0; dir = 1; holdUntil = now + 1200 }
        el.scrollLeft = pos
      }
      frame = requestAnimationFrame(tick)
    }
    const hold = () => { holdUntil = performance.now() + 1800 }
    const down = () => { touching = true }
    const up = () => { touching = false; hold() }
    const onWheel = (e: WheelEvent) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) hold() }
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting })
    seen.observe(el)
    el.addEventListener('touchstart', down, { passive: true })
    el.addEventListener('touchend', up)
    el.addEventListener('touchcancel', up)
    el.addEventListener('wheel', onWheel, { passive: true })
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      seen.disconnect()
      el.removeEventListener('touchstart', down)
      el.removeEventListener('touchend', up)
      el.removeEventListener('touchcancel', up)
      el.removeEventListener('wheel', onWheel)
    }
  }, [paused, moves, loop])

  return (
    <div className="auto-strip">
      <div ref={ref} className={className} role="group" aria-label={label} tabIndex={moves ? 0 : undefined}>
        {loop ? (
          <>
            <div className="auto-strip-group">{children}</div>
            <div className="auto-strip-group" aria-hidden="true">{children}</div>
          </>
        ) : children}
      </div>
      {moves && (
        <button type="button" className="flow-video-toggle flow-video-toggle-compact" onClick={() => setPaused((p) => !p)} aria-label={`${paused ? 'Play' : 'Pause'} ${label}`}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
            {paused ? <path d="M3.500 1.500v11l9-5.500z" /> : <path d="M3 2h3v10H3zM8 2h3v10H8z" />}
          </svg>
        </button>
      )}
    </div>
  )
}

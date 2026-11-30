import { useEffect, useRef } from 'react'
import { state, subscribe, lerp, clamp, prefersReducedMotion } from '../lib/engine'

/*
 * Native vertical scroll drives a horizontal track.
 * The page gets a tall spacer, the track is fixed, and scrollY is mapped
 * to translateX with a little easing. Because the browser still scrolls
 * natively, trackpads, mouse wheels, keyboard, scrollbar and touch all work.
 * Below 768px the site becomes a normal vertical page.
 */
const MQ = '(min-width: 768px)'

export function scrollToPanel(id) {
  const el = document.getElementById(id)
  if (!el) return
  if (state.horizontal) window.scrollTo({ top: el.offsetLeft, behavior: 'instant' })
  else el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
}

export default function HorizontalScroll({ children }) {
  const trackRef = useRef(null)
  const spacerRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    const spacer = spacerRef.current
    const mq = window.matchMedia(MQ)

    const measure = () => {
      state.horizontal = mq.matches
      if (state.horizontal) {
        const max = Math.max(1, track.scrollWidth - window.innerWidth)
        state.scroll.max = max
        spacer.style.height = `${max + window.innerHeight}px`
      } else {
        spacer.style.height = '0px'
        track.style.transform = ''
        state.scroll.max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      }
      state.scroll.target = window.scrollY
    }

    const onScroll = () => { state.scroll.target = window.scrollY }

    // sideways trackpad swipes also move the page
    const onWheel = (e) => {
      if (state.horizontal && Math.abs(e.deltaX) > Math.abs(e.deltaY)) window.scrollBy(0, e.deltaX)
    }
    const onKey = (e) => {
      if (!state.horizontal) return
      if (e.key === 'ArrowRight') window.scrollBy(0, window.innerWidth * 0.6)
      if (e.key === 'ArrowLeft') window.scrollBy(0, -window.innerWidth * 0.6)
    }

    const ro = new ResizeObserver(measure)
    ro.observe(track)
    window.addEventListener('resize', measure)
    mq.addEventListener('change', measure)
    document.fonts?.ready.then(measure)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('keydown', onKey)
    measure()
    state.scroll.current = state.scroll.target

    const unsub = subscribe(() => {
      const s = state.scroll
      s.current = prefersReducedMotion ? s.target : lerp(s.current, s.target, 0.1)
      if (Math.abs(s.current - s.target) < 0.05) s.current = s.target
      s.progress = clamp(s.current / s.max)
      if (state.horizontal) track.style.transform = `translate3d(${-s.current.toFixed(2)}px,0,0)`
    })

    return () => {
      unsub()
      ro.disconnect()
      window.removeEventListener('resize', measure)
      mq.removeEventListener('change', measure)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <>
      <div className="hs-viewport">
        <main className="hs-track" ref={trackRef}>{children}</main>
      </div>
      <div className="hs-spacer" ref={spacerRef} aria-hidden="true" />
    </>
  )
}

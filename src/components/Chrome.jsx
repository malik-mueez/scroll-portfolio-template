import { useEffect, useRef, useState } from 'react'
import { state, subscribe, lerp, isTouch } from '../lib/engine'
import { scrollToPanel } from './HorizontalScroll'
import { PROFILE } from '../data'

/* The wordmark logo: name + accent dot */
export function Wordmark({ className = '' }) {
  return (
    <span className={`wordmark ${className}`}>
      {PROFILE.logo}<span className="wordmark__dot" aria-hidden="true" />
    </span>
  )
}

/* ---------------- Loader ---------------- */
export function Loader({ onDone }) {
  const countRef = useRef(null)
  useEffect(() => {
    const start = performance.now()
    const DURATION = 1600
    let raf
    const tick = (now) => {
      const t = Math.min(1, (now - start) / DURATION)
      countRef.current.textContent = Math.round(100 * (1 - Math.pow(1 - t, 3)))
      if (t < 1) raf = requestAnimationFrame(tick)
      else setTimeout(onDone, 200)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone])
  return (
    <div className="loader" aria-hidden="true">
      <Wordmark className="wordmark--loader" />
      <span className="loader__count" ref={countRef}>0</span>
    </div>
  )
}

/* ---------------- Cursor ---------------- */
export function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  useEffect(() => {
    if (isTouch) return
    document.documentElement.classList.add('has-cursor')
    const r = { x: state.mouse.x, y: state.mouse.y }
    const over = (e) => ring.current.classList.toggle('is-hover', !!e.target.closest('a,button,[data-hover]'))
    document.addEventListener('mouseover', over)
    const unsub = subscribe(() => {
      r.x = lerp(r.x, state.mouse.x, 0.18)
      r.y = lerp(r.y, state.mouse.y, 0.18)
      dot.current.style.transform = `translate3d(${state.mouse.x}px,${state.mouse.y}px,0)`
      ring.current.style.transform = `translate3d(${r.x}px,${r.y}px,0)`
    })
    return () => { unsub(); document.removeEventListener('mouseover', over) }
  }, [])
  if (isTouch) return null
  return (
    <>
      <div className="cursor" ref={dot} />
      <div className="cursor-ring" ref={ring}><div className="cursor-ring__inner" /></div>
    </>
  )
}

/* ---------------- Nav ---------------- */
const LINKS = [
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['about', 'About'],
  ['certificates', 'Certificates'],
  ['contact', 'Contact'],
]

function useClock() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: PROFILE.timezone })
    const tick = () => setTime(fmt.format(new Date()))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return time
}

function Clock() {
  const time = useClock()
  return <span className="mono muted nav__time">{PROFILE.timeLabel} {time}</span>
}

export function Nav() {
  const go = (id) => (e) => { e.preventDefault(); scrollToPanel(id) }
  return (
    <nav className="nav">
      <a href="#home" className="logo" aria-label={`${PROFILE.fullName} — home`} onClick={go('home')}><Wordmark /></a>
      <div className="nav__links mono">
        {LINKS.map(([id, label]) => (
          <a key={id} href={`#${id}`} className="roll" onClick={go(id)}>
            <span data-text={label}>{label}</span>
          </a>
        ))}
      </div>
      <Clock />
    </nav>
  )
}

/* ---------------- HUD: section name + progress ---------------- */
export function Hud() {
  const bar = useRef(null)
  const label = useRef(null)
  useEffect(() => {
    let lastName = ''
    const panels = [...document.querySelectorAll('[data-panel]')]
    const unsub = subscribe(() => {
      if (!state.horizontal) return
      bar.current.style.transform = `scaleX(${state.scroll.progress})`
      const mid = state.scroll.current + window.innerWidth * 0.5
      let name = panels[0]?.dataset.panel
      for (const p of panels) if (p.offsetLeft <= mid) name = p.dataset.panel
      if (name !== lastName) { label.current.textContent = name; lastName = name }
    })
    return unsub
  }, [])
  return (
    <div className="hud mono" aria-hidden="true">
      <span ref={label} />
      <div className="hud__bar"><i ref={bar} /></div>
      <span className="hud__hint">Scroll <i /></span>
    </div>
  )
}

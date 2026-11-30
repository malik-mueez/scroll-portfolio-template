import { useEffect, useRef } from 'react'
import { subscribe, prefersReducedMotion } from '../lib/engine'

const FG = '#ece8e1'
const ACC = '#ff5a1f'

const ART = {
  flow(x, w, h, t) {
    x.strokeStyle = FG
    x.globalAlpha = 0.45
    for (let i = 0; i < 46; i++) {
      let px = (i * 53) % w, py = (i * 97) % h
      x.beginPath(); x.moveTo(px, py)
      for (let s = 0; s < 40; s++) {
        const a = Math.sin(px * 0.008 + t * 0.6) + Math.cos(py * 0.009 - t * 0.4)
        px += Math.cos(a * 2) * 5; py += Math.sin(a * 2) * 5
        x.lineTo(px, py)
      }
      x.stroke()
    }
  },
  rings(x, w, h, t) {
    x.globalAlpha = 0.7
    for (let i = 1; i < 14; i++) {
      x.beginPath()
      x.ellipse(w / 2, h / 2, i * w * 0.035, i * w * 0.035 * (0.35 + 0.25 * Math.sin(t + i * 0.3)), t * 0.3 + i * 0.12, 0, Math.PI * 2)
      x.strokeStyle = i % 4 === 0 ? ACC : FG
      x.stroke()
    }
  },
  dots(x, w, h, t) {
    const g = Math.max(14, w / 18)
    for (let yy = g; yy < h; yy += g) for (let xx = g; xx < w; xx += g) {
      const d = Math.hypot(xx - w / 2, yy - h / 2)
      const r = (g / 18) * (1 + 3.2 * (0.5 + 0.5 * Math.sin(d * 0.03 - t * 2)))
      x.globalAlpha = 0.8
      x.beginPath(); x.arc(xx, yy, r, 0, Math.PI * 2)
      x.fillStyle = r > (g / 18) * 3.6 ? ACC : FG
      x.fill()
    }
  },
  waves(x, w, h, t) {
    x.strokeStyle = FG
    for (let j = 0; j < 22; j++) {
      x.beginPath()
      for (let xx = 0; xx <= w; xx += 6) {
        const yy = h * 0.12 + j * h * 0.035 + Math.sin(xx * 0.02 + t * 1.4 + j * 0.35) * 14 * Math.sin(t * 0.5 + j * 0.2)
        xx === 0 ? x.moveTo(xx, yy) : x.lineTo(xx, yy)
      }
      x.globalAlpha = 0.25 + j / 40
      x.stroke()
    }
  },
}

/* Small generative art — only draws while it's on screen */
export default function LabCanvas({ art }) {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    let visible = false
    const size = () => {
      const r = cv.getBoundingClientRect()
      cv.width = r.width * 1.25
      cv.height = r.height * 1.25
    }
    const ro = new ResizeObserver(size)
    ro.observe(cv)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { rootMargin: '0px 200px' })
    io.observe(cv)
    const draw = (t) => {
      ctx.clearRect(0, 0, cv.width, cv.height)
      ctx.lineWidth = 1
      ART[art](ctx, cv.width, cv.height, t)
      ctx.globalAlpha = 1
    }
    size()
    draw(2)
    const unsub = prefersReducedMotion ? () => {} : subscribe((t) => { if (visible) draw(t) })
    return () => { unsub(); ro.disconnect(); io.disconnect() }
  }, [art])
  return <canvas ref={ref} aria-hidden="true" />
}

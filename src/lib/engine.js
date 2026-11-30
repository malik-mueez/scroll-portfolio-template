/*
 * One shared animation loop + shared state.
 * Every animated component subscribes here instead of running its own
 * requestAnimationFrame, and writes to the DOM through refs — React never
 * re-renders while you scroll, which keeps the site at 60fps.
 */

export const lerp = (a, b, t) => a + (b - a) * t
export const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v))
export const hexToRgb = (h) => {
  const n = parseInt(h.slice(1), 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

export const prefersReducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const isTouch =
  typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches

export const ACCENT = '#ff5a1f'

export const state = {
  mouse: { x: typeof window !== 'undefined' ? innerWidth / 2 : 0, y: typeof window !== 'undefined' ? innerHeight / 2 : 0 },
  scroll: { current: 0, target: 0, max: 1, progress: 0 }, // horizontal (or vertical on mobile) scroll
  horizontal: true,
  tint: { target: hexToRgb(ACCENT), current: hexToRgb(ACCENT) },
  hover: { target: 0, current: 0 },
  loaded: false,
}

export function setTint(hex) {
  state.tint.target = hexToRgb(hex || ACCENT)
  state.hover.target = hex ? 1 : 0
}

const subs = new Set()
let raf = 0
let last = 0

function frame(now) {
  const dt = Math.min(64, now - (last || now))
  last = now
  const t = now / 1000
  // shared easing
  for (let i = 0; i < 3; i++) state.tint.current[i] = lerp(state.tint.current[i], state.tint.target[i], 0.05)
  state.hover.current = lerp(state.hover.current, state.hover.target, 0.06)
  subs.forEach((fn) => fn(t, dt))
  raf = requestAnimationFrame(frame)
}

export function subscribe(fn) {
  subs.add(fn)
  if (!raf) raf = requestAnimationFrame(frame)
  return () => {
    subs.delete(fn)
    if (!subs.size) {
      cancelAnimationFrame(raf)
      raf = 0
    }
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener(
    'mousemove',
    (e) => {
      state.mouse.x = e.clientX
      state.mouse.y = e.clientY
    },
    { passive: true },
  )
}

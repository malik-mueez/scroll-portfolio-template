import { useEffect, useRef, useState } from 'react'
import { state, subscribe, lerp, prefersReducedMotion } from '../lib/engine'

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`

const FRAG = `
precision mediump float;
uniform vec2 uRes; uniform float uTime; uniform vec2 uMouse;
uniform float uScroll; uniform float uHover; uniform vec3 uTint;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f*f*(3. - 2.*f);
  return mix(mix(hash(i), hash(i + vec2(1,0)), u.x), mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), u.x), u.y);
}
float fbm(vec2 p){ float v = 0., a = .5; for(int i = 0; i < 5; i++){ v += a*noise(p); p *= 2.02; a *= .5; } return v; }

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  float asp = uRes.x / uRes.y;
  vec2 p = (uv - .5) * vec2(asp, 1.);
  vec2 m = (uMouse - .5) * vec2(asp, 1.);
  float t = uTime * .05;

  float d = length(p - m);
  p += (p - m) * .25 * exp(-d * 2.5);   // mouse lens
  p.x += uScroll * 1.2;                  // drift with horizontal scroll

  vec2 q = vec2(fbm(p*1.5 + t), fbm(p*1.5 - t + 5.2));
  vec2 r = vec2(fbm(p*1.5 + q*2. + vec2(1.7, 9.2) + t*1.3), fbm(p*1.5 + q*2. + vec2(8.3, 2.8) - t));
  float f = fbm(p*1.5 + r*2.);

  vec3 col = mix(vec3(.035, .035, .045), vec3(.10, .07, .06), clamp(f*f*2., 0., 1.));
  col = mix(col, uTint * .9, clamp(pow(length(q), 3.2) * (.55 + .35*uHover), 0., 1.));
  col += uTint * .18 * exp(-d * 3.5) * (.5 + uHover);

  float c = abs(fract(f*9. - t*3.) - .5);             // contour lines
  col += (1. - smoothstep(0., .025, c)) * .035;

  col *= 1. - .55 * length(uv - .5);                 // vignette
  col += (hash(gl_FragCoord.xy + fract(uTime)) - .5) * .045; // grain
  gl_FragColor = vec4(col, 1.);
}`

export default function ShaderBackground() {
  const ref = useRef(null)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    const canvas = ref.current
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' })
    if (!gl) { setFallback(true); return }

    const compile = (type, src) => {
      const s = gl.createShader(type)
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null
    }
    const v = compile(gl.VERTEX_SHADER, VERT)
    const f = compile(gl.FRAGMENT_SHADER, FRAG)
    if (!v || !f) { setFallback(true); return }
    const prog = gl.createProgram()
    gl.attachShader(prog, v); gl.attachShader(prog, f); gl.linkProgram(prog); gl.useProgram(prog)

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'p')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const U = {}
    ;['uRes', 'uTime', 'uMouse', 'uScroll', 'uHover', 'uTint'].forEach((n) => (U[n] = gl.getUniformLocation(prog, n)))

    // Render below native resolution — the noise is soft, nobody can tell, and it's ~3x cheaper.
    const resize = () => {
      const scale = Math.min(window.devicePixelRatio, 1.5) * (window.innerWidth < 768 ? 0.5 : 0.7)
      canvas.width = Math.round(window.innerWidth * scale)
      canvas.height = Math.round(window.innerHeight * scale)
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    resize()
    window.addEventListener('resize', resize)

    const m = { x: 0.5, y: 0.5 }
    let scroll = 0
    const unsub = subscribe((t) => {
      m.x = lerp(m.x, state.mouse.x / window.innerWidth, 0.05)
      m.y = lerp(m.y, 1 - state.mouse.y / window.innerHeight, 0.05)
      scroll = lerp(scroll, state.scroll.progress, 0.08)
      const tint = state.tint.current
      gl.uniform2f(U.uRes, canvas.width, canvas.height)
      gl.uniform1f(U.uTime, prefersReducedMotion ? 20 : t)
      gl.uniform2f(U.uMouse, m.x, m.y)
      gl.uniform1f(U.uScroll, scroll)
      gl.uniform1f(U.uHover, state.hover.current)
      gl.uniform3f(U.uTint, tint[0], tint[1], tint[2])
      gl.drawArrays(gl.TRIANGLES, 0, 6)
    })

    return () => { unsub(); window.removeEventListener('resize', resize) }
  }, [])

  return <canvas ref={ref} className={`gl${fallback ? ' gl--fallback' : ''}`} aria-hidden="true" />
}

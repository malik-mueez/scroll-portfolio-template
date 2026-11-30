import { useEffect, useRef } from 'react'
import { state, subscribe, clamp, setTint } from '../lib/engine'
import { scrollToPanel } from './HorizontalScroll'
import LabCanvas from './LabCanvas'
import { PROFILE, SOCIALS, SKILLS, ABOUT, EXPERIENCE, PROJECTS, CERTIFICATES, EDUCATION } from '../data'

/* Splits text into masked letters for the intro animation */
let charIndex = 0
function Split({ text }) {
  return [...text].map((ch, i) => (
    <span key={i} className="char" style={{ '--i': charIndex++ }}>{ch === ' ' ? ' ' : ch}</span>
  ))
}

function Label({ n, title, right }) {
  return (
    <div className="panel__label mono muted">
      <span>({n}) {title}</span>
      {right && <span>{right}</span>}
    </div>
  )
}

/* ---------------- 1. Hero ---------------- */
export function Hero() {
  charIndex = 0
  return (
    <section className="panel hero" id="home" data-panel="Home">
      <div className="hero__eyebrow mono muted"><span className="dot" /> Currently — {PROFILE.current}</div>
      <h1 aria-label={PROFILE.fullName}>
        <span className="line" aria-hidden="true"><Split text={PROFILE.firstName} /></span>
        <span className="line line--indent" aria-hidden="true"><Split text={PROFILE.lastName} /><em className="char" style={{ '--i': charIndex++ }}>.</em></span>
      </h1>
      <div className="hero__bottom">
        <p><strong>{PROFILE.role}</strong> {PROFILE.intro}</p>
        <p>Based in <strong>{PROFILE.city}</strong>.<br />{PROFILE.sub}</p>
      </div>
    </section>
  )
}

/* ---------------- 2. Skills ---------------- */
export function Skills() {
  const list = [...SKILLS, ...SKILLS]
  return (
    <section className="panel skills" id="skills" data-panel="Skills">
      <Label n="01" title="Toolkit" />
      <div className="skills__window">
        <div className="skills__list">
          {list.map((s, i) => <span key={i} aria-hidden={i >= SKILLS.length}>{s}</span>)}
        </div>
      </div>
    </section>
  )
}

/* ---------------- 3. About ---------------- */
function Counter({ value, suffix }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const step = (now) => {
        const t = Math.min(1, (now - start) / 1600)
        el.textContent = Math.round(value * (1 - Math.pow(1 - t, 4))) + (t === 1 ? suffix : '')
        if (t < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [value, suffix])
  return <b ref={ref}>0</b>
}

export function About() {
  const textRef = useRef(null)
  useEffect(() => {
    const el = textRef.current
    const words = [...el.querySelectorAll('.w')]
    let lastN = -1
    return subscribe(() => {
      const r = el.getBoundingClientRect()
      const p = state.horizontal
        ? clamp((window.innerWidth * 0.95 - r.left) / (r.width * 1.1))
        : clamp((window.innerHeight * 0.9 - r.top) / (r.height + window.innerHeight * 0.3))
      const n = Math.floor(p * words.length * 1.05)
      if (n === lastN) return
      lastN = n
      words.forEach((w, i) => w.classList.toggle('on', i < n))
    })
  }, [])

  let k = 0
  return (
    <section className="panel about" id="about" data-panel="About">
      <Label n="02" title="About" right="Who I am" />
      <p className="about__text" ref={textRef}>
        {ABOUT.text.map(([chunk, hl], i) => (
          <span key={i} className={hl ? 'hl' : undefined}>
            {chunk.split(/(\s+)/).map((w) => (w.trim() ? <span key={k++} className="w">{w}</span> : w))}
          </span>
        ))}
      </p>
      <div className="stats">
        {ABOUT.stats.map((s) => (
          <div className="stat" key={s.label}>
            <Counter value={s.value} suffix={s.suffix} />
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ---------------- 4. Experience ---------------- */
export function Experience() {
  return (
    <section className="panel experience" id="experience" data-panel="Experience">
      <Label n="03" title="Experience" right="2018 — Present" />
      <div className="cards">
        {EXPERIENCE.map((x, i) => (
          <article
            key={x.company}
            className="xp"
            style={{ '--pa': x.colors[0], '--pb': x.colors[1] }}
            onMouseEnter={() => setTint(x.colors[0])}
            onMouseLeave={() => setTint(null)}
          >
            <div className="xp__glow" />
            <div className="xp__top mono muted">
              <span>{x.years}</span>
              {x.current && <span className="xp__now"><span className="dot" />Current</span>}
            </div>
            <div className="xp__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</div>
            <div>
              <h3 className="xp__company">{x.company}</h3>
              <p className="xp__role">{x.role}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ---------------- 5. Projects ---------------- */
function ProjectCard({ p, i }) {
  const Tag = p.href ? 'a' : 'div'
  const link = p.href ? { href: p.href, target: '_blank', rel: 'noreferrer' } : {}
  return (
    <Tag
      className="proj"
      style={{ '--pa': p.colors[0], '--pb': p.colors[1] }}
      onMouseEnter={() => setTint(p.colors[0])}
      onMouseLeave={() => setTint(null)}
      {...link}
    >
      <div className="proj__window">
        <div className="proj__bar mono" aria-hidden="true">
          <i /><i /><i />
          <span>{p.url || p.title.toLowerCase().replace(/\s+/g, '-') + '.app'}</span>
        </div>
        <div className="proj__cover">
          <div className="proj__mesh" />
          <LabCanvas art={p.art} />
          <span className="proj__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
        </div>
      </div>
      <div className="proj__body">
        <div className="proj__meta mono muted">
          <span>{p.type}</span>
          <span>{p.year}</span>
        </div>
        <h3 className="proj__title">
          {p.title}
          {p.href && <span className="proj__arrow" aria-hidden="true">↗</span>}
        </h3>
        <p className="proj__desc">{p.description}</p>
        <ul className="proj__tags mono" aria-label="Built with">
          {p.tags.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>
    </Tag>
  )
}

export function Projects() {
  return (
    <section className="panel projects" id="projects" data-panel="Projects">
      <Label n="04" title="Selected work" right={`${String(PROJECTS.length).padStart(2, '0')} projects`} />
      <div className="cards">
        {PROJECTS.map((p, i) => <ProjectCard key={p.title} p={p} i={i} />)}
      </div>
    </section>
  )
}

/* ---------------- 6. Certificates ---------------- */
export function Certificates() {
  return (
    <section className="panel certificates" id="certificates" data-panel="Certificates">
      <Label n="05" title="Certifications" right="Always learning" />
      <div className="cards">
        {CERTIFICATES.map((c) => (
          <div className="cert" key={c.title}>
            <LabCanvas art={c.art} />
            <div className="cert__meta"><span>{c.title}</span><span className="muted">{c.issuer}</span></div>
          </div>
        ))}
      </div>
      <p className="edu"><span className="mono muted">Education</span>{EDUCATION}</p>
    </section>
  )
}

/* ---------------- 7. Contact ---------------- */
export function Contact() {
  return (
    <section className="panel contact" id="contact" data-panel="Contact">
      <Label n="06" title="Contact" right="Let's talk" />
      <h2 className="contact__big">Let's build<br />something <em>together</em>.</h2>
      <div className="contact__row">
        <a className="btn" href={`mailto:${PROFILE.email}`}><span>Send me an email</span><span>↗</span></a>
        <div className="socials mono">
          <a className="underline" href={`mailto:${PROFILE.email}`}>Email</a>
          <a className="underline" href={`tel:${PROFILE.phone}`}>{PROFILE.phoneLabel}</a>
          {SOCIALS.map((s) => (
            <a key={s.label} className="underline" href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
          ))}
        </div>
      </div>
      <div className="contact__foot mono muted">
        <span>© {new Date().getFullYear()} {PROFILE.fullName}</span>
        <a href="#home" className="underline" onClick={(e) => { e.preventDefault(); scrollToPanel('home') }}>Back to start ←</a>
      </div>
    </section>
  )
}

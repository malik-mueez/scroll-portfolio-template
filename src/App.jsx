import { useCallback, useEffect, useState } from 'react'
import ShaderBackground from './components/ShaderBackground'
import HorizontalScroll from './components/HorizontalScroll'
import { Loader, Cursor, Nav, Hud } from './components/Chrome'
import { Hero, Skills, About, Experience, Projects, Certificates, Contact } from './components/Sections'

export default function App() {
  const [showLoader, setShowLoader] = useState(true)

  useEffect(() => {
    document.documentElement.classList.add('loading')
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }, [])

  const done = useCallback(() => {
    const root = document.documentElement
    root.classList.add('loaded')
    root.classList.remove('loading')
    setTimeout(() => setShowLoader(false), 1200) // remove after slide-out
  }, [])

  return (
    <>
      <ShaderBackground />
      {showLoader && <Loader onDone={done} />}
      <Cursor />
      <Nav />
      <HorizontalScroll>
        <Hero />
        <Skills />
        <About />
        <Experience />
        <Projects />
        <Certificates />
        <Contact />
      </HorizontalScroll>
      <Hud />
    </>
  )
}

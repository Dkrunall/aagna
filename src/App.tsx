import { useEffect, useMemo } from 'react'
import { initSmoothScroll, scrollToSection } from './utils/scroll'
import { magnetic } from './utils/animations'
import Cursor from './components/Cursor'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import SvgLine from './components/SvgLine'
import Blobs from './components/Blobs'
import PageTransition from './components/PageTransition'
import Header from './components/Header'
import BluePatches from './components/BluePatches'
import FloralDecor from './components/FloralDecor'
import Services from './components/Services'
import Process from './components/Process'

export default function App() {
  const minimal = useMemo(() => {
    const nofancy = new URLSearchParams(window.location.search).get('nofancy') || ''
    return ['1', 'true', 'yes'].includes(nofancy.toLowerCase())
  }, [])
  useEffect(() => {
    if (!minimal) {
      initSmoothScroll()
      document.querySelectorAll('.magnetic').forEach(el => magnetic(el as HTMLElement))
    }
  }, [])

  const scrollToWork = () => scrollToSection('work')

  return (
    <div className={minimal ? 'text-neutral-200' : ''}>
      <Header minimal={minimal} />
      {minimal && <FloralDecor />}
      {!minimal && (
        <>
          <svg width="0" height="0" style={{ position: 'absolute' }}>
            <filter id="distort">
              <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="2" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="6" />
            </filter>
          </svg>
          <Cursor />
          <Blobs />
          <PageTransition />
          <SvgLine />
        </>
      )}
      <Hero onViewWork={scrollToWork} minimal={minimal} />
      <About minimal={minimal} />
      <Services minimal={minimal} />
      <Projects minimal={minimal} />
      <Process minimal={minimal} />
      <Contact minimal={minimal} />
      <Footer />
    </div>
  )
}
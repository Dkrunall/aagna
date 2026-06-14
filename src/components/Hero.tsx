import { useEffect, useRef } from 'react'
import { fadeUp } from '../utils/animations'
import { scrollToSection } from '../utils/scroll'
import { HeroScene } from '../utils/webgl/HeroScene'

export default function Hero({ onViewWork, minimal = false }: { onViewWork: () => void, minimal?: boolean }) {
  const canvasRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const badge = document.querySelector('#badge')!
    const h1 = document.querySelector('#title')!
    const sub = document.querySelector('#subtitle')!
    const ctas = document.querySelector('#ctas')!
    const location = document.querySelector('#location')!
    
    fadeUp(badge, 0)
    fadeUp(h1, 0.1)
    fadeUp(sub, 0.2)
    fadeUp(ctas, 0.3)
    fadeUp(location, 0.4)

    if (minimal) return
    const scene = new HeroScene(canvasRef.current!)
    return () => scene.destroy()
  }, [minimal])

  return (
    <section id="hero" className="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-20 sm:pt-24 pb-12">
      {/* Subtle Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.6) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.6) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px'
        }}
      />

      {/* Background Gradient & Glows */}
      <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-primary/10 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[180px] pointer-events-none" />

      {!minimal && <div ref={canvasRef} className="absolute inset-0 -z-10 opacity-60" />}

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center gap-8 sm:gap-10 relative z-10 py-8">
        {/* Availability Badge */}
        <div id="badge" className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-card text-xs sm:text-sm font-semibold text-primary-glow animate-float">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          Open to new opportunities
        </div>

        {/* Main Title */}
        <h1 id="title" className="w-full font-bold tracking-tight font-display">
          <span className="block text-white text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl mb-2 sm:mb-4">Creative</span>
          <span className="text-gradient text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">Web Developer</span>
        </h1>

        {/* Subtitle */}
        <p id="subtitle" className="text-sm sm:text-base md:text-lg lg:text-xl text-neutral-400 max-w-2xl leading-relaxed px-4">
          Creative developer specializing in building responsive business websites, custom web applications, and interactive CMS layouts using <span className="text-white font-medium">WordPress, PHP, JavaScript, and MySQL</span>.
        </p>

        {/* CTA Buttons */}
        <div id="ctas" className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-2 w-full sm:w-auto px-4 sm:px-0 justify-center">
          <button className="btn-primary group w-full sm:w-auto" onClick={onViewWork}>
            <span className="flex items-center justify-center gap-2">
              View My Work
              <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </span>
          </button>
          <button
            className="btn-outline group w-full sm:w-auto"
            onClick={() => scrollToSection('contact')}
          >
            <span className="flex items-center justify-center gap-2">
              Contact Me
              <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            </span>
          </button>
        </div>

        {/* Location Info */}
        <div id="location" className="mt-6 sm:mt-8 flex flex-wrap justify-center items-center gap-3 sm:gap-4 md:gap-8 text-neutral-500 text-xs sm:text-sm font-semibold px-4">
          <span>Mumbai, India</span>
          <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-neutral-700" />
          <span>Remote Friendly</span>
        </div>
      </div>
    </section>
  )
}
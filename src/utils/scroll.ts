import Lenis from '@studio-freight/lenis'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { gsap } from 'gsap'

gsap.registerPlugin(ScrollTrigger)

let lenis: Lenis | null = null

// Detect touch-only devices (no mouse) — disable Lenis on them
const isTouchOnly = () =>
  window.matchMedia('(pointer: coarse) and (hover: none)').matches

export const initSmoothScroll = () => {
  if (lenis) return lenis

  // On pure touch devices, native scroll is better than Lenis
  if (isTouchOnly()) return null

  lenis = new Lenis({
    duration: 1.2,         // replaces deprecated `smooth: true`
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    touchMultiplier: 0,    // disable touch — let browser handle it natively
    wheelMultiplier: 1,
  })

  // Connect Lenis to GSAP ScrollTrigger so animations fire at correct positions
  lenis.on('scroll', ScrollTrigger.update)

  gsap.ticker.add((time) => {
    lenis!.raf(time * 1000)
  })
  gsap.ticker.lagSmoothing(0)

  return lenis
}

/**
 * Scroll to a section by its element ID, offset by the fixed header height.
 * Works with both Lenis (desktop) and native scroll (mobile).
 */
export const scrollToSection = (id: string) => {
  const el = document.getElementById(id)
  if (!el) return

  if (lenis) {
    lenis.scrollTo(el, { offset: -80, duration: 1.2 })
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY - 80
    window.scrollTo({ top, behavior: 'smooth' })
  }
}
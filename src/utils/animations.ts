import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const fadeUp = (target: gsap.TweenTarget, delay = 0) => {
  return gsap.from(target, { y: 24, opacity: 0, duration: 1, ease: 'power3.out', delay })
}

export const revealOnScroll = (selector: string) => {
  const items = document.querySelectorAll(selector)
  items.forEach(item => {
    gsap.from(item, {
      y: 24,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: item, start: 'top 80%' }
    })
  })
}

export const magnetic = (el: HTMLElement) => {
  const strength = 32
  el.addEventListener('mousemove', e => {
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    gsap.to(el, { x: x / strength, y: y / strength, duration: 0.4, ease: 'power3.out' })
  })
  el.addEventListener('mouseleave', () => {
    gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'power3.out' })
  })
}

export const triggerTransition = () => {
  const el = document.getElementById('page-transition')
  if (!el) return
  gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'power2.out', yoyo: true, repeat: 1 })
}

export const tiltCard = (el: HTMLElement) => {
  const max = 12
  el.addEventListener('mousemove', e => {
    const rect = el.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1
    gsap.to(el, { rotateX: -y * max, rotateY: x * max, transformPerspective: 600, scale: 1.03, duration: 0.4 })
  })
  el.addEventListener('mouseleave', () => {
    gsap.to(el, { rotateX: 0, rotateY: 0, scale: 1, duration: 0.6 })
  })
}
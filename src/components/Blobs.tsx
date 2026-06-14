import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function Blobs() {
  const b1 = useRef<HTMLDivElement>(null)
  const b2 = useRef<HTMLDivElement>(null)
  const b3 = useRef<HTMLDivElement>(null)
  useEffect(() => {
    gsap.to(b1.current!, { x: 60, y: -40, duration: 8, yoyo: true, repeat: -1, ease: 'sine.inOut' })
    gsap.to(b2.current!, { x: -40, y: 70, duration: 10, yoyo: true, repeat: -1, ease: 'sine.inOut' })
    gsap.to(b3.current!, { x: 40, y: 40, duration: 12, yoyo: true, repeat: -1, ease: 'sine.inOut' })
  }, [])
  return (
    <div className="pointer-events-none fixed inset-0 -z-20">
      <div ref={b1} className="absolute top-10 left-10 w-64 h-64 rounded-full blur-3xl bg-neon-pink/20" />
      <div ref={b2} className="absolute bottom-20 right-20 w-72 h-72 rounded-full blur-3xl bg-neon-blue/20" />
      <div ref={b3} className="absolute top-1/2 left-1/3 w-56 h-56 rounded-full blur-3xl bg-neon-purple/20" />
    </div>
  )
}
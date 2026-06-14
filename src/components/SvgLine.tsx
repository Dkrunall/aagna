import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function SvgLine() {
  const ref = useRef<SVGPathElement>(null)
  useEffect(() => {
    const path = ref.current!
    const length = path.getTotalLength()
    path.style.strokeDasharray = `${length}`
    path.style.strokeDashoffset = `${length}`
    gsap.to(path, { strokeDashoffset: 0, duration: 2, ease: 'power2.out', repeat: 0 })
  }, [])
  return (
    <svg className="absolute inset-x-0 top-0" width="100%" height="120" viewBox="0 0 1200 120" fill="none">
      <path ref={ref} d="M0 60 Q 300 0 600 60 T 1200 60" stroke="url(#grad)" strokeWidth="2" />
      <defs>
        <linearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ff3cac" />
          <stop offset="50%" stopColor="#7b2fff" />
          <stop offset="100%" stopColor="#2b86c5" />
        </linearGradient>
      </defs>
    </svg>
  )
}
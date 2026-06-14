import React from 'react'

export default function FloralDecor() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(248,201,212,0.35), transparent 60%)' }} />
      <div className="absolute -top-16 right-0 w-72 h-72 rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(230,214,255,0.35), transparent 60%)' }} />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[36rem] h-[20rem] rounded-[3rem] blur-3xl" style={{ background: 'linear-gradient(135deg, rgba(214,236,255,0.35), rgba(248,201,212,0.25))' }} />
    </div>
  )
}
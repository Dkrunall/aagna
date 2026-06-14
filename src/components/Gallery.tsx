import React, { useState } from 'react'

const imgs = [
  'https://images.unsplash.com/photo-1519681393784-9d34eafccef9?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1520972370213-5f7f7ba8cbf4?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1511497584788-876760111969?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1517816743773-6e0fd518b4a6?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1517503732650-8e86a1e8b7bb?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1519567241046-7f0fd3f85668?q=80&w=1200&auto=format&fit=crop'
]

export default function Gallery({ minimal = false }: { minimal?: boolean }) {
  const [active, setActive] = useState<string | null>(null)
  return (
    <section className={minimal ? '' : ''}>
      <div className="container mx-auto px-6 py-24">
        <h2 className="text-3xl font-semibold mb-8">Gallery</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {imgs.map(src => (
            <button key={src} className={(minimal ? 'border border-neutral-800' : 'card-fem border') + ' rounded-2xl overflow-hidden relative group'} onClick={() => setActive(src)}>
              <img src={src} alt="Gallery item" className="w-full h-40 md:h-48 object-cover" />
              <div className="absolute top-2 right-2 p-2 rounded-full bg-black/40 text-white opacity-0 group-hover:opacity-100 transition">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
              </div>
            </button>
          ))}
        </div>
      </div>
      {active && (
        <div className="lightbox-backdrop" onClick={() => setActive(null)}>
          <img src={active} alt="Large" className="lightbox-img" />
        </div>
      )}
    </section>
  )
}
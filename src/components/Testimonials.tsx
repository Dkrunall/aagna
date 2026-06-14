export default function Testimonials({ minimal = false }: { minimal?: boolean }) {
  const testimonials = [
    {
      name: 'Priya Patel',
      role: 'Founder, Bloom Studio',
      quote: 'Working with Aagna was an absolute pleasure. Her attention to detail in implementing our brand guidelines and crafting smooth animations exceeded our expectations.',
      avatarBg: 'from-pink-500 to-rose-500'
    },
    {
      name: 'Aisha Shah',
      role: 'Creative Director, Pyxis Studio',
      quote: 'Aagna is that rare developer who possesses both strong technical capabilities and an eye for great design. The custom grids and smooth scroll she implemented are flawless.',
      avatarBg: 'from-purple-500 to-indigo-500'
    },
    {
      name: 'Meera Nair',
      role: 'Curator, Golden Hour Project',
      quote: 'Reliable delivery, neat component structuring, and outstanding communication. The platform she delivered was fast, responsive, and fully optimized.',
      avatarBg: 'from-cyan-500 to-blue-500'
    }
  ]

  return (
    <section id="testimonials" className="py-20 sm:py-24 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-10 w-72 h-72 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-12 lg:mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary-glow text-xs font-semibold uppercase tracking-wider mb-4">
            Testimonials
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-white mb-3">
            Client Feedback
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base max-w-xl mx-auto">
            What clients say about collaborating to build high-quality web experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map(t => (
            <div
              key={t.name}
              className="glass-card rounded-3xl p-6 lg:p-8 hover:border-primary/20 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Five Stars */}
                <div className="flex items-center gap-1 text-yellow-400 mb-6">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </div>

                <p className="text-neutral-300 text-sm sm:text-base leading-relaxed italic mb-8">
                  {`“${t.quote}”`}
                </p>
              </div>

              <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.avatarBg} flex items-center justify-center text-white text-xs font-bold font-display shadow-sm uppercase shrink-0`}>
                  {t.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-primary-glow transition-colors">
                    {t.name}
                  </h4>
                  <p className="text-xs text-neutral-500">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
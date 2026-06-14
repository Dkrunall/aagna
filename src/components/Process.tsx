export default function Process({ minimal = false }: { minimal?: boolean }) {
  const steps = [
    {
      k: '01',
      t: 'Discovery',
      d: 'Aligning on goals, target audience, scope, and visual identity to lay a solid foundation.',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
      )
    },
    {
      k: '02',
      t: 'Design',
      d: 'Drafting high-fidelity UI designs and planning the motion choreographies and custom micro-interactions.',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
      )
    },
    {
      k: '03',
      t: 'Build',
      d: 'Developing clean components, implementing fluid animations, and carrying out performance tuning.',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6"/>
          <polyline points="8 6 2 12 8 18"/>
        </svg>
      )
    },
    {
      k: '04',
      t: 'Launch',
      d: 'Rigorous accessibility testing, browser optimization, deployment to production, and handover.',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
          <polyline points="22 4 12 14.01 9 11.01"/>
        </svg>
      )
    },
  ]

  return (
    <section id="process" className="py-20 sm:py-24 relative overflow-hidden">
      {/* Background Decorative Lines */}
      <div className="absolute top-1/2 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none hidden lg:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-12 lg:mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent-glow text-xs font-semibold uppercase tracking-wider mb-4">
            Workflow
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-white mb-3">
            Development Process
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base max-w-xl mx-auto">
            A structured, collaborative roadmap to take your project from an initial concept to a flawless launch.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">
          {steps.map((s, idx) => (
            <div
              key={s.k}
              className="glass-card rounded-3xl p-6 hover:border-primary/20 hover:-translate-y-1 transition-all duration-300 relative group flex flex-col justify-between"
            >
              {/* Step number badge */}
              <div className="absolute top-6 right-6 text-4xl font-extrabold font-display text-white/5 group-hover:text-primary/10 transition-colors select-none">
                {s.k}
              </div>

              <div>
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:text-primary-glow group-hover:bg-primary/10 group-hover:border-primary/20 transition-all duration-300 mb-6 shrink-0">
                  {s.icon}
                </div>
                <h4 className="text-lg font-bold text-white mb-2 group-hover:text-primary-glow transition-colors">
                  {s.t}
                </h4>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  {s.d}
                </p>
              </div>

              {/* Visual timeline connector arrow on large screen */}
              {idx < 3 && (
                <div className="hidden lg:block absolute top-[52px] -right-4 translate-x-1/2 z-20 text-white/20 group-hover:text-primary-glow transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
export default function Capabilities({ minimal = false }: { minimal?: boolean }) {
  const items = [
    {
      t: 'Responsive Design',
      d: 'Designing and coding mobile-first layouts using HTML5 and CSS3 (Flexbox/Grid), ensuring a seamless and accessible user experience across all device screen sizes.',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
          <line x1="8" y1="21" x2="16" y2="21"/>
          <line x1="12" y1="17" x2="12" y2="21"/>
        </svg>
      )
    },
    {
      t: 'WordPress Themes',
      d: 'Customizing WordPress theme code files, setting up custom PHP template pages, integrating plugins, and configuring custom fields to suit editorial workflows.',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
        </svg>
      )
    },
    {
      t: 'PHP Backend Dev',
      d: 'Developing clean backend logic using PHP. Writing secure routing routines, implementing user session authentication, and building server-side page renders.',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 2 7 12 12 22 7 12 2"/>
          <polyline points="2 17 12 22 22 17"/>
          <polyline points="2 12 12 17 22 12"/>
        </svg>
      )
    },
    {
      t: 'MySQL Databases',
      d: 'Designing relational MySQL database structures. Creating tables, defining indexes, writing complex SQL queries, and optimizing data retrieval speeds.',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="9" ry="3"/>
          <path d="M3 5v6c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
          <path d="M3 11v6c0 1.66 4 3 9 3s9-1.34 9-3v-6"/>
        </svg>
      )
    },
    {
      t: 'JavaScript Scripting',
      d: 'Adding interactivity to website frontends using modern vanilla JavaScript (ES6+). Handling asynchronous API fetch operations and client-side form validations.',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="23 7 16 12 23 17 23 7"/>
          <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
        </svg>
      )
    },
    {
      t: 'Site Optimization',
      d: 'Carrying out speed audits, troubleshooting server loading bottlenecks, and compressing digital assets to improve overall website load speeds and user retention.',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
        </svg>
      )
    }
  ]

  return (
    <section id="capabilities" className="py-20 sm:py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-secondary/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary-glow text-xs font-semibold uppercase tracking-wider mb-4">
              Core Skills
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-white mb-3">
              Technical Capabilities
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base max-w-xl">
              Practical developer skills that turn concepts into highly-optimized, beautiful production websites.
            </p>
          </div>
          <a
            href="#contact"
            className="btn-primary text-xs px-5 py-2.5 text-center shrink-0 flex items-center justify-center gap-1.5"
          >
            Get in Touch
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {items.map((x) => (
            <div
              key={x.t}
              className="glass-card rounded-2xl p-6 hover:border-primary/20 hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:text-primary-glow group-hover:bg-primary/10 group-hover:border-primary/20 transition-all duration-300 shrink-0">
                  {x.icon}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-2 group-hover:text-primary-glow transition-colors">
                    {x.t}
                  </h4>
                  <p className="text-neutral-400 text-sm leading-relaxed">
                    {x.d}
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
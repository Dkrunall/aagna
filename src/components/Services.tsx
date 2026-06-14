import { scrollToSection } from '../utils/scroll'
import { HtmlIcon, WordPressIcon, PhpIcon } from './icons/TechIcons'

export default function Services({ minimal = false }: { minimal?: boolean }) {
  const services = [
    {
      title: 'Web Design & Frontend',
      desc: 'Designing and building responsive, mobile-first websites using semantic HTML5, CSS3 (Flexbox/Grid), and modern JavaScript scripting to deliver accessible, smooth interfaces.',
      icon: <HtmlIcon />,
      badge: 'HTML, CSS, JS',
      glow: 'hover:border-[#e34f26]/30',
      iconGlow: 'group-hover:bg-[#e34f26]/10 group-hover:border-[#e34f26]/20',
      badgeGlow: 'group-hover:text-[#e34f26] group-hover:border-[#e34f26]/10'
    },
    {
      title: 'WordPress & Elementor',
      desc: 'Configuring custom websites, setting up child themes, creating responsive landing pages using Elementor builder, and setting up functional plugins for businesses.',
      icon: <WordPressIcon />,
      badge: 'CMS Customization',
      glow: 'hover:border-[#21759b]/30',
      iconGlow: 'group-hover:bg-[#21759b]/10 group-hover:border-[#21759b]/20',
      badgeGlow: 'group-hover:text-[#21759b] group-hover:border-[#21759b]/10'
    },
    {
      title: 'Basic PHP Backend',
      desc: 'Writing server-side backend logic using basic PHP. Handling HTML form submissions, managing user authentication states, and connecting pages with MySQL databases.',
      icon: <PhpIcon />,
      badge: 'PHP & MySQL',
      glow: 'hover:border-[#777bb3]/30',
      iconGlow: 'group-hover:bg-[#777bb3]/10 group-hover:border-[#777bb3]/20',
      badgeGlow: 'group-hover:text-[#777bb3] group-hover:border-[#777bb3]/10'
    }
  ]

  return (
    <section id="services" className="py-20 sm:py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary-glow text-xs font-semibold uppercase tracking-wider mb-4">
              My Expertise
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-white mb-3">
              Core Competencies
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base max-w-xl">
              Bringing structural coding, CMS customization, and basic backend integrations to your development team.
            </p>
          </div>
          <button
            onClick={() => scrollToSection('contact')}
            className="btn-outline text-xs px-5 py-2.5 text-center shrink-0 flex items-center justify-center gap-1.5"
          >
            Get in Touch
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map(s => (
            <div
              key={s.title}
              className={`glass-card rounded-3xl p-6 lg:p-8 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group ${s.glow}`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center p-2.5 text-white transition-all duration-300 ${s.iconGlow}`}>
                    {s.icon}
                  </div>
                  <span className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md bg-white/5 border border-white/5 text-neutral-400 transition-colors ${s.badgeGlow}`}>
                    {s.badge}
                  </span>
                </div>
                <h3 className="text-xl lg:text-2xl font-bold text-white group-hover:text-primary-glow transition-colors mb-3">
                  {s.title}
                </h3>
                <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
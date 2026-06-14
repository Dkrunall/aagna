import { useEffect } from 'react'
import { revealOnScroll, magnetic, tiltCard } from '../utils/animations'
import { HtmlIcon, CssIcon, JsIcon, WordPressIcon, PhpIcon, MysqlIcon } from './icons/TechIcons'

import goldenhourImg from '../assets/goldenhour.png'
import studiopyxisImg from '../assets/studiopyxis.png'
import yuvamaitriImg from '../assets/yuvamaitri.png'
import somindiaImg from '../assets/somindia.png'

const techIconsMap: Record<string, (props: { label?: string }) => JSX.Element> = {
  'HTML': HtmlIcon,
  'CSS': CssIcon,
  'JavaScript': JsIcon,
  'WordPress': WordPressIcon,
  'PHP': PhpIcon,
  'MySQL': MysqlIcon,
}

const data = [
  {
    title: 'Golden Hour Foundation',
    desc: 'A responsive portal for a medical response initiative connecting emergency road coordinates. Developed using clean semantic HTML, modular CSS styling, and JavaScript on the front end, backed by a custom PHP coordination layer.',
    image: goldenhourImg,
    live: 'https://goldenhourfoundation.com',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP']
  },
  {
    title: 'Studio Pyxis',
    desc: 'A modern, elegant business showcase site for an architectural studio. Crafted with fluid CSS layouts, highly optimized assets for faster load speeds, and pure JavaScript to deliver responsive, seamless page components.',
    image: studiopyxisImg,
    live: 'https://studiopyxis.in/',
    tags: ['HTML', 'CSS', 'JavaScript']
  },
  {
    title: 'Yuva Maitri',
    desc: 'A community web application designed to facilitate youth registration, outreach, and resource sharing. Built with HTML, CSS, JavaScript, and custom PHP backend systems to manage database CRUD operations securely.',
    image: yuvamaitriImg,
    live: 'https://yuvamaitri.com',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP']
  },
  {
    title: 'SOM India',
    desc: 'An institutional web platform serving wellness content to a global community. Engineered with custom WordPress theme files, PHP templates, and optimized MySQL database queries to handle media-heavy content delivery.',
    image: somindiaImg,
    live: 'https://somindia.com',
    tags: ['WordPress', 'PHP', 'MySQL']
  }
]

export default function Projects({ minimal = false }: { minimal?: boolean }) {
  useEffect(() => {
    if (!minimal) {
      revealOnScroll('.project')
      document.querySelectorAll('.project .magnetic').forEach(el => magnetic(el as HTMLElement))
      document.querySelectorAll('.project').forEach(el => tiltCard(el as HTMLElement))
    }
  }, [minimal])

  return (
    <section id="work" className="py-20 sm:py-24 lg:py-28 relative overflow-hidden">
      {/* Subtle Background Glows */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary-glow text-xs font-semibold uppercase tracking-wider mb-4">
              Featured Work
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-white mb-3">
              Selected Projects
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base max-w-xl">
              A curated collection of web applications and digital platforms built with performance, animation, and accessibility in mind.
            </p>
          </div>
          <a
            href="#work"
            className="group flex items-center gap-2 text-primary-glow hover:text-white transition-colors text-sm font-semibold border-b border-primary/30 pb-1"
          >
            Explore all works
            <svg
              className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.3" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {data.map((p, i) => (
            <div
              key={i}
              className="project glass-card rounded-[2rem] p-4 sm:p-6 group hover:border-primary/30 transition-all duration-500 flex flex-col justify-between"
            >
              <div>
                {/* Browser Mockup Window Wrapper */}
                <div className="w-full rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800/80 mb-6 shadow-2xl relative">
                  
                  {/* Browser Header Bar */}
                  <div className="h-8 sm:h-9 bg-zinc-900/95 border-b border-zinc-800/80 flex items-center justify-between px-3 sm:px-4 select-none">
                    <div className="flex items-center gap-1 sm:gap-1.5">
                      <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#ff5f56] opacity-80" />
                      <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#ffbd2e] opacity-80" />
                      <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#27c93f] opacity-80" />
                    </div>
                    {/* Simulated URL bar */}
                    <div className="text-[9px] sm:text-[10px] text-neutral-500 bg-zinc-950/80 border border-zinc-800/50 rounded-md px-2 sm:px-12 py-1 font-mono max-w-[140px] sm:max-w-[240px] truncate text-center">
                      {p.live.replace('https://', '')}
                    </div>
                    <div className="w-8 sm:w-12" /> {/* Spacer */}
                  </div>

                  {/* Screenshot Container */}
                  <div className="aspect-video w-full overflow-hidden relative">
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/95 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 flex items-end p-6">
                      <div className="flex gap-2">
                        {p.tags.map(t => {
                          const Icon = techIconsMap[t]
                          return Icon ? (
                            <div key={t} className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center p-1.5 text-white" title={t}>
                              <Icon />
                            </div>
                          ) : null
                        })}
                      </div>
                    </div>

                    {/* Project Screenshot */}
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover object-top transform group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-2xl font-bold font-display text-white group-hover:text-primary-glow transition-colors">
                    {p.title}
                  </h3>
                </div>

                <p className="text-neutral-400 text-sm sm:text-base leading-relaxed mb-6">
                  {p.desc}
                </p>
              </div>

              <div>
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {p.tags.map(t => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full text-xs font-semibold bg-white/5 border border-white/10 text-neutral-300 group-hover:border-primary/20 transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center">
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary text-xs px-6 py-2.5 w-full sm:w-auto text-center flex items-center justify-center gap-2"
                  >
                    Visit Website
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


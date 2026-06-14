import { useEffect, useState } from 'react'
import { revealOnScroll } from '../utils/animations'
import TechStack from './TechStack'

export default function About({ minimal = false }: { minimal?: boolean }) {
  const [activeTab, setActiveTab] = useState('experience')

  useEffect(() => {
    revealOnScroll('.reveal')
  }, [])

  return (
    <section id="about" className="py-20 sm:py-24 relative overflow-hidden border-b border-zinc-900">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* Left Column: Bio & Highlights */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary-glow text-xs font-semibold uppercase tracking-wider mb-4">
                About Me
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-white mb-3">
                Aagna
              </h2>
              <p className="text-primary-glow text-sm font-semibold mb-5">
                Web Developer
              </p>
              <p className="text-neutral-400 leading-relaxed text-sm sm:text-base">
                I have experience in website development using HTML, CSS, JavaScript, WordPress, PHP, and MySQL. I have worked on business websites, restaurant projects, and custom web applications. I enjoy creating responsive websites and learning new technologies. I am looking for an opportunity where I can improve my skills and contribute to company projects.
              </p>
            </div>

            {/* Project Focus Highlights */}
            <div className="border-t border-zinc-800/80 pt-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Project Focus</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  'Business Websites',
                  'Restaurant Projects',
                  'Web Applications',
                  'Responsive Layouts'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs sm:text-sm text-neutral-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Experience/Skills tabs */}
          <div className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-3xl border border-white/5">
            {/* Tab selector */}
          <div className="flex gap-2 mb-8 p-1 bg-white/5 rounded-2xl w-full sm:max-w-xs">
            {['experience', 'skills'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold capitalize transition-all duration-300 touch-manipulation ${activeTab === tab
                  ? 'bg-primary text-white shadow-neon'
                  : 'text-neutral-400 hover:text-white hover:bg-white/5'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

            <div className="min-h-[320px]">
              {activeTab === 'experience' && (
                <div className="relative border-l border-zinc-800 ml-4 pl-8 space-y-8 py-2">
                  {[
                    {
                      role: 'Freelance Web Developer',
                      company: 'Self-Employed',
                      time: '2023 - Present',
                      desc: 'Designing and building high-performance web applications using HTML, CSS, JavaScript, PHP, and MySQL database logic. Serving local business clients with responsive frontends.'
                    },
                    {
                      role: 'Web Developer Intern',
                      company: 'Tech Studio Agency',
                      time: '2022 - 2023',
                      desc: 'Assisted in building custom WordPress Child Themes, writing custom PHP page templates, configuring plugins, and optimizing database queries for media-heavy client portals.'
                    }
                  ].map((job, i) => (
                    <div key={i} className="relative group/item">
                      {/* Timeline dot with hover scale & glow */}
                      <span className="absolute -left-[37px] top-1.5 w-3 h-3 rounded-full bg-zinc-950 border-2 border-zinc-700 group-hover/item:border-primary-glow group-hover/item:scale-125 transition-all duration-300 ring-4 ring-zinc-950" />
                      
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1 mb-2">
                        <h4 className="font-bold text-white text-base sm:text-lg group-hover/item:text-primary-glow transition-colors">{job.role}</h4>
                        <span className="text-[10px] font-semibold text-neutral-500 shrink-0">
                          {job.time}
                        </span>
                      </div>
                      <div className="text-xs sm:text-sm text-primary-glow font-bold mb-2">{job.company}</div>
                      <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">{job.desc}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'skills' && (
                <div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {['HTML5', 'CSS3', 'JavaScript', 'WordPress', 'PHP', 'MySQL', 'Responsive Web Design', 'Core Web Vitals'].map(s => (
                      <span key={s} className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/5 border border-white/10 text-neutral-300 hover:border-primary/30 hover:text-primary-glow transition-all duration-300 cursor-default select-none">
                        {s}
                      </span>
                    ))}
                  </div>
                  <TechStack minimal={minimal} />
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
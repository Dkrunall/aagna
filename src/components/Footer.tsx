import { scrollToSection } from '../utils/scroll'

export default function Footer() {
  const year = new Date().getFullYear()
  const socials = [
    {
      name: 'GitHub', url: '#', icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.5-1.2-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.6 1.1 1.6 1.1 1 .1.8-1 .8-1 .9-1.6 2.4-1.2 3-.9.1-.7.4-1.2.8-1.5-2.7-.3-5.6-1.4-5.6-6.2 0-1.4.5-2.6 1.3-3.5-.1-.3-.6-1.7.1-3.5 0 0 1-.3 3.6 1.3a12.3 12.3 0 0 1 6.6 0c2.6-1.6 3.6-1.3 3.6-1.3.7 1.8.2 3.2.1 3.5.8.9 1.3 2.1 1.3 3.5 0 4.9-2.9 6-5.6 6.2.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A12 12 0 0 0 12 .5z" /></svg>
      )
    },
    {
      name: 'LinkedIn', url: '#', icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM3 8.98h3.96V21H3V8.98zM9.02 8.98h3.8v1.65h.05c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.78 2.65 4.78 6.1V21h-3.96v-4.8c0-1.15-.02-2.62-1.6-2.62-1.6 0-1.84 1.25-1.84 2.54V21H9.02V8.98z" /></svg>
      )
    },
  ]
  return (
    <footer
      className="bg-neutral-950 text-neutral-400 border-t border-white/5"
      style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}
    >
      <div className="container mx-auto px-4 sm:px-6 py-10 sm:py-12 flex flex-col md:flex-row gap-6 items-center justify-between text-center md:text-left">
        <div className="text-sm">© {year} Aagna — Built with curiosity</div>
        <div className="flex gap-5 sm:gap-4 text-sm">
          <button onClick={() => scrollToSection('about')} className="hover:text-white transition-colors touch-manipulation">About</button>
          <button onClick={() => scrollToSection('work')} className="hover:text-white transition-colors touch-manipulation">Work</button>
          <button onClick={() => scrollToSection('contact')} className="hover:text-white transition-colors touch-manipulation">Contact</button>
        </div>
        <div className="flex gap-5">
          {socials.map(s => (
            <a
              key={s.name}
              href={s.url}
              className="hover:text-white transition-colors inline-flex items-center gap-2 touch-manipulation p-1"
              aria-label={s.name}
            >
              <span>{s.icon}</span>
              <span className="text-sm hidden sm:inline">{s.name}</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
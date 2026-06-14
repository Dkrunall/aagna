export default function TechStack({ minimal = false }: { minimal?: boolean }) {
  const items = [
    { name: 'HTML5', cls: 'devicon-html5-plain', color: 'hover:text-[#e34f26] hover:border-[#e34f26]/30' },
    { name: 'CSS3', cls: 'devicon-css3-plain', color: 'hover:text-[#1572b6] hover:border-[#1572b6]/30' },
    { name: 'JavaScript', cls: 'devicon-javascript-plain', color: 'hover:text-[#f7df1e] hover:border-[#f7df1e]/30' },
    { name: 'PHP', cls: 'devicon-php-plain', color: 'hover:text-[#777bb3] hover:border-[#777bb3]/30' },
    { name: 'WordPress', cls: 'devicon-wordpress-plain', color: 'hover:text-[#21759b] hover:border-[#21759b]/30' },
    { name: 'MySQL', cls: 'devicon-mysql-plain', color: 'hover:text-[#00758f] hover:border-[#00758f]/30' }
  ]

  return (
    <div className="mt-8">
      <h3 className="font-bold text-lg text-white mb-4">Core Technologies</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {items.map(({ name, cls, color }) => (
          <div
            key={name}
            className={`glass-card rounded-2xl p-4 flex flex-col items-center justify-center gap-3 transition-all duration-300 hover:-translate-y-1 hover:bg-white/5 border border-white/5 ${color} group`}
            style={{ aspectRatio: '1 / 1' }}
          >
            <div className="flex flex-col items-center justify-center gap-2 text-neutral-400 group-hover:text-inherit transition-colors">
              <i className={`${cls} text-4xl sm:text-5xl leading-none transition-transform duration-300 group-hover:scale-110`}></i>
              <span className="text-xs font-semibold select-none text-neutral-400 group-hover:text-white transition-colors">{name}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
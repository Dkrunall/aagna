type Props = { label?: string }

const base = 'w-full h-full block'

export function HtmlIcon({ label }: Props) {
  return (
    <div className="flex items-center gap-3">
      <svg className={base} viewBox="0 0 128 128">
        <path d="M19 5h90l-10 96-35 12-35-12L19 5z" fill="#e34f26" />
        <path d="M64 110l28-9 8-83H64v92z" fill="#ef652a" />
        <path d="M64 52H46l1 10h17v10H48l2 22 14 5V52z" fill="#fff" />
        <path d="M64 32h27l-1 10H64V32zm0 20h18l-2 10H64V52zm0 20h16l-1 10H64V72z" fill="#fff" />
      </svg>
      {label && <span>{label}</span>}
    </div>
  )
}

export function CssIcon({ label }: Props) {
  return (
    <div className="flex items-center gap-3">
      <svg className={base} viewBox="0 0 128 128">
        <path d="M19 5h90l-10 96-35 12-35-12L19 5z" fill="#264de4" />
        <path d="M64 110l28-9 8-83H64v92z" fill="#2965f1" />
        <path d="M64 52h18l1-10H64V32h27l-3 30H64V52zm0 20h16l-1 10H64v-10z" fill="#fff" />
      </svg>
      {label && <span>{label}</span>}
    </div>
  )
}

export function JsIcon({ label }: Props) {
  return (
    <div className="flex items-center gap-3">
      <svg className={base} viewBox="0 0 128 128">
        <rect x="8" y="8" width="112" height="112" rx="16" fill="#f7df1e" />
        <path d="M81 94c2 3 6 5 11 5 6 0 10-3 10-8 0-6-5-8-12-11l-4-2c-12-5-20-11-20-24 0-12 9-22 25-22 11 0 19 4 25 13l-14 9c-3-4-7-6-11-6-6 0-9 3-9 7 0 5 4 7 12 10l4 2c14 6 21 12 21 25 0 14-11 23-27 23-15 0-25-7-30-16l14-10z" fill="#000" opacity="0.8" />
        <path d="M38 74h14v29H38V74z" fill="#000" opacity="0.8" />
      </svg>
      {label && <span>{label}</span>}
    </div>
  )
}

export function ReactIcon({ label }: Props) {
  return (
    <div className="flex items-center gap-3">
      <svg className={base} viewBox="0 0 128 128">
        <circle cx="64" cy="64" r="10" fill="#61dafb" />
        <g fill="none" stroke="#61dafb" strokeWidth="6">
          <ellipse cx="64" cy="64" rx="40" ry="16" />
          <ellipse cx="64" cy="64" rx="40" ry="16" transform="rotate(60 64 64)" />
          <ellipse cx="64" cy="64" rx="40" ry="16" transform="rotate(120 64 64)" />
        </g>
      </svg>
      {label && <span>{label}</span>}
    </div>
  )
}

export function PhpIcon({ label }: Props) {
  return (
    <div className="flex items-center gap-3">
      <svg className={base} viewBox="0 0 128 128">
        <rect x="16" y="28" width="96" height="72" rx="16" fill="#777bb3" />
        <text x="64" y="74" textAnchor="middle" fontSize="36" fill="#111">php</text>
      </svg>
      {label && <span>{label}</span>}
    </div>
  )
}

export function WordPressIcon({ label }: Props) {
  return (
    <div className="flex items-center gap-3">
      <svg className={base} viewBox="0 0 128 128">
        <circle cx="64" cy="64" r="56" fill="#21759b" />
        <text x="64" y="78" textAnchor="middle" fontSize="56" fill="#fff">W</text>
      </svg>
      {label && <span>{label}</span>}
    </div>
  )
}

export function TailwindIcon({ label }: Props) {
  return (
    <div className="flex items-center gap-3">
      <svg className={base} viewBox="0 0 128 128">
        <path d="M64 36c-14 0-22 8-25 16 6-6 13-8 19-8 7 0 12 3 16 8 4 5 10 8 18 8 14 0 22-8 25-16-6 6-13 8-19 8-7 0-12-3-16-8-4-5-10-8-18-8zM39 80c-14 0-22 8-25 16 6-6 13-8 19-8 7 0 12 3 16 8 4 5 10 8 18 8 14 0 22-8 25-16-6 6-13 8-19 8-7 0-12-3-16-8-4-5-10-8-18-8z" fill="#38bdf8" />
      </svg>
      {label && <span>{label}</span>}
    </div>
  )
}

export function GsapIcon({ label }: Props) {
  return (
    <div className="flex items-center gap-3">
      <svg className={base} viewBox="0 0 128 128">
        <circle cx="64" cy="64" r="56" fill="#88ce02" />
        <text x="64" y="80" textAnchor="middle" fontSize="48" fill="#172b1a">GS</text>
      </svg>
      {label && <span>{label}</span>}
    </div>
  )
}

export function ThreeIcon({ label }: Props) {
  return (
    <div className="flex items-center gap-3">
      <svg className={base} viewBox="0 0 128 128">
        <rect x="16" y="16" width="96" height="96" rx="20" fill="#000" />
        <text x="64" y="80" textAnchor="middle" fontSize="48" fill="#fff">3</text>
      </svg>
      {label && <span>{label}</span>}
    </div>
  )
}

export function MysqlIcon({ label }: Props) {
  return (
    <div className="flex items-center gap-3">
      <svg className={base} viewBox="0 0 128 128">
        <rect x="16" y="16" width="96" height="96" rx="20" fill="#00758f" />
        <text x="64" y="80" textAnchor="middle" fontSize="48" fill="#fff">SQL</text>
      </svg>
      {label && <span>{label}</span>}
    </div>
  )
}
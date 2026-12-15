import { motion, useReducedMotion } from 'framer-motion'
import { developer } from '../../config/developer'

function NHMonogram({ className = '' }) {
  return (
    <span
      className={`relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-teal-deep ring-1 ring-white/15 transition duration-300 group-hover:ring-orange/60 ${className}`}
      aria-hidden
    >
      <svg viewBox="0 0 36 36" className="h-full w-full" fill="none">
        <rect width="36" height="36" rx="8" fill="#075E59" />
        <path
          d="M8 26V10h3.2l5.4 11.2L22 10H25.2v16H22.4V14.6L17.4 24.8h-1.6L10.8 14.6V26H8z"
          fill="#EAF7F5"
        />
        <path d="M27 26V10h2.6v16H27z" fill="#FF8A34" />
        <path
          d="M7 29h22"
          stroke="#FF8A34"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="origin-left transition duration-500 group-hover:scale-x-110"
        />
      </svg>
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-orange/0 via-orange/0 to-orange/20 opacity-0 transition duration-300 group-hover:opacity-100" />
    </span>
  )
}

export default function DeveloperSignature({ className = '' }) {
  const reduce = useReducedMotion()
  const href = developer.portfolioUrl || developer.linkedinUrl || null

  const content = (
    <>
      <NHMonogram />
      <span className="min-w-0 text-left leading-tight">
        <span className="block text-[10px] font-medium tracking-wide text-white/45">
          {developer.creditLabel}
        </span>
        <span className="mt-0.5 flex items-baseline gap-1.5">
          <span className="text-[11px] font-bold tracking-wider text-orange">
            {developer.monogram}
          </span>
          <span className="text-sm font-semibold text-white transition group-hover:text-orange-light">
            {developer.name}
          </span>
        </span>
        <span className="mt-0.5 block text-[11px] text-white/50">
          {developer.title}
        </span>
      </span>
    </>
  )

  const sharedClass = `group inline-flex items-center gap-3 rounded-xl outline-none transition ${className}`

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="flex justify-center sm:justify-end"
    >
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${sharedClass} focus-visible:ring-2 focus-visible:ring-orange/50`}
          aria-label={`${developer.creditLabel} ${developer.name}`}
        >
          {content}
        </a>
      ) : (
        <div className={sharedClass} role="group" aria-label={`${developer.creditLabel} ${developer.name}`}>
          {content}
        </div>
      )}
    </motion.div>
  )
}

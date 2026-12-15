import { Link } from 'react-router-dom'

const sizeClasses = {
  md: 'h-12 sm:h-14 lg:h-16',
  lg: 'h-14 sm:h-16',
}

export default function Logo({ className = '', light = false, size = 'md' }) {
  return (
    <Link
      to="/"
      className={`inline-flex shrink-0 items-center ${
        light
          ? 'rounded-lg bg-white p-0.5 shadow-md ring-1 ring-white/60'
          : ''
      } ${className}`}
      aria-label="MTS Movers Chattogram হোম"
    >
      <img
        src="/logo.png"
        alt="MTS Movers Chattogram"
        className={`${sizeClasses[size] || sizeClasses.md} w-auto object-contain ${
          light ? 'rounded-md' : ''
        }`}
        width={220}
        height={64}
        decoding="async"
      />
    </Link>
  )
}

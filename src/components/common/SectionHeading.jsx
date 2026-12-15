import FadeIn from '../animations/FadeIn'

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
  className = '',
}) {
  const alignCls =
    align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto'

  return (
    <FadeIn className={`mb-10 flex max-w-2xl flex-col md:mb-14 ${alignCls} ${className}`}>
      {eyebrow ? (
        <span
          className={`mb-3 inline-flex rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${
            light
              ? 'bg-white/15 text-orange-light'
              : 'bg-orange-light text-orange'
          }`}
        >
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={`text-balance text-2xl font-bold leading-snug sm:text-3xl md:text-4xl ${
          light ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={`mt-3 text-base leading-relaxed sm:text-lg ${
            light ? 'text-white/80' : 'text-muted'
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </FadeIn>
  )
}

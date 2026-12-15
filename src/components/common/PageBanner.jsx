import { motion, useReducedMotion } from 'framer-motion'

export default function PageBanner({ title, subtitle, image, overlay = true }) {
  const reduce = useReducedMotion()

  return (
    <section className="relative isolate flex min-h-[42vh] items-end overflow-hidden bg-teal-deep pt-28 pb-14 sm:min-h-[48vh] sm:pb-16">
      <img
        src={image}
        alt=""
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        fetchPriority="high"
      />
      {overlay ? (
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-teal-deep/95 via-teal-deep/80 to-teal/55"
          aria-hidden
        />
      ) : null}

      <div className="container-site relative z-10 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <p className="mb-2 text-sm font-semibold tracking-wide text-orange">
            MTS Movers Chattogram
          </p>
          <h1 className="text-balance text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-3 max-w-xl text-base text-white/85 sm:text-lg">
              {subtitle}
            </p>
          ) : null}
        </motion.div>
      </div>
    </section>
  )
}

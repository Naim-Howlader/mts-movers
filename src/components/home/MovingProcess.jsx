import { motion, useReducedMotion } from 'framer-motion'
import SectionHeading from '../common/SectionHeading'
import { processSteps } from '../../data/serviceAreas'

export default function MovingProcess() {
  const reduce = useReducedMotion()

  return (
    <section className="section-pad bg-teal-light/50">
      <div className="container-site">
        <SectionHeading
          eyebrow="প্রক্রিয়া"
          title="আমাদের শিফটিং প্রক্রিয়া"
          subtitle="যোগাযোগ থেকে হস্তান্তর—প্রতিটি ধাপ স্পষ্ট ও পরিকল্পিত।"
        />

        {/* Desktop horizontal */}
        <div className="relative hidden lg:block">
          <div className="absolute left-0 right-0 top-8 h-0.5 bg-teal/25" aria-hidden />
          {!reduce ? (
            <motion.div
              className="absolute top-[1.85rem] h-1.5 w-1.5 rounded-full bg-orange"
              animate={{ left: ['0%', '100%'] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              aria-hidden
            />
          ) : null}

          <ol className="grid grid-cols-5 gap-4">
            {processSteps.map((step, i) => (
              <motion.li
                key={step.step}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="relative pt-2"
              >
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-teal text-sm font-bold text-white shadow-md">
                  {step.step}
                </span>
                <h3 className="mt-4 text-base font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.description}</p>
              </motion.li>
            ))}
          </ol>
        </div>

        {/* Mobile / tablet vertical */}
        <ol className="relative space-y-0 lg:hidden">
          <div
            className="absolute bottom-2 left-[1.35rem] top-2 w-0.5 bg-teal/25"
            aria-hidden
          />
          {processSteps.map((step, i) => (
            <motion.li
              key={step.step}
              initial={reduce ? false : { opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="relative flex gap-4 pb-8 last:pb-0"
            >
              <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-4 border-teal-light bg-teal text-xs font-bold text-white">
                {step.step}
              </span>
              <div className="pt-1">
                <h3 className="font-bold text-ink">{step.title}</h3>
                <p className="mt-1 text-sm text-muted">{step.description}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

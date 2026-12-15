import { motion, useReducedMotion } from 'framer-motion'
import { Calculator, ShieldCheck, Sparkles, Truck } from 'lucide-react'
import { images } from '../../data/images'

const trusts = [
  { icon: Calculator, label: 'সহজ অনলাইন কোটেশন' },
  { icon: ShieldCheck, label: 'স্বচ্ছ মূল্য হিসাব' },
  { icon: Sparkles, label: 'আপনার পছন্দ অনুযায়ী সেবা' },
]

export default function EstimatorHero({ onStart }) {
  const reduce = useReducedMotion()

  return (
    <section className="relative isolate overflow-hidden bg-teal-deep pt-24 pb-14 sm:pt-28 sm:pb-16">
      <img
        src={images.ctaTruck}
        alt=""
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-30"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-teal-deep via-teal-deep/92 to-teal/65"
        aria-hidden
      />

      <div className="container-site relative grid items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold tracking-wide text-orange-light">
            <Truck className="h-3.5 w-3.5" />
            SMART SHIFTING ESTIMATOR
          </span>
          <h1 className="text-balance text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            আপনার শিফটিং খরচ জানুন সহজেই!
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/85 sm:text-lg">
            আপনার প্রয়োজনীয় তথ্য প্রদান করুন এবং কয়েকটি ধাপেই জেনে নিন সম্ভাব্য
            শিফটিং খরচ।
          </p>
          <p className="mt-3 inline-flex rounded-lg bg-orange/90 px-3 py-1.5 text-xs font-semibold text-white">
            ডেমো কোটেশন — প্রকৃত অফিসিয়াল কোটেশন নয়
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {trusts.map((t) => (
              <span
                key={t.label}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur"
              >
                <t.icon className="h-3.5 w-3.5 text-orange" />
                {t.label}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={onStart}
            className="mt-8 inline-flex rounded-xl bg-orange px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange/25 transition hover:brightness-110"
          >
            শুরু করুন
          </button>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="relative hidden overflow-hidden rounded-3xl lg:block"
        >
          <img
            src={images.services.home}
            alt="শিফটিং প্রস্তুতি"
            className="aspect-[4/3] w-full object-cover"
          />
          <div className="absolute bottom-4 left-4 rounded-xl bg-white/95 px-4 py-2 text-sm font-semibold text-teal-deep shadow">
            কয়েকটি ধাপে আনুমানিক খরচ
          </div>
        </motion.div>
      </div>
    </section>
  )
}

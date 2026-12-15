import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ShieldCheck, Zap, BadgeCheck } from 'lucide-react'
import { images } from '../../data/images'
import { useWhatsApp } from '../../hooks/useWhatsApp'

const highlights = [
  { icon: ShieldCheck, label: 'নিরাপদ' },
  { icon: Zap, label: 'দ্রুত' },
  { icon: BadgeCheck, label: 'নির্ভরযোগ্য' },
]

export default function HeroSection() {
  const { openChat } = useWhatsApp()
  const reduce = useReducedMotion()

  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-teal-deep">
      <img
        src={images.hero}
        alt="পেশাদার মুভিং ট্রাক ও কর্মীরা আসবাবপত্র লোড করছেন"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-teal-deep via-teal-deep/88 to-teal/45"
        aria-hidden
      />
      <div
        className="absolute inset-y-0 right-0 -z-10 hidden w-1/2 bg-gradient-to-l from-orange/15 to-transparent lg:block"
        aria-hidden
      />

      {!reduce ? (
        <>
          <motion.div
            className="pointer-events-none absolute top-28 right-[12%] h-24 w-24 rounded-full border border-orange/40"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden
          />
          <motion.div
            className="pointer-events-none absolute bottom-32 left-[8%] h-16 w-16 rounded-2xl bg-orange/20"
            animate={{ y: [0, 10, 0], rotate: [0, 6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden
          />
        </>
      ) : null}

      <div className="container-site relative flex min-h-[100svh] flex-col justify-center px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 inline-flex max-w-full rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-orange-light backdrop-blur sm:text-sm"
          >
            চট্টগ্রামের বিশ্বস্ত হোম ও অফিস শিফটিং সার্ভিস
          </motion.p>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mb-2 text-sm font-bold tracking-[0.18em] text-orange sm:text-base"
          >
            MTS MOVERS CHATTOGRAM
          </motion.p>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-balance text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-[3.25rem]"
          >
            আপনার স্থানান্তর, আমাদের দায়িত্ব
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
          >
            বাসা কিংবা অফিস স্থানান্তরের প্রতিটি ধাপে আমরা আছি আপনার পাশে। নিরাপদ
            প্যাকেজিং, দক্ষ কর্মী এবং নির্ভরযোগ্য পরিবহনে আপনার স্থানান্তর হোক
            সহজ ও নিশ্চিন্ত।
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <button
              type="button"
              onClick={() => openChat()}
              className="inline-flex items-center gap-2 rounded-xl bg-orange px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange/25 transition hover:brightness-110"
            >
              এখনই যোগাযোগ করুন
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              আমাদের সেবাসমূহ দেখুন
            </Link>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {highlights.map((item, i) => (
              <span
                key={item.label}
                className="inline-flex items-center gap-2 text-sm font-semibold text-white/90"
              >
                <item.icon className="h-4 w-4 text-orange" />
                {item.label}
                {i < highlights.length - 1 ? (
                  <span className="ml-3 hidden text-white/40 sm:inline" aria-hidden>
                    •
                  </span>
                ) : null}
              </span>
            ))}
          </motion.div>
        </div>

        {!reduce ? (
          <motion.div
            className="pointer-events-none absolute bottom-10 right-8 hidden items-center gap-2 text-white/70 md:flex"
            animate={{ x: [0, 18, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden
          >
            <span className="text-xs font-medium tracking-wide">শিফটিং চলছে</span>
            <svg width="56" height="24" viewBox="0 0 56 24" fill="none">
              <rect x="4" y="8" width="28" height="10" rx="2" fill="#FF8A34" />
              <path d="M32 10h10l6 6v2H32V10z" fill="#fff" opacity="0.9" />
              <circle cx="14" cy="20" r="3" fill="#075E59" />
              <circle cx="40" cy="20" r="3" fill="#075E59" />
            </svg>
          </motion.div>
        ) : null}
      </div>
    </section>
  )
}

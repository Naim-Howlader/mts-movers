import { lazy, Suspense, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Truck } from 'lucide-react'
import SEO from '../components/common/SEO'
import CTASection from '../components/common/CTASection'
import FadeIn from '../components/animations/FadeIn'
import DemoStats from '../components/activities/DemoStats'
import ActivityCard from '../components/activities/ActivityCard'
import { demoActivities } from '../data/movingActivities'
import { images } from '../data/images'

const ChattogramMap = lazy(() => import('../components/activities/ChattogramMap'))

export default function MovingActivities() {
  const [selectedId, setSelectedId] = useState(demoActivities[0]?.id ?? null)
  const reduce = useReducedMotion()

  return (
    <>
      <SEO
        title="চলমান কার্যক্রম"
        path="/moving-activities"
        description="চট্টগ্রামের বিভিন্ন এলাকায় MTS Movers-এর শিফটিং কার্যক্রমের ডেমো মানচিত্র দেখুন। এটি শুধুমাত্র প্রদর্শনের জন্য।"
      />

      <section className="relative isolate overflow-hidden bg-teal-deep pt-24 pb-14 sm:pt-28 sm:pb-16">
        <img
          src={images.contactBanner}
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-br from-teal-deep via-teal-deep/92 to-teal/70"
          aria-hidden
        />
        {!reduce ? (
          <>
            <motion.div
              className="pointer-events-none absolute top-24 right-[10%] h-28 w-28 rounded-full border border-orange/35"
              animate={{ y: [0, -10, 0], scale: [1, 1.05, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden
            />
            <motion.div
              className="pointer-events-none absolute bottom-10 left-[8%] h-16 w-40 rounded-full bg-orange/15 blur-2xl"
              animate={{ x: [0, 20, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden
            />
          </>
        ) : null}

        <div className="container-site relative z-10 px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-orange-light backdrop-blur">
              <Truck className="h-3.5 w-3.5" />
              চলমান কার্যক্রম · ডেমো
            </span>
            <h1 className="text-balance text-3xl font-bold text-white sm:text-4xl md:text-5xl">
              চট্টগ্রামজুড়ে আমাদের স্থানান্তর কার্যক্রম
            </h1>
            <p className="mt-4 max-w-2xl text-base text-white/85 sm:text-lg">
              চট্টগ্রামের বিভিন্ন এলাকায় MTS Movers-এর শিফটিং কার্যক্রমের একটি চিত্র
              দেখুন।
            </p>
            <p className="mt-4 inline-flex rounded-xl bg-orange px-3 py-1.5 text-xs font-bold text-white sm:text-sm">
              ডেমো কার্যক্রম — শুধুমাত্র প্রদর্শনের জন্য
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-site space-y-8">
          <DemoStats />

          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:gap-8">
            <FadeIn>
              <Suspense
                fallback={
                  <div className="flex h-[420px] items-center justify-center rounded-3xl border border-teal/20 bg-teal-light sm:h-[520px] lg:h-[600px]">
                    <p className="text-sm font-semibold text-teal">মানচিত্র লোড হচ্ছে...</p>
                  </div>
                }
              >
                <ChattogramMap
                  selectedId={selectedId}
                  onSelect={setSelectedId}
                />
              </Suspense>
              <p className="mt-3 text-center text-[11px] text-muted sm:text-left">
                মানচিত্রে জুম ও প্যান করা যায়। মার্কার বা কার্ডে ক্লিক করে ডেমো রুট
                দেখুন। টাইলস:{' '}
                <a
                  href="https://www.openstreetmap.org/copyright"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal hover:underline"
                >
                  © OpenStreetMap contributors
                </a>
              </p>
            </FadeIn>

            <FadeIn delay={0.08} className="flex flex-col">
              <div className="mb-4">
                <h2 className="text-xl font-bold text-ink sm:text-2xl">
                  ডেমো কার্যক্রমের তালিকা
                </h2>
                <p className="mt-1 text-sm text-muted">
                  কার্ড নির্বাচন করলে মানচিত্রে সংশ্লিষ্ট রুট হাইলাইট হবে।
                </p>
              </div>
              <div className="flex max-h-[600px] flex-col gap-3 overflow-y-auto pr-1">
                {demoActivities.map((activity) => (
                  <ActivityCard
                    key={activity.id}
                    activity={activity}
                    selected={activity.id === selectedId}
                    onSelect={setSelectedId}
                  />
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <CTASection
        title="আপনার স্থানান্তরও শুরু করতে চান?"
        subtitle="ডেমো মানচিত্র শুধু ধারণা দেয়। আসল শিফটিং সেবার জন্য আজই WhatsApp বা ফোনে যোগাযোগ করুন।"
      />
    </>
  )
}

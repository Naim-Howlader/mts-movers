import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Play, AlertCircle, ArrowRight } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import FadeIn from '../animations/FadeIn'

const VIDEO_SRC = '/brand-promotional-video-1.mp4'

export default function PromotionalVideoSection() {
  const videoRef = useRef(null)
  const reduce = useReducedMotion()
  const [started, setStarted] = useState(false)
  const [error, setError] = useState(false)

  const handlePlay = useCallback(async () => {
    const video = videoRef.current
    if (!video) return
    setError(false)
    setStarted(true)
    try {
      await video.play()
    } catch {
      setError(true)
      setStarted(false)
    }
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined

    const onError = () => {
      setError(true)
      setStarted(false)
    }

    const showFirstFrame = () => {
      try {
        if (!started && video.readyState >= 1) {
          video.currentTime = 0.1
        }
      } catch {
        // Some browsers block seeking before enough data — ignore
      }
    }

    video.addEventListener('error', onError)
    video.addEventListener('loadedmetadata', showFirstFrame)
    return () => {
      video.removeEventListener('error', onError)
      video.removeEventListener('loadedmetadata', showFirstFrame)
    }
  }, [started])

  return (
    <section className="section-pad relative overflow-hidden bg-white">
      <div
        className="pointer-events-none absolute -right-24 top-16 h-56 w-56 rounded-full bg-orange/10 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-20 bottom-10 h-48 w-48 rounded-full bg-teal/10 blur-3xl"
        aria-hidden
      />

      <div className="container-site relative">
        <SectionHeading
          eyebrow="MEET MTS MOVERS"
          title="দেখুন কেন MTS Movers আপনার বিশ্বস্ত সহযোগী"
          subtitle="আমাদের কাজের ধরন, সেবা এবং আপনার স্থানান্তরকে সহজ ও ঝামেলামুক্ত করার প্রতিশ্রুতি সম্পর্কে জানুন।"
        />

        <FadeIn>
          <div className="relative mx-auto max-w-4xl">
            {/* Orange accent frame */}
            <div
              className="absolute -inset-2 rounded-[1.35rem] bg-gradient-to-br from-orange/40 via-teal/20 to-orange/30 opacity-80 blur-[1px] sm:-inset-2.5 sm:rounded-[1.5rem]"
              aria-hidden
            />
            <div
              className="absolute -inset-px rounded-[1.2rem] ring-1 ring-orange/35 sm:rounded-3xl"
              aria-hidden
            />

            <div className="relative overflow-hidden rounded-[1.1rem] bg-teal-deep shadow-xl shadow-teal/20 sm:rounded-3xl">
              <div className="relative aspect-video w-full bg-teal-deep">
                <video
                  ref={videoRef}
                  className="h-full w-full object-cover"
                  src={VIDEO_SRC}
                  preload="metadata"
                  playsInline
                  controls={started}
                  controlsList="nodownload"
                >
                  আপনার ব্রাউজার ভিডিও সমর্থন করে না।
                </video>

                {!started ? (
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-teal-deep/75 via-teal-deep/25 to-black/10">
                    <motion.button
                      type="button"
                      onClick={handlePlay}
                      aria-label="প্রমোশনাল ভিডিও চালান"
                      className="group relative flex h-20 w-20 items-center justify-center rounded-full bg-orange text-white shadow-lg shadow-orange/40 outline-none transition focus-visible:ring-4 focus-visible:ring-orange/40 sm:h-24 sm:w-24"
                      whileHover={reduce ? undefined : { scale: 1.08 }}
                      whileTap={reduce ? undefined : { scale: 0.96 }}
                    >
                      {!reduce ? (
                        <span
                          className="absolute inset-0 animate-ping rounded-full bg-orange/40 opacity-40"
                          aria-hidden
                        />
                      ) : null}
                      <Play
                        className="relative ml-1 h-9 w-9 fill-current sm:h-10 sm:w-10"
                        strokeWidth={1.5}
                      />
                    </motion.button>
                  </div>
                ) : null}

                {error ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-teal-deep/95 px-6 text-center text-white">
                    <AlertCircle className="h-8 w-8 text-orange" />
                    <p className="text-sm font-semibold">
                      ভিডিও লোড করা যায়নি। পরে আবার চেষ্টা করুন।
                    </p>
                    <button
                      type="button"
                      onClick={handlePlay}
                      className="rounded-xl bg-orange px-4 py-2 text-sm font-bold text-white"
                    >
                      আবার চেষ্টা করুন
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.1} className="mt-8 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-xl bg-teal px-6 py-3 text-sm font-bold text-white transition hover:bg-teal-deep"
          >
            আমাদের সেবাসমূহ দেখুন
            <ArrowRight className="h-4 w-4" />
          </Link>
        </FadeIn>
      </div>
    </section>
  )
}

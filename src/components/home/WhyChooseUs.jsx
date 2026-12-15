import { CheckCircle2 } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import SectionHeading from '../common/SectionHeading'
import FadeIn from '../animations/FadeIn'
import { images } from '../../data/images'
import { whyChoosePoints } from '../../data/serviceAreas'

export default function WhyChooseUs() {
  const reduce = useReducedMotion()

  return (
    <section className="section-pad bg-white">
      <div className="container-site">
        <SectionHeading
          eyebrow="কেন আমরা"
          title="কেন MTS Movers বেছে নেবেন?"
          subtitle="নিরাপদ স্থানান্তর ও গ্রাহক সন্তুষ্টিকে আমরা সর্বোচ্চ গুরুত্ব দিই।"
        />

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <FadeIn className="relative">
            <div className="overflow-hidden rounded-3xl">
              <img
                src={images.whyChoose}
                alt="মুভিং কর্মীরা আসবাবপত্র স্থানান্তর করছেন"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-5 -right-2 max-w-[220px] rounded-2xl bg-teal px-4 py-3 text-sm font-semibold text-white shadow-xl sm:right-4">
              পেশাদার দল • যত্নশীল সেবা
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <ul className="space-y-4">
              {whyChoosePoints.map((point, index) => (
                <motion.li
                  key={point}
                  initial={reduce ? false : { opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06, duration: 0.4 }}
                  className="flex items-start gap-3 rounded-xl bg-teal-light/60 px-4 py-3"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                  <span className="font-medium text-ink">{point}</span>
                </motion.li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

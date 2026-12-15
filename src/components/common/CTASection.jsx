import { MessageCircle, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { business } from '../../config/business'
import { images } from '../../data/images'
import { useWhatsApp } from '../../hooks/useWhatsApp'
import FadeIn from '../animations/FadeIn'

export default function CTASection({
  title = 'আপনার নতুন ঠিকানায় যাত্রা শুরু হোক নিশ্চিন্তে!',
  subtitle = 'বাসা কিংবা অফিস স্থানান্তরের পরিকল্পনা করছেন? আজই আমাদের সাথে যোগাযোগ করুন।',
  showImage = true,
}) {
  const { openChat } = useWhatsApp()

  return (
    <section className="section-pad relative overflow-hidden bg-teal-deep">
      <div
        className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-orange/20 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-teal/40 blur-3xl"
        aria-hidden
      />

      <div className="container-site relative grid items-center gap-10 lg:grid-cols-2">
        <FadeIn>
          <h2 className="text-balance text-2xl font-bold text-white sm:text-3xl md:text-4xl">
            {title}
          </h2>
          <p className="mt-4 max-w-lg text-base text-white/80 sm:text-lg">
            {subtitle}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openChat()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition hover:brightness-105"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp এ যোগাযোগ করুন
            </button>
            <a
              href={`tel:${business.phoneNumber}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              <Phone className="h-4 w-4" />
              ফোন করুন
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center rounded-xl bg-orange px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
            >
              যোগাযোগ পেজ
            </Link>
          </div>
        </FadeIn>

        {showImage ? (
          <FadeIn delay={0.12} className="relative hidden lg:block">
            <div className="overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/15">
              <img
                src={images.ctaTruck}
                alt="মুভিং ট্রাক"
                className="h-64 w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 rounded-xl bg-orange px-4 py-2 text-sm font-semibold text-white shadow-lg">
              নিরাপদ • দ্রুত • নির্ভরযোগ্য
            </div>
          </FadeIn>
        ) : null}
      </div>
    </section>
  )
}

import { Link } from 'react-router-dom'
import {
  Home,
  Building2,
  Armchair,
  Package,
  Forklift,
  Truck,
  MapPinned,
  Sofa,
  BedDouble,
  Refrigerator,
  WashingMachine,
  Monitor,
  UtensilsCrossed,
  Briefcase,
  Check,
  MessageCircle,
} from 'lucide-react'
import SEO from '../components/common/SEO'
import PageBanner from '../components/common/PageBanner'
import SectionHeading from '../components/common/SectionHeading'
import CTASection from '../components/common/CTASection'
import FadeIn from '../components/animations/FadeIn'
import StaggerContainer, { StaggerItem } from '../components/animations/StaggerContainer'
import MovingProcess from '../components/home/MovingProcess'
import { allDetailedServices, moveableItems } from '../data/services'
import { images } from '../data/images'
import { useWhatsApp } from '../hooks/useWhatsApp'

const iconMap = {
  home: Home,
  office: Building2,
  furniture: Armchair,
  packing: Package,
  loading: Forklift,
  transport: Truck,
  local: MapPinned,
}

const itemIcons = {
  Sofa,
  BedDouble,
  Armchair,
  Refrigerator,
  WashingMachine,
  Monitor,
  UtensilsCrossed,
  Briefcase,
  Package,
}

export default function Services() {
  const { openChat } = useWhatsApp()

  return (
    <>
      <SEO
        title="আমাদের সেবাসমূহ"
        path="/services"
        description="বাসা পরিবর্তন, অফিস স্থানান্তর, ফার্নিচার মুভিং, প্যাকেজিং, লোডিং ও আনলোডিং—MTS Movers Chattogram এর সম্পূর্ণ সেবা।"
      />

      <PageBanner
        title="আমাদের শিফটিং সেবাসমূহ"
        subtitle="ছোট কিংবা বড়, প্রতিটি স্থানান্তরের জন্য রয়েছে আমাদের সমন্বিত সেবা।"
        image={images.servicesBanner}
      />

      <section className="section-pad bg-white">
        <div className="container-site space-y-20">
          {allDetailedServices.map((service, index) => {
            const Icon = iconMap[service.id] || Package
            const img = images.services[service.imageKey]
            const reverse = index % 2 === 1

            return (
              <div
                key={service.id}
                id={service.id}
                className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-12 ${
                  reverse ? '' : ''
                }`}
              >
                <FadeIn className={reverse ? 'lg:order-2' : ''}>
                  <div className="overflow-hidden rounded-3xl">
                    <img
                      src={img}
                      alt={service.title}
                      className="aspect-[4/3] w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </FadeIn>

                <FadeIn delay={0.08} className={reverse ? 'lg:order-1' : ''}>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-light text-teal">
                    <Icon className="h-6 w-6" />
                  </span>
                  <p className="mt-3 text-xs font-semibold tracking-wide text-orange">
                    {service.english}
                  </p>
                  <h2 className="mt-1 text-2xl font-bold text-ink sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-muted leading-relaxed">{service.detail}</p>
                  <ul className="mt-5 space-y-2.5">
                    {service.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-ink">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() =>
                      openChat(
                        `আসসালামু আলাইকুম, আমি ${service.title} সেবা সম্পর্কে জানতে চাই।`,
                      )
                    }
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-deep"
                  >
                    <MessageCircle className="h-4 w-4" />
                    এই সেবায় যোগাযোগ করুন
                  </button>
                </FadeIn>
              </div>
            )
          })}
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-site">
          <SectionHeading
            title="আমরা কী স্থানান্তর করতে পারি"
            subtitle="সাধারণত নিচের ধরনের মালামাল স্থানান্তর করা হয়। বিশেষ প্রয়োজন জানিয়ে যোগাযোগ করুন।"
          />
          <StaggerContainer className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-3">
            {moveableItems.map((item) => {
              const Icon = itemIcons[item.icon] || Package
              return (
                <StaggerItem key={item.title}>
                  <div className="flex flex-col items-center gap-3 rounded-2xl border border-teal/10 bg-white p-5 text-center transition hover:border-teal/30">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-light text-orange">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-semibold text-ink">{item.title}</span>
                  </div>
                </StaggerItem>
              )
            })}
          </StaggerContainer>
        </div>
      </section>

      <MovingProcess />

      <CTASection
        title="আপনার প্রয়োজন অনুযায়ী শিফটিং সেবা পেতে আজই যোগাযোগ করুন।"
        subtitle="বিস্তারিত জানতে WhatsApp বা ফোনে কথা বলুন, অথবা যোগাযোগ ফর্ম পূরণ করুন।"
      />

      <div className="bg-white pb-10 text-center">
        <Link to="/contact" className="text-sm font-semibold text-teal hover:underline">
          যোগাযোগ পেজে যান →
        </Link>
      </div>
    </>
  )
}

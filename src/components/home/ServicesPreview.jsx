import { Link } from 'react-router-dom'
import {
  Home,
  Building2,
  Armchair,
  Package,
  Forklift,
  MapPinned,
  ArrowRight,
} from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import StaggerContainer, { StaggerItem } from '../animations/StaggerContainer'
import { services } from '../../data/services'
import { images } from '../../data/images'

const iconMap = {
  home: Home,
  office: Building2,
  furniture: Armchair,
  packing: Package,
  loading: Forklift,
  local: MapPinned,
}

export default function ServicesPreview() {
  return (
    <section className="section-pad bg-surface">
      <div className="container-site">
        <SectionHeading
          eyebrow="সেবাসমূহ"
          title="আমাদের সেবাসমূহ"
          subtitle="আপনার প্রতিটি স্থানান্তরের জন্য রয়েছে আমাদের নির্ভরযোগ্য সমাধান।"
        />

        <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.id] || Package
            const img = images.services[service.imageKey]
            return (
              <StaggerItem key={service.id}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-teal/10 bg-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-teal/10">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={img}
                      alt={service.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-teal shadow">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-bold text-ink">{service.title}</h3>
                    <p className="mt-2 flex-1 text-sm text-muted">{service.short}</p>
                    <Link
                      to="/services"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal transition group-hover:gap-2.5"
                    >
                      বিস্তারিত জানুন
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </div>
    </section>
  )
}

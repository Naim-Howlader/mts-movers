import { Phone, MessageCircle, MapPin, Clock } from 'lucide-react'
import SEO from '../components/common/SEO'
import PageBanner from '../components/common/PageBanner'
import SectionHeading from '../components/common/SectionHeading'
import FadeIn from '../components/animations/FadeIn'
import StaggerContainer, { StaggerItem } from '../components/animations/StaggerContainer'
import ContactForm from '../components/contact/ContactForm'
import { business } from '../config/business'
import { images } from '../data/images'
import { buildWhatsAppUrl } from '../utils/whatsapp'

const cards = [
  {
    icon: Phone,
    title: 'ফোন নম্বর',
    value: business.phoneDisplay,
    href: `tel:${business.phoneNumber}`,
    note: 'কল করে সরাসরি কথা বলুন',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    value: 'চ্যাটে যোগাযোগ করুন',
    href: buildWhatsAppUrl(business.defaultWhatsAppMessage),
    note: 'দ্রুত উত্তরের জন্য সুবিধাজনক',
    external: true,
  },
  {
    icon: MapPin,
    title: 'অবস্থান',
    value: business.address,
    note: business.addressDetail,
  },
  {
    icon: Clock,
    title: 'অফিস সময়',
    value: business.businessHours,
    note: business.businessHoursNote,
  },
]

export default function Contact() {
  return (
    <>
      <SEO
        title="যোগাযোগ করুন"
        path="/contact"
        description="MTS Movers Chattogram এর সাথে যোগাযোগ করুন—WhatsApp, ফোন বা ফর্মের মাধ্যমে শিফটিং সেবা বুক করুন।"
      />

      <PageBanner
        title="যোগাযোগ করুন"
        subtitle="আপনার স্থানান্তরের পরিকল্পনা নিয়ে আমাদের সাথে কথা বলুন।"
        image={images.contactBanner}
      />

      <section className="section-pad bg-surface">
        <div className="container-site">
          <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card) => {
              const content = (
                <>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-light text-teal">
                    <card.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold text-orange">{card.title}</h3>
                  <p className="mt-1 font-bold text-ink">{card.value}</p>
                  {card.note ? (
                    <p className="mt-1 text-xs text-muted">{card.note}</p>
                  ) : null}
                </>
              )

              return (
                <StaggerItem key={card.title}>
                  {card.href ? (
                    <a
                      href={card.href}
                      target={card.external ? '_blank' : undefined}
                      rel={card.external ? 'noopener noreferrer' : undefined}
                      className="block h-full rounded-2xl border border-teal/10 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lg"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="h-full rounded-2xl border border-teal/10 bg-white p-5">
                      {content}
                    </div>
                  )}
                </StaggerItem>
              )
            })}
          </StaggerContainer>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-site grid gap-10 lg:grid-cols-2 lg:gap-14">
          <FadeIn>
            <SectionHeading
              align="left"
              title="শিফটিং অনুরোধ পাঠান"
              subtitle="ফর্মটি পূরণ করুন—তথ্যগুলো WhatsApp বার্তা হিসেবে প্রিফিল হয়ে খুলবে।"
              className="!mb-6"
            />
            <div className="rounded-3xl border border-teal/10 bg-surface p-5 sm:p-7">
              <ContactForm />
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <SectionHeading
              align="left"
              title="মানচিত্র"
              subtitle="চট্টগ্রাম শহর এলাকার মানচিত্র। সঠিক অফিস ঠিকানা নিশ্চিত করতে যোগাযোগ করুন।"
              className="!mb-6"
            />
            <div className="overflow-hidden rounded-3xl border border-teal/10 bg-teal-light">
              <iframe
                title="চট্টগ্রাম মানচিত্র"
                src={business.mapsEmbedUrl}
                className="h-[360px] w-full border-0 sm:h-[420px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <a
              href={business.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm font-semibold text-teal hover:underline"
            >
              Google Maps এ খুলুন →
            </a>
          </FadeIn>
        </div>
      </section>
    </>
  )
}

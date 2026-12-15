import { MapPin } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import FadeIn from '../animations/FadeIn'
import StaggerContainer, { StaggerItem } from '../animations/StaggerContainer'
import { serviceAreas } from '../../data/serviceAreas'
import { useWhatsApp } from '../../hooks/useWhatsApp'

export default function ServiceAreas() {
  const { openChat } = useWhatsApp()

  return (
    <section className="section-pad bg-surface">
      <div className="container-site">
        <SectionHeading
          eyebrow="সেবা এলাকা"
          title="চট্টগ্রামসহ বিভিন্ন স্থানে আমাদের সেবা"
          subtitle="চট্টগ্রাম শহরের বিভিন্ন এলাকায় হোম ও অফিস শিফটিং সেবা দেওয়া হয়। অন্য গন্তব্যের ক্ষেত্রে উপলব্ধতা নিশ্চিত করতে যোগাযোগ করুন।"
        />

        <FadeIn>
          <StaggerContainer className="flex flex-wrap justify-center gap-3">
            {serviceAreas.map((area) => (
              <StaggerItem key={area}>
                <span className="inline-flex items-center gap-2 rounded-full border border-teal/15 bg-white px-4 py-2.5 text-sm font-semibold text-ink shadow-sm transition hover:border-teal/40 hover:text-teal">
                  <MapPin className="h-4 w-4 text-orange" />
                  {area}
                </span>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </FadeIn>

        <FadeIn delay={0.15} className="mt-10 text-center">
          <p className="mx-auto max-w-xl text-sm text-muted">
            তালিকাভুক্ত এলাকাগুলো উদাহরণস্বরূপ। আপনার এলাকা বা গন্তব্য নিশ্চিত করতে
            অনুগ্রহ করে আমাদের সাথে কথা বলুন।
          </p>
          <button
            type="button"
            onClick={() => openChat('আসসালামু আলাইকুম, আমার এলাকায় শিফটিং সেবা আছে কি জানতে চাই।')}
            className="mt-5 inline-flex rounded-xl bg-teal px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-deep"
          >
            এলাকা নিশ্চিত করতে যোগাযোগ করুন
          </button>
        </FadeIn>
      </div>
    </section>
  )
}

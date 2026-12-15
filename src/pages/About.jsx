import {
  Users,
  PackageCheck,
  Truck,
  HeartHandshake,
  PhoneCall,
} from 'lucide-react'
import SEO from '../components/common/SEO'
import PageBanner from '../components/common/PageBanner'
import SectionHeading from '../components/common/SectionHeading'
import CTASection from '../components/common/CTASection'
import FadeIn from '../components/animations/FadeIn'
import StaggerContainer, { StaggerItem } from '../components/animations/StaggerContainer'
import { images } from '../data/images'
import { strengths } from '../data/serviceAreas'

const strengthIcons = [Users, PackageCheck, Truck, HeartHandshake, PhoneCall]

export default function About() {
  return (
    <>
      <SEO
        title="আমাদের সম্পর্কে"
        path="/about"
        description="MTS Movers Chattogram — নিরাপদ ও নির্ভরযোগ্য হোম ও অফিস শিফটিং সেবায় আপনার বিশ্বস্ত সহযোগী।"
      />

      <PageBanner
        title="আমাদের সম্পর্কে"
        subtitle="নিরাপদ ও নির্ভরযোগ্য স্থানান্তর সেবায় আপনার বিশ্বস্ত সহযোগী।"
        image={images.aboutBanner}
      />

      <section className="section-pad bg-white">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2">
          <FadeIn>
            <p className="mb-3 text-sm font-semibold tracking-wide text-orange">
              পরিচিতি
            </p>
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">
              MTS Movers Chattogram
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              MTS Movers Chattogram একটি হোম ও অফিস শিফটিং সেবা প্রদানকারী
              প্রতিষ্ঠান। আমাদের লক্ষ্য হলো গ্রাহকদের বাসা ও অফিস স্থানান্তরের
              প্রক্রিয়াকে সহজ, নিরাপদ এবং ঝামেলামুক্ত করা। দক্ষ কর্মী, পরিকল্পিত
              পরিবহন এবং যত্নসহকারে মালামাল ব্যবস্থাপনার মাধ্যমে আমরা প্রতিটি
              স্থানান্তরে গ্রাহকের আস্থা অর্জনে কাজ করি।
            </p>
            <p className="mt-4 text-muted leading-relaxed">
              চট্টগ্রাম শহর ও প্রয়োজন অনুযায়ী অন্যান্য গন্তব্যে স্থানান্তর
              সেবা দিতে আমরা প্রস্তুত। আপনার প্রয়োজন জানিয়ে যোগাযোগ করুন—আমরা
              সাহায্য করতে আছি।
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="overflow-hidden rounded-3xl">
              <img
                src={images.whyChoose}
                alt="MTS Movers দল কাজ করছে"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-site">
          <SectionHeading title="লক্ষ্য ও ভবিষ্যৎ পরিকল্পনা" />
          <div className="grid gap-6 md:grid-cols-2">
            <FadeIn>
              <div className="h-full rounded-3xl border border-teal/10 bg-white p-8">
                <span className="inline-block rounded-full bg-teal-light px-3 py-1 text-xs font-bold text-teal">
                  Mission
                </span>
                <h3 className="mt-4 text-xl font-bold text-ink">আমাদের লক্ষ্য</h3>
                <p className="mt-3 text-muted leading-relaxed">
                  গ্রাহকদের জন্য নিরাপদ, সহজ এবং সাশ্রয়ী স্থানান্তর সেবা নিশ্চিত
                  করা।
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="h-full rounded-3xl border border-orange/20 bg-orange-light/50 p-8">
                <span className="inline-block rounded-full bg-orange/15 px-3 py-1 text-xs font-bold text-orange">
                  Vision
                </span>
                <h3 className="mt-4 text-xl font-bold text-ink">
                  আমাদের ভবিষ্যৎ পরিকল্পনা
                </h3>
                <p className="mt-3 text-muted leading-relaxed">
                  নির্ভরযোগ্য সেবা ও গ্রাহক সন্তুষ্টির মাধ্যমে একটি পরিচিত ও
                  বিশ্বস্ত মুভিং সার্ভিস ব্র্যান্ড হিসেবে প্রতিষ্ঠিত হওয়া।
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-site">
          <SectionHeading
            title="আমাদের শক্তি"
            subtitle="যে গুণাবলী আমাদের সেবাকে নির্ভরযোগ্য করে তোলে।"
          />
          <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {strengths.map((item, i) => {
              const Icon = strengthIcons[i] || Users
              return (
                <StaggerItem key={item.title}>
                  <div className="h-full rounded-2xl border border-teal/10 bg-surface p-6 transition hover:border-teal/30">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-bold text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm text-muted">{item.description}</p>
                  </div>
                </StaggerItem>
              )
            })}
          </StaggerContainer>
        </div>
      </section>

      <section className="section-pad bg-teal-light/40">
        <div className="container-site">
          <SectionHeading title="কাজের গ্যালারি" />
          <StaggerContainer className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {images.gallery.slice(0, 4).map((item) => (
              <StaggerItem key={item.src}>
                <img
                  src={item.src}
                  alt={item.alt}
                  className="aspect-square w-full rounded-2xl object-cover"
                  loading="lazy"
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CTASection
        title="আপনার স্থানান্তরের পরিকল্পনা আমাদের জানান।"
        subtitle="বাসা বা অফিস—আপনার প্রয়োজন অনুযায়ী সেবা পেতে আজই যোগাযোগ করুন।"
      />
    </>
  )
}

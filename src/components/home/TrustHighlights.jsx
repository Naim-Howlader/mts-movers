import { Clock3, PackageCheck, Users, Wallet } from 'lucide-react'
import StaggerContainer, { StaggerItem } from '../animations/StaggerContainer'

const items = [
  {
    icon: Users,
    title: 'অভিজ্ঞ কর্মী',
    description: 'দক্ষ দল দিয়ে যত্নসহকারে মালামাল স্থানান্তর।',
  },
  {
    icon: PackageCheck,
    title: 'নিরাপদ প্যাকেজিং',
    description: 'ভঙ্গুর সামগ্রী সুরক্ষিত রাখার ব্যবস্থা।',
  },
  {
    icon: Clock3,
    title: 'সময়মতো ডেলিভারি',
    description: 'নির্ধারিত সময়ে পৌঁছানোর চেষ্টা।',
  },
  {
    icon: Wallet,
    title: 'সাশ্রয়ী সেবা',
    description: 'স্বচ্ছ ও যৌক্তিক মূল্যে সেবা।',
  },
]

export default function TrustHighlights() {
  return (
    <section className="relative z-10 -mt-8 px-4 sm:-mt-10 sm:px-6 lg:px-8">
      <StaggerContainer className="container-site grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
        {items.map((item) => (
          <StaggerItem key={item.title}>
            <div className="flex h-full gap-3 rounded-2xl border border-teal/10 bg-white p-5 shadow-lg shadow-teal/5 transition hover:-translate-y-0.5 hover:shadow-xl">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-light text-teal">
                <item.icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-bold text-ink">{item.title}</h3>
                <p className="mt-1 text-sm text-muted">{item.description}</p>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  )
}

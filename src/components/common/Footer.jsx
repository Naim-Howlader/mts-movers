import { Link } from 'react-router-dom'
import { MapPin, MessageCircle, Phone, Clock } from 'lucide-react'
import Logo from './Logo'
import DeveloperSignature from './DeveloperSignature'
import { business } from '../../config/business'
import { services } from '../../data/services'
import { buildWhatsAppUrl } from '../../utils/whatsapp'

const navLinks = [
  { to: '/', label: 'হোম' },
  { to: '/about', label: 'আমাদের সম্পর্কে' },
  { to: '/services', label: 'আমাদের সেবাসমূহ' },
  { to: '/get-estimate', label: 'শিফটিং কোটেশন' },
  { to: '/moving-activities', label: 'চলমান কার্যক্রম' },
  { to: '/contact', label: 'যোগাযোগ' },
]

function FacebookIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H9v3h2v7h3v-7h2.2l.8-3H14V9z" />
    </svg>
  )
}

function InstagramIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function Footer() {
  const serviceLinks = services.slice(0, 4)

  return (
    <footer className="border-t border-teal/10 bg-ink text-white">
      <div className="container-site section-pad !pb-10 !pt-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo light size="lg" />
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              {business.tagline}. নিরাপদ প্যাকেজিং, দক্ষ কর্মী এবং নির্ভরযোগ্য
              পরিবহনে আপনার স্থানান্তর সহজ করি।
            </p>
            <div className="mt-5 flex gap-3">
              {business.facebookUrl ? (
                <a
                  href={business.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-teal"
                  aria-label="Facebook"
                >
                  <FacebookIcon className="h-4 w-4" />
                </a>
              ) : null}
              {business.instagramUrl ? (
                <a
                  href={business.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-teal"
                  aria-label="Instagram"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
              ) : null}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold tracking-wide text-orange">
              গুরুত্বপূর্ণ লিংক
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-white/75 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold tracking-wide text-orange">
              আমাদের সেবাসমূহ
            </h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((s) => (
                <li key={s.id}>
                  <Link
                    to="/services"
                    className="text-sm text-white/75 transition hover:text-white"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold tracking-wide text-orange">
              যোগাযোগের তথ্য
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li>
                <a
                  href={`tel:${business.phoneNumber}`}
                  className="inline-flex items-start gap-2 transition hover:text-white"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                  <span>{business.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(business.defaultWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 transition hover:text-white"
                >
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                  <span>WhatsApp</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                <span>{business.address}</span>
              </li>
              <li className="inline-flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                <span>
                  {business.businessHours}
                  <br />
                  <span className="text-white/55">{business.businessHoursNote}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#053f3c]">
        <div className="container-site flex flex-col items-center justify-between gap-4 px-4 py-5 sm:flex-row sm:items-center sm:gap-6 sm:px-6 lg:px-8">
          <p className="text-center text-xs text-white/50 sm:text-left">
            © 2026 {business.fullName}. সর্বস্বত্ব সংরক্ষিত।
          </p>
          <DeveloperSignature />
        </div>
      </div>
    </footer>
  )
}

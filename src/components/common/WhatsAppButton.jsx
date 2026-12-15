import { MessageCircle } from 'lucide-react'
import { business } from '../../config/business'
import { buildWhatsAppUrl } from '../../utils/whatsapp'

export default function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl(business.defaultWhatsAppMessage)}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-pulse fixed bottom-5 right-4 z-[1200] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:brightness-105 sm:bottom-6 sm:right-6"
      aria-label="WhatsApp এ যোগাযোগ করুন"
      title="WhatsApp এ যোগাযোগ করুন"
    >
      <MessageCircle className="h-7 w-7" fill="currentColor" strokeWidth={1.5} />
      <span className="sr-only">WhatsApp এ যোগাযোগ করুন</span>
    </a>
  )
}

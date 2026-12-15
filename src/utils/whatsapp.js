import { business } from '../config/business'

/** Normalize to digits only for wa.me */
export function normalizePhone(phone = business.whatsappNumber) {
  return String(phone).replace(/\D/g, '')
}

export function buildWhatsAppUrl(message, phone = business.whatsappNumber) {
  const number = normalizePhone(phone)
  const base = `https://wa.me/${number}`
  if (!message) return base
  return `${base}?text=${encodeURIComponent(message)}`
}

export function buildInquiryMessage(values) {
  const lines = [
    'আসসালামু আলাইকুম,',
    'আমি MTS Movers Chattogram এ শিফটিং সেবার জন্য যোগাযোগ করছি।',
    '',
    `নাম: ${values.name || '—'}`,
    `মোবাইল: ${values.phone || '—'}`,
    `শিফটিংয়ের ধরন: ${values.shiftType || '—'}`,
    `বর্তমান ঠিকানা: ${values.fromAddress || '—'}`,
    `নতুন ঠিকানা: ${values.toAddress || '—'}`,
    `সম্ভাব্য তারিখ: ${values.date || '—'}`,
  ]

  if (values.notes) {
    lines.push(`অতিরিক্ত তথ্য: ${values.notes}`)
  }

  lines.push('', 'অনুগ্রহ করে যোগাযোগ করবেন। ধন্যবাদ।')
  return lines.join('\n')
}

export function openWhatsApp(message, phone) {
  const url = buildWhatsAppUrl(message, phone)
  window.open(url, '_blank', 'noopener,noreferrer')
}

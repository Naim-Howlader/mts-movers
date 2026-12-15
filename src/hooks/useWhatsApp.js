import { useCallback } from 'react'
import { business } from '../config/business'
import { buildInquiryMessage, openWhatsApp } from '../utils/whatsapp'

export function useWhatsApp() {
  const openChat = useCallback((customMessage) => {
    openWhatsApp(customMessage || business.defaultWhatsAppMessage)
  }, [])

  const openInquiry = useCallback((formValues) => {
    openWhatsApp(buildInquiryMessage(formValues))
  }, [])

  const openBooking = useCallback(() => {
    openWhatsApp(
      'আসসালামু আলাইকুম, আমি একটি শিফটিং বুক করতে চাই। বিস্তারিত জানতে চাই।',
    )
  }, [])

  return { openChat, openInquiry, openBooking }
}

export default useWhatsApp

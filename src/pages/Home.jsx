import SEO from '../components/common/SEO'
import CTASection from '../components/common/CTASection'
import HeroSection from '../components/home/HeroSection'
import TrustHighlights from '../components/home/TrustHighlights'
import PromotionalVideoSection from '../components/home/PromotionalVideoSection'
import ServicesPreview from '../components/home/ServicesPreview'
import WhyChooseUs from '../components/home/WhyChooseUs'
import MovingProcess from '../components/home/MovingProcess'
import MovingGallery from '../components/home/MovingGallery'
import ServiceAreas from '../components/home/ServiceAreas'
import FAQSection from '../components/home/FAQSection'

export default function Home() {
  return (
    <>
      <SEO
        path="/"
        description="MTS Movers Chattogram — চট্টগ্রামে বাসা ও অফিস স্থানান্তর, ফার্নিচার মুভিং, প্যাকেজিং, লোডিং ও আনলোডিং সেবার জন্য যোগাযোগ করুন।"
      />
      <HeroSection />
      <TrustHighlights />
      <PromotionalVideoSection />
      <ServicesPreview />
      <WhyChooseUs />
      <MovingProcess />
      <MovingGallery />
      <ServiceAreas />
      <CTASection />
      <FAQSection />
    </>
  )
}

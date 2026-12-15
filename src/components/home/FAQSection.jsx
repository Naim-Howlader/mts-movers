import { Collapse } from 'antd'
import SectionHeading from '../common/SectionHeading'
import FadeIn from '../animations/FadeIn'
import { faqs } from '../../data/faqs'

export default function FAQSection() {
  const items = faqs.map((faq) => ({
    key: faq.key,
    label: (
      <span className="font-semibold text-ink">{faq.question}</span>
    ),
    children: <p className="text-muted leading-relaxed">{faq.answer}</p>,
  }))

  return (
    <section className="section-pad bg-white">
      <div className="container-site max-w-3xl">
        <SectionHeading
          eyebrow="প্রশ্নোত্তর"
          title="সাধারণ জিজ্ঞাসা"
          subtitle="শিফটিং সেবা নিয়ে প্রায়শই জিজ্ঞাসিত কিছু প্রশ্নের উত্তর।"
        />

        <FadeIn>
          <Collapse
            accordion
            bordered={false}
            items={items}
            className="mts-faq overflow-hidden rounded-2xl bg-teal-light/40 [&_.ant-collapse-item]:border-teal/10 [&_.ant-collapse-header]:!items-center [&_.ant-collapse-content-box]:!pt-0"
          />
        </FadeIn>
      </div>
    </section>
  )
}

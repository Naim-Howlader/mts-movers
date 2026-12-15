import SectionHeading from '../common/SectionHeading'
import StaggerContainer, { StaggerItem } from '../animations/StaggerContainer'
import { images } from '../../data/images'

export default function MovingGallery() {
  return (
    <section className="section-pad bg-white">
      <div className="container-site">
        <SectionHeading
          eyebrow="গ্যালারি"
          title="আমাদের কাজের কিছু মুহূর্ত"
          subtitle="ট্রাক, কর্মী, প্যাকেজিং ও স্থানান্তরের বাস্তব কার্যক্রমের ঝলক।"
        />

        <StaggerContainer className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
          {images.gallery.map((item, index) => (
            <StaggerItem
              key={item.src}
              className={`${
                index === 0 || index === 5 ? 'md:col-span-2 md:row-span-1' : ''
              }`}
            >
              <figure className="group relative aspect-[4/3] overflow-hidden rounded-2xl">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <figcaption className="absolute inset-0 flex items-end bg-gradient-to-t from-teal-deep/80 via-transparent to-transparent p-4 opacity-0 transition group-hover:opacity-100">
                  <span className="text-sm font-medium text-white">{item.alt}</span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}

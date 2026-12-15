/**
 * Central image URLs — replace with company photos later.
 * Sources: Unsplash (royalty-free stock photography).
 */
const u = (id, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

export const images = {
  hero: u('photo-1600518464441-9154a4dea21b', 1800),
  heroAlt: u('photo-1600880292203-757bb62b4baf', 1400),
  whyChoose: u('photo-1600880292089-90a7e086ee0c', 1000),
  aboutBanner: u('photo-1566576912321-d58ddd7a6088', 1600),
  servicesBanner: u('photo-1600518464441-9154a4dea21b', 1600),
  contactBanner: u('photo-1586528116311-ad8dd3c8310d', 1600),
  ctaTruck: u('photo-1519003722824-194d4455a60c', 900),
  process: u('photo-1605745341112-85968b19335b', 1000),

  services: {
    home: u('photo-1600880292089-90a7e086ee0c', 900),
    office: u('photo-1497366216548-37526070297c', 900),
    furniture: u('photo-1555041469-a586c61ea9bc', 900),
    packing: u('photo-1600518464441-9154a4dea21b', 900),
    loading: u('photo-1600880292203-757bb62b4baf', 900),
    transport: u('photo-1519003722824-194d4455a60c', 900),
    local: u('photo-1566576912321-d58ddd7a6088', 900),
  },

  gallery: [
    {
      src: u('photo-1600518464441-9154a4dea21b', 800),
      alt: 'মুভিং ট্রাকে আসবাবপত্র লোড করা হচ্ছে',
    },
    {
      src: u('photo-1600880292203-757bb62b4baf', 800),
      alt: 'কর্মীরা একসাথে আসবাবপত্র বহন করছেন',
    },
    {
      src: u('photo-1600880292089-90a7e086ee0c', 800),
      alt: 'বাসা স্থানান্তরের প্রস্তুতি',
    },
    {
      src: u('photo-1605745341112-85968b19335b', 800),
      alt: 'প্যাকেজিং বক্স ও মালামাল',
    },
    {
      src: u('photo-1497366216548-37526070297c', 800),
      alt: 'অফিস স্থানান্তরের পরিবেশ',
    },
    {
      src: u('photo-1519003722824-194d4455a60c', 800),
      alt: 'পরিবহন ট্রাক',
    },
    {
      src: u('photo-1555041469-a586c61ea9bc', 800),
      alt: 'ফার্নিচার স্থানান্তর',
    },
    {
      src: u('photo-1586528116311-ad8dd3c8310d', 800),
      alt: 'গোডাউন ও লজিস্টিক্স কার্যক্রম',
    },
  ],
}

export default images

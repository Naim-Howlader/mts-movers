import { Helmet } from 'react-helmet-async'
import { business } from '../../config/business'

export default function SEO({
  title,
  description = business.description,
  path = '/',
}) {
  const fullTitle = title
    ? `${title} | ${business.fullName}`
    : `${business.fullName} | হোম ও অফিস শিফটিং সার্ভিস`

  const url = `https://mtsmovers.example${path}`

  return (
    <Helmet>
      <html lang="bn" />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="index,follow" />
      <link rel="canonical" href={url} />

      <meta property="og:type" content="website" />
      <meta property="og:locale" content="bn_BD" />
      <meta property="og:site_name" content={business.fullName} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  )
}

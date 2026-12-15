import { Link } from 'react-router-dom'
import SEO from '../components/common/SEO'

export default function NotFound() {
  return (
    <>
      <SEO title="পেজ পাওয়া যায়নি" path="/404" description="অনুরোধকৃত পেজটি পাওয়া যায়নি।" />
      <section className="flex min-h-[70vh] flex-col items-center justify-center px-4 pt-28 text-center">
        <p className="text-6xl font-bold text-teal">৪০৪</p>
        <h1 className="mt-4 text-2xl font-bold text-ink">পেজটি পাওয়া যায়নি</h1>
        <p className="mt-2 max-w-md text-muted">
          আপনি যে পেজটি খুঁজছেন তা নেই বা সরানো হয়েছে। হোমপেজে ফিরে যান।
        </p>
        <Link
          to="/"
          className="mt-8 rounded-xl bg-teal px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-deep"
        >
          হোমে ফিরে যান
        </Link>
      </section>
    </>
  )
}

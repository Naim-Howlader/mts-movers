import { motion, useReducedMotion } from 'framer-motion'
import { formatBdt } from '../../utils/estimateCalculator'
import StepNav from './StepNav'

function Row({ label, value, strong }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-teal/10 py-2.5 last:border-0">
      <span className="text-sm text-muted">{label}</span>
      <span className={`text-sm ${strong ? 'font-bold text-ink' : 'font-semibold text-ink'}`}>
        {value}
      </span>
    </div>
  )
}

export default function EstimateSummary({ estimate, onNext, onBack }) {
  const reduce = useReducedMotion()

  return (
    <div>
      <h2 className="text-xl font-bold text-ink sm:text-2xl">
        আপনার সম্ভাব্য শিফটিং খরচ
      </h2>
      <p className="mt-2 text-sm text-muted">
        নিচের হিসাব স্বয়ংক্রিয়ভাবে তৈরি — সব মূল্য ডেমো/আনুমানিক।
      </p>

      <motion.div
        key={`${estimate.estimatedMin}-${estimate.estimatedMax}`}
        initial={reduce ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-6 overflow-hidden rounded-3xl border border-teal/15 bg-white shadow-sm"
      >
        <div className="bg-gradient-to-r from-teal-deep to-teal px-5 py-6 text-center text-white">
          <p className="text-xs font-semibold tracking-wide text-orange-light">
            আনুমানিক মূল্য পরিসর (ডেমো)
          </p>
          <p className="mt-2 text-3xl font-bold sm:text-4xl">
            {formatBdt(estimate.estimatedMin)} – {formatBdt(estimate.estimatedMax)}
          </p>
          <p className="mx-auto mt-3 max-w-lg text-xs text-white/80">
            এটি একটি আনুমানিক ডেমো মূল্য। প্রকৃত মূল্য মালামালের পরিমাণ, দূরত্ব, পরিবহন
            এবং অন্যান্য প্রয়োজন অনুযায়ী পরিবর্তিত হতে পারে।
          </p>
        </div>

        <div className="px-5 py-4">
          <Row label="বেস চার্জ" value={formatBdt(estimate.baseCharge)} />
          <Row
            label={`দূরত্ব চার্জ (${estimate.distanceKm} কিমি)`}
            value={formatBdt(estimate.distanceCharge)}
          />
          <Row
            label={`মালামাল চার্জ (${estimate.inventoryCount} টি)`}
            value={formatBdt(estimate.inventoryCharge)}
          />
          <Row label="অতিরিক্ত সেবা" value={formatBdt(estimate.servicesCharge)} />
          <Row label="তলা/হ্যান্ডলিং" value={formatBdt(estimate.floorHandlingCharge)} />
          <Row label="জটিলতা বাফার (৩%)" value={formatBdt(estimate.complexityCharge)} />
          <Row label="মোট (মধ্যম)" value={formatBdt(estimate.total)} strong />
          <Row
            label="আনুমানিক পরিসর"
            value={`${formatBdt(estimate.estimatedMin)} – ${formatBdt(estimate.estimatedMax)}`}
            strong
          />
        </div>
      </motion.div>

      <StepNav onBack={onBack} onNext={onNext} nextLabel="কোটেশন রিভিউ দেখুন" />
    </div>
  )
}

import dayjs from 'dayjs'
import { shiftingTypes, timeSlots } from '../../config/estimationPricing'
import { chattogramAreas } from '../../data/chattogramAreas'
import { formatBdt } from '../../utils/estimateCalculator'
import StepNav from './StepNav'

function areaName(id) {
  return chattogramAreas.find((a) => a.id === id)?.nameBn || id
}

function typeName(id) {
  return shiftingTypes.find((t) => t.id === id)?.title || id
}

function timeLabel(id) {
  return timeSlots.find((t) => t.id === id)?.label || id
}

export default function QuotationReview({ state, estimate, onConfirm, onBack }) {
  return (
    <div>
      <h2 className="text-xl font-bold text-ink sm:text-2xl">আপনার শিফটিং কোটেশন</h2>
      <p className="mt-2 text-sm text-muted">
        রিভিউ করুন। এটি ডেমো কোটেশন — অফিসিয়াল কোম্পানি কোটেশন নয়।
      </p>

      <div
        id="mts-quotation-print"
        className="mt-6 space-y-4 rounded-3xl border border-teal/15 bg-white p-5 shadow-sm sm:p-7"
      >
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-teal/10 pb-4">
          <div>
            <p className="text-xs font-bold tracking-wide text-orange">MTS MOVERS CHATTOGRAM</p>
            <h3 className="text-lg font-bold text-ink">ডেমো শিফটিং কোটেশন</h3>
          </div>
          <span className="rounded-full bg-orange-light px-3 py-1 text-[11px] font-bold text-orange">
            DEMO QUOTE
          </span>
        </div>

        <section>
          <h4 className="mb-2 text-sm font-bold text-teal">শিফটিং বিবরণ</h4>
          <dl className="grid gap-2 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted">ধরন</dt>
              <dd className="font-semibold">{typeName(state.shiftingType)}</dd>
            </div>
            <div>
              <dt className="text-muted">আনুমানিক দূরত্ব</dt>
              <dd className="font-semibold">{estimate.distanceKm} কিমি</dd>
            </div>
            <div>
              <dt className="text-muted">পিকআপ</dt>
              <dd className="font-semibold">
                {areaName(state.fromArea)} — {state.fromAddress}
              </dd>
            </div>
            <div>
              <dt className="text-muted">গন্তব্য</dt>
              <dd className="font-semibold">
                {areaName(state.toArea)} — {state.toAddress}
              </dd>
            </div>
            <div>
              <dt className="text-muted">তারিখ</dt>
              <dd className="font-semibold">
                {state.date ? dayjs(state.date).format('DD/MM/YYYY') : '—'} ·{' '}
                {timeLabel(state.timeSlot)}
              </dd>
            </div>
          </dl>
        </section>

        <section>
          <h4 className="mb-2 text-sm font-bold text-teal">নির্বাচিত মালামাল</h4>
          <ul className="space-y-1.5 text-sm">
            {estimate.inventoryDetails.map((item) => (
              <li key={item.id} className="flex justify-between gap-3">
                <span>
                  {item.nameBn} × {item.quantity}
                </span>
                <span className="font-semibold">{formatBdt(item.subtotal)}</span>
              </li>
            ))}
          </ul>
        </section>

        {estimate.serviceDetails.length > 0 ? (
          <section>
            <h4 className="mb-2 text-sm font-bold text-teal">অতিরিক্ত সেবা</h4>
            <ul className="space-y-1.5 text-sm">
              {estimate.serviceDetails.map((s) => (
                <li key={s.id} className="flex justify-between gap-3">
                  <span>{s.title}</span>
                  <span className="font-semibold">{formatBdt(s.price)}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section>
          <h4 className="mb-2 text-sm font-bold text-teal">গ্রাহক তথ্য</h4>
          <p className="text-sm">
            <span className="font-semibold">{state.customerName}</span>
            <span className="text-muted"> · {state.mobile}</span>
          </p>
        </section>

        <section className="rounded-2xl bg-teal-light/50 p-4">
          <h4 className="mb-2 text-sm font-bold text-teal">মূল্য সারাংশ</h4>
          <ul className="space-y-1 text-sm">
            <li className="flex justify-between">
              <span>বেস</span>
              <span>{formatBdt(estimate.baseCharge)}</span>
            </li>
            <li className="flex justify-between">
              <span>দূরত্ব</span>
              <span>{formatBdt(estimate.distanceCharge)}</span>
            </li>
            <li className="flex justify-between">
              <span>মালামাল</span>
              <span>{formatBdt(estimate.inventoryCharge)}</span>
            </li>
            <li className="flex justify-between">
              <span>সেবা</span>
              <span>{formatBdt(estimate.servicesCharge)}</span>
            </li>
            <li className="flex justify-between">
              <span>তলা/হ্যান্ডলিং</span>
              <span>{formatBdt(estimate.floorHandlingCharge)}</span>
            </li>
            <li className="mt-2 flex justify-between border-t border-teal/20 pt-2 text-base font-bold">
              <span>আনুমানিক পরিসর</span>
              <span className="text-orange">
                {formatBdt(estimate.estimatedMin)} – {formatBdt(estimate.estimatedMax)}
              </span>
            </li>
          </ul>
        </section>
      </div>

      <StepNav
        onBack={onBack}
        onNext={onConfirm}
        backLabel="তথ্য পরিবর্তন করুন"
        nextLabel="ডেমো বুকিং নিশ্চিত করুন"
      />
    </div>
  )
}

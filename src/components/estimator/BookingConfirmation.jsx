import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { CheckCircle2, Download, Home, RefreshCw, Loader2 } from 'lucide-react'
import dayjs from 'dayjs'
import { message } from 'antd'
import { shiftingTypes, timeSlots } from '../../config/estimationPricing'
import { chattogramAreas } from '../../data/chattogramAreas'
import { formatBdt } from '../../utils/estimateCalculator'
import { downloadQuotationInvoice } from '../../utils/quotationDocument'
import QuotationInvoice from './QuotationInvoice'

function areaName(id) {
  return chattogramAreas.find((a) => a.id === id)?.nameBn || id
}

export default function BookingConfirmation({
  reference,
  state,
  estimate,
  onRestart,
}) {
  const reduce = useReducedMotion()
  const invoiceRef = useRef(null)
  const [downloading, setDownloading] = useState(false)

  const handleDownload = async () => {
    if (downloading) return
    setDownloading(true)
    const hide = message.loading('PDF তৈরি হচ্ছে...', 0)
    try {
      await downloadQuotationInvoice({
        reference,
        invoiceElement: invoiceRef.current,
      })
      hide()
      message.success('কোটেশন PDF ডাউনলোড হয়েছে')
    } catch (err) {
      console.error(err)
      hide()
      message.error('PDF তৈরি করা যায়নি। আবার চেষ্টা করুন।')
    } finally {
      setDownloading(false)
    }
  }

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45 }}
      className="text-center"
    >
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-light text-teal">
        <CheckCircle2 className="h-9 w-9" />
      </div>
      <h2 className="mt-4 text-2xl font-bold text-ink sm:text-3xl">
        আপনার ডেমো বুকিং সম্পন্ন হয়েছে!
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-sm text-muted sm:text-base">
        আপনার শিফটিং সংক্রান্ত তথ্য সফলভাবে ডেমো হিসেবে প্রস্তুত হয়েছে। এটি কোনো প্রকৃত
        বুকিং বা নিশ্চিত সেবা অনুরোধ নয়।
      </p>

      <div className="mt-4 inline-flex rounded-full bg-orange px-4 py-1.5 text-xs font-bold tracking-wide text-white">
        DEMO BOOKING — NOT A REAL REQUEST
      </div>

      <div className="mx-auto mt-8 max-w-xl rounded-3xl border border-teal/15 bg-white p-5 text-left shadow-sm sm:p-7">
        <p className="text-xs font-semibold text-muted">ডেমো রেফারেন্স নম্বর</p>
        <p className="mt-1 font-mono text-lg font-bold text-teal">{reference}</p>

        <dl className="mt-5 space-y-2.5 text-sm">
          <div className="flex justify-between gap-3">
            <dt className="text-muted">নাম</dt>
            <dd className="font-semibold">{state.customerName}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted">শিফটিং ধরন</dt>
            <dd className="font-semibold">
              {shiftingTypes.find((t) => t.id === state.shiftingType)?.title}
            </dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted">পিকআপ</dt>
            <dd className="text-right font-semibold">{areaName(state.fromArea)}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted">গন্তব্য</dt>
            <dd className="text-right font-semibold">{areaName(state.toArea)}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted">তারিখ</dt>
            <dd className="font-semibold">
              {state.date ? dayjs(state.date).format('DD/MM/YYYY') : '—'} ·{' '}
              {timeSlots.find((t) => t.id === state.timeSlot)?.label}
            </dd>
          </div>
          <div className="flex justify-between gap-3 border-t border-teal/10 pt-3">
            <dt className="text-muted">আনুমানিক মূল্য</dt>
            <dd className="font-bold text-orange">
              {formatBdt(estimate.estimatedMin)} – {formatBdt(estimate.estimatedMax)}
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={handleDownload}
          disabled={downloading}
          className="inline-flex items-center gap-2 rounded-xl bg-teal px-5 py-3 text-sm font-bold text-white hover:bg-teal-deep disabled:cursor-wait disabled:opacity-70"
        >
          {downloading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Download className="h-4 w-4" />
          )}
          {downloading ? 'PDF তৈরি হচ্ছে...' : 'কোটেশন ডাউনলোড করুন'}
        </button>
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex items-center gap-2 rounded-xl border border-teal/20 bg-white px-5 py-3 text-sm font-semibold text-ink hover:bg-surface"
        >
          <RefreshCw className="h-4 w-4" />
          নতুন কোটেশন তৈরি করুন
        </button>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-orange px-5 py-3 text-sm font-bold text-white hover:brightness-110"
        >
          <Home className="h-4 w-4" />
          হোম পেজে ফিরে যান
        </Link>
      </div>

      {/* Off-screen invoice for PDF capture — must remain in DOM and laid out */}
      <div
        aria-hidden
        className="pointer-events-none fixed top-0 left-[-10000px] z-[-1] overflow-hidden"
      >
        <QuotationInvoice
          invoiceRef={invoiceRef}
          reference={reference}
          state={state}
          estimate={estimate}
        />
      </div>
    </motion.div>
  )
}

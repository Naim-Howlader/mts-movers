import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { message } from 'antd'
import SEO from '../components/common/SEO'
import EstimatorHero from '../components/estimator/EstimatorHero'
import EstimatorStepper from '../components/estimator/EstimatorStepper'
import ShiftingTypeStep from '../components/estimator/ShiftingTypeStep'
import LocationStep from '../components/estimator/LocationStep'
import InventoryStep from '../components/estimator/InventoryStep'
import AdditionalServicesStep from '../components/estimator/AdditionalServicesStep'
import ScheduleStep from '../components/estimator/ScheduleStep'
import CustomerInformationStep from '../components/estimator/CustomerInformationStep'
import EstimateSummary from '../components/estimator/EstimateSummary'
import QuotationReview from '../components/estimator/QuotationReview'
import BookingConfirmation from '../components/estimator/BookingConfirmation'
import { calculateEstimate } from '../utils/estimateCalculator'
import { generateDemoReference } from '../utils/generateReference'

const initialState = {
  shiftingType: null,
  fromArea: null,
  toArea: null,
  fromAddress: '',
  toAddress: '',
  fromFloor: 0,
  toFloor: 0,
  fromElevator: false,
  toElevator: false,
  inventory: {},
  selectedServices: [],
  date: null,
  timeSlot: null,
  notes: '',
  customerName: '',
  mobile: '',
  whatsapp: '',
  email: '',
  infoConfirmed: false,
}

export default function GetEstimate() {
  const [started, setStarted] = useState(false)
  const [step, setStep] = useState(1)
  const [form, setForm] = useState(initialState)
  const [reference, setReference] = useState(null)
  const wizardRef = useRef(null)
  const reduce = useReducedMotion()

  const estimate = useMemo(() => calculateEstimate(form), [form])

  const patch = (partial) => setForm((prev) => ({ ...prev, ...partial }))

  const go = (next) => {
    setStep(next)
    requestAnimationFrame(() => {
      wizardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const startWizard = () => {
    setStarted(true)
    setStep(1)
    setTimeout(() => {
      wizardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 50)
  }

  const restart = () => {
    setForm(initialState)
    setReference(null)
    setStep(1)
    setStarted(true)
    message.info('নতুন ডেমো কোটেশন শুরু হয়েছে')
  }

  const confirmBooking = () => {
    setReference(generateDemoReference())
    go(9)
    message.success('ডেমো বুকিং তৈরি হয়েছে — এটি প্রকৃত অনুরোধ নয়')
  }

  const toggleService = (id) => {
    setForm((prev) => {
      const exists = prev.selectedServices.includes(id)
      return {
        ...prev,
        selectedServices: exists
          ? prev.selectedServices.filter((s) => s !== id)
          : [...prev.selectedServices, id],
      }
    })
  }

  const changeQty = (itemId, qty) => {
    setForm((prev) => ({
      ...prev,
      inventory: {
        ...prev.inventory,
        [itemId]: Math.max(0, qty),
      },
    }))
  }

  return (
    <>
      <SEO
        title="শিফটিং কোটেশন"
        path="/get-estimate"
        description="MTS Movers Chattogram — সহজেই আনুমানিক শিফটিং খরচ জানুন। ডেমো স্মার্ট কোটেশন সিস্টেম।"
      />

      <EstimatorHero onStart={startWizard} />

      {started ? (
        <section ref={wizardRef} className="section-pad bg-surface scroll-mt-20">
          <div className="container-site">
            <div className="mb-6 rounded-2xl border border-orange/25 bg-orange-light/50 px-4 py-3 text-center text-sm font-semibold text-ink">
              ডেমো স্মার্ট কোটেশন — কোনো তথ্য সার্ভারে সংরক্ষণ বা পাঠানো হয় না
            </div>

            <div className="mb-6">
              <EstimatorStepper currentStep={step} />
            </div>

            <div className="rounded-3xl border border-teal/10 bg-white p-4 shadow-sm sm:p-6 lg:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={reduce ? false : { opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? undefined : { opacity: 0, x: -16 }}
                  transition={{ duration: 0.28 }}
                >
                  {step === 1 && (
                    <ShiftingTypeStep
                      value={form.shiftingType}
                      onChange={(shiftingType) => patch({ shiftingType })}
                      onNext={() => go(2)}
                      onBack={() => {}}
                    />
                  )}
                  {step === 2 && (
                    <LocationStep
                      values={form}
                      onChange={patch}
                      onNext={() => go(3)}
                      onBack={() => go(1)}
                    />
                  )}
                  {step === 3 && (
                    <InventoryStep
                      inventory={form.inventory}
                      onChangeQty={changeQty}
                      onNext={() => go(4)}
                      onBack={() => go(2)}
                    />
                  )}
                  {step === 4 && (
                    <AdditionalServicesStep
                      selected={form.selectedServices}
                      onToggle={toggleService}
                      onNext={() => go(5)}
                      onBack={() => go(3)}
                    />
                  )}
                  {step === 5 && (
                    <ScheduleStep
                      values={form}
                      onChange={patch}
                      onNext={() => go(6)}
                      onBack={() => go(4)}
                    />
                  )}
                  {step === 6 && (
                    <CustomerInformationStep
                      values={form}
                      onChange={patch}
                      onNext={() => go(7)}
                      onBack={() => go(5)}
                    />
                  )}
                  {step === 7 && (
                    <EstimateSummary
                      estimate={estimate}
                      onNext={() => go(8)}
                      onBack={() => go(6)}
                    />
                  )}
                  {step === 8 && (
                    <QuotationReview
                      state={form}
                      estimate={estimate}
                      onConfirm={confirmBooking}
                      onBack={() => go(1)}
                    />
                  )}
                  {step === 9 && reference && (
                    <BookingConfirmation
                      reference={reference}
                      state={form}
                      estimate={estimate}
                      onRestart={restart}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}

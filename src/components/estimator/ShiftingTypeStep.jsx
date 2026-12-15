import { Home, Building2, Sofa, Check } from 'lucide-react'
import { motion } from 'framer-motion'
import { shiftingTypes } from '../../config/estimationPricing'
import StepNav from './StepNav'

const icons = { Home, Building2, Sofa }

export default function ShiftingTypeStep({ value, onChange, onNext, onBack }) {
  return (
    <div>
      <h2 className="text-xl font-bold text-ink sm:text-2xl">
        আপনি কী ধরনের শিফটিং করতে চান?
      </h2>
      <p className="mt-2 text-sm text-muted">একটি অপশন নির্বাচন করুন।</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {shiftingTypes.map((type) => {
          const Icon = icons[type.icon] || Home
          const selected = value === type.id
          return (
            <motion.button
              key={type.id}
              type="button"
              whileHover={{ y: -3 }}
              onClick={() => onChange(type.id)}
              className={`relative rounded-2xl border p-5 text-left transition ${
                selected
                  ? 'border-orange bg-orange-light/50 ring-2 ring-orange/40 shadow-md'
                  : 'border-teal/15 bg-white hover:border-teal/35'
              }`}
            >
              {selected ? (
                <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-orange text-white">
                  <Check className="h-3.5 w-3.5" />
                </span>
              ) : null}
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                  selected ? 'bg-orange text-white' : 'bg-teal-light text-teal'
                }`}
              >
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-ink">{type.title}</h3>
              <p className="mt-1 text-xs font-semibold text-orange">{type.english}</p>
              <p className="mt-2 text-sm text-muted">{type.description}</p>
            </motion.button>
          )
        })}
      </div>

      <StepNav hideBack onBack={onBack} onNext={onNext} disableNext={!value} />
    </div>
  )
}

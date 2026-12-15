import { Check } from 'lucide-react'
import { estimateServices } from '../../data/estimateServices'
import { formatBdt } from '../../utils/estimateCalculator'
import StepNav from './StepNav'

export default function AdditionalServicesStep({
  selected,
  onToggle,
  onNext,
  onBack,
}) {
  return (
    <div>
      <h2 className="text-xl font-bold text-ink sm:text-2xl">
        আপনার কি অতিরিক্ত কোনো সেবা প্রয়োজন?
      </h2>
      <p className="mt-2 text-sm text-muted">
        একাধিক সেবা নির্বাচন করতে পারেন। সব মূল্য ডেমো।
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {estimateServices.map((service) => {
          const active = selected.includes(service.id)
          return (
            <button
              key={service.id}
              type="button"
              onClick={() => onToggle(service.id)}
              className={`rounded-2xl border p-4 text-left transition ${
                active
                  ? 'border-orange bg-orange-light/50 ring-2 ring-orange/30'
                  : 'border-teal/15 bg-white hover:border-teal/30'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-orange">{service.english}</p>
                  <h3 className="mt-0.5 font-bold text-ink">{service.title}</h3>
                  <p className="mt-1 text-sm text-muted">{service.description}</p>
                  <p className="mt-2 text-sm font-bold text-teal">
                    {formatBdt(service.price)}
                  </p>
                </div>
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${
                    active
                      ? 'border-orange bg-orange text-white'
                      : 'border-teal/25 bg-white'
                  }`}
                >
                  {active ? <Check className="h-3.5 w-3.5" /> : null}
                </span>
              </div>
            </button>
          )
        })}
      </div>

      <StepNav
        onBack={onBack}
        onNext={onNext}
        nextLabel="এগিয়ে যান"
      />
    </div>
  )
}

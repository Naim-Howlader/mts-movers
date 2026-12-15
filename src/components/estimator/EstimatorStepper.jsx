import { Check } from 'lucide-react'

const steps = [
  { id: 1, label: 'ধরন' },
  { id: 2, label: 'ঠিকানা' },
  { id: 3, label: 'মালামাল' },
  { id: 4, label: 'সেবা' },
  { id: 5, label: 'তারিখ' },
  { id: 6, label: 'তথ্য' },
  { id: 7, label: 'মূল্য' },
  { id: 8, label: 'রিভিউ' },
  { id: 9, label: 'নিশ্চিত' },
]

export default function EstimatorStepper({ currentStep }) {
  return (
    <div className="overflow-x-auto pb-1">
      <ol className="flex min-w-max items-center gap-1 sm:gap-2">
        {steps.map((step, index) => {
          const done = currentStep > step.id
          const active = currentStep === step.id
          return (
            <li key={step.id} className="flex items-center gap-1 sm:gap-2">
              <div
                className={`flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold transition sm:px-3 ${
                  active
                    ? 'bg-orange text-white shadow-sm'
                    : done
                      ? 'bg-teal text-white'
                      : 'bg-white text-muted ring-1 ring-teal/15'
                }`}
              >
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] ${
                    active || done ? 'bg-white/20' : 'bg-teal-light text-teal'
                  }`}
                >
                  {done ? <Check className="h-3 w-3" /> : step.id}
                </span>
                <span className="hidden sm:inline">{step.label}</span>
              </div>
              {index < steps.length - 1 ? (
                <span
                  className={`h-0.5 w-3 sm:w-5 ${done ? 'bg-teal' : 'bg-teal/20'}`}
                  aria-hidden
                />
              ) : null}
            </li>
          )
        })}
      </ol>
    </div>
  )
}

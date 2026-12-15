import { ArrowLeft, ArrowRight } from 'lucide-react'

export default function StepNav({
  onBack,
  onNext,
  nextLabel = 'এগিয়ে যান',
  backLabel = 'পেছনে',
  disableNext = false,
  hideBack = false,
}) {
  return (
    <div className="sticky bottom-0 z-20 -mx-4 mt-8 border-t border-teal/10 bg-white/95 px-4 py-4 backdrop-blur sm:static sm:mx-0 sm:rounded-2xl sm:border sm:px-5">
      <div className="flex items-center justify-between gap-3">
        {!hideBack ? (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-xl border border-teal/20 px-4 py-2.5 text-sm font-semibold text-ink transition hover:bg-surface"
          >
            <ArrowLeft className="h-4 w-4" />
            {backLabel}
          </button>
        ) : (
          <span />
        )}
        <button
          type="button"
          onClick={onNext}
          disabled={disableNext}
          className="inline-flex items-center gap-2 rounded-xl bg-teal px-5 py-2.5 text-sm font-bold text-white transition hover:bg-teal-deep disabled:cursor-not-allowed disabled:opacity-45"
        >
          {nextLabel}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

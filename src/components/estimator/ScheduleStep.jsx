import { DatePicker, Input, Radio } from 'antd'
import dayjs from 'dayjs'
import { timeSlots } from '../../config/estimationPricing'
import StepNav from './StepNav'

export default function ScheduleStep({ values, onChange, onNext, onBack }) {
  const canContinue = values.date && values.timeSlot

  return (
    <div>
      <h2 className="text-xl font-bold text-ink sm:text-2xl">
        কবে শিফটিং করতে চান?
      </h2>
      <p className="mt-2 text-sm text-muted">তারিখ ও পছন্দের সময় নির্বাচন করুন।</p>

      <div className="mt-6 space-y-5 rounded-2xl border border-teal/15 bg-white p-4 sm:p-6">
        <div>
          <label className="mb-2 block text-sm font-semibold text-ink">
            সম্ভাব্য শিফটিং তারিখ
          </label>
          <DatePicker
            className="w-full"
            size="large"
            format="DD/MM/YYYY"
            placeholder="তারিখ নির্বাচন"
            disabledDate={(current) => current && current < dayjs().startOf('day')}
            value={values.date ? dayjs(values.date) : null}
            onChange={(d) => onChange({ date: d ? d.toISOString() : null })}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-ink">
            পছন্দের সময়
          </label>
          <Radio.Group
            value={values.timeSlot}
            onChange={(e) => onChange({ timeSlot: e.target.value })}
            className="flex flex-wrap gap-2"
          >
            {timeSlots.map((slot) => (
              <Radio.Button key={slot.id} value={slot.id} className="!rounded-lg">
                {slot.label}
              </Radio.Button>
            ))}
          </Radio.Group>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-ink">
            অতিরিক্ত নির্দেশনা (ঐচ্ছিক)
          </label>
          <Input.TextArea
            rows={3}
            placeholder="আপনার অতিরিক্ত নির্দেশনা লিখুন"
            value={values.notes || ''}
            onChange={(e) => onChange({ notes: e.target.value })}
          />
        </div>
      </div>

      <StepNav onBack={onBack} onNext={onNext} disableNext={!canContinue} />
    </div>
  )
}

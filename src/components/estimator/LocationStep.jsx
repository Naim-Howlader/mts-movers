import { Form, Input, Select, Switch, InputNumber } from 'antd'
import { ArrowLeftRight } from 'lucide-react'
import { chattogramAreas } from '../../data/chattogramAreas'
import { getDemoDistanceKm } from '../../utils/estimateCalculator'
import StepNav from './StepNav'

const areaOptions = chattogramAreas.map((a) => ({
  value: a.id,
  label: `${a.nameBn} (${a.nameEn})`,
}))

function LocationBlock({ title, prefix, values, onChange }) {
  return (
    <div className="rounded-2xl border border-teal/15 bg-white p-4 sm:p-5">
      <h3 className="mb-4 text-base font-bold text-teal">{title}</h3>
      <div className="grid gap-3 sm:grid-cols-2">
        <Form.Item label="বিভাগ" className="!mb-2">
          <Select value="chattogram" disabled options={[{ value: 'chattogram', label: 'চট্টগ্রাম' }]} />
        </Form.Item>
        <Form.Item label="এলাকা" required className="!mb-2">
          <Select
            placeholder="এলাকা নির্বাচন করুন"
            options={areaOptions}
            value={values[`${prefix}Area`] || undefined}
            onChange={(v) => onChange({ [`${prefix}Area`]: v })}
            showSearch
            optionFilterProp="label"
          />
        </Form.Item>
        <Form.Item label="বিস্তারিত ঠিকানা" required className="!mb-2 sm:col-span-2">
          <Input.TextArea
            rows={2}
            placeholder="রোড, বাড়ি নম্বর ইত্যাদি"
            value={values[`${prefix}Address`] || ''}
            onChange={(e) => onChange({ [`${prefix}Address`]: e.target.value })}
          />
        </Form.Item>
        <Form.Item label="ভবনের তলা" className="!mb-2">
          <InputNumber
            min={0}
            max={40}
            className="!w-full"
            placeholder="০ = গ্রাউন্ড"
            value={values[`${prefix}Floor`]}
            onChange={(v) => onChange({ [`${prefix}Floor`]: v ?? 0 })}
          />
        </Form.Item>
        <Form.Item label="লিফট সুবিধা" className="!mb-2">
          <div className="flex h-10 items-center gap-3">
            <Switch
              checked={!!values[`${prefix}Elevator`]}
              onChange={(v) => onChange({ [`${prefix}Elevator`]: v })}
            />
            <span className="text-sm text-muted">
              {values[`${prefix}Elevator`] ? 'আছে' : 'নেই'}
            </span>
          </div>
        </Form.Item>
      </div>
    </div>
  )
}

export default function LocationStep({ values, onChange, onNext, onBack }) {
  const distance = getDemoDistanceKm(values.fromArea, values.toArea)
  const canContinue =
    values.fromArea &&
    values.toArea &&
    values.fromAddress?.trim() &&
    values.toAddress?.trim()

  const swap = () => {
    onChange({
      fromArea: values.toArea,
      toArea: values.fromArea,
      fromAddress: values.toAddress,
      toAddress: values.fromAddress,
      fromFloor: values.toFloor,
      toFloor: values.fromFloor,
      fromElevator: values.toElevator,
      toElevator: values.fromElevator,
    })
  }

  return (
    <div>
      <h2 className="text-xl font-bold text-ink sm:text-2xl">
        আপনার স্থানান্তরের ঠিকানা জানান
      </h2>
      <p className="mt-2 text-sm text-muted">
        বর্তমান ও গন্তব্য ঠিকানা পূরণ করুন। দূরত্ব শুধুমাত্র ডেমো হিসাব।
      </p>

      <div className="mt-6 space-y-4">
        <LocationBlock
          title="বর্তমান অবস্থান"
          prefix="from"
          values={values}
          onChange={onChange}
        />

        <div className="flex justify-center">
          <button
            type="button"
            onClick={swap}
            className="inline-flex items-center gap-2 rounded-full border border-orange/30 bg-orange-light px-4 py-2 text-sm font-semibold text-orange transition hover:brightness-105"
          >
            <ArrowLeftRight className="h-4 w-4" />
            ঠিকানা অদল-বদল
          </button>
        </div>

        <LocationBlock
          title="গন্তব্য অবস্থান"
          prefix="to"
          values={values}
          onChange={onChange}
        />
      </div>

      {values.fromArea && values.toArea ? (
        <div className="mt-4 rounded-xl border border-teal/15 bg-teal-light/60 px-4 py-3 text-sm">
          <p className="font-bold text-teal">
            আনুমানিক দূরত্ব: {distance} কিলোমিটার
          </p>
          <p className="mt-1 text-xs text-muted">
            এটি উদাহরণস্বরূপ দূরত্ব — লাইভ GPS বা আসল রুট নয়।
          </p>
        </div>
      ) : null}

      <StepNav onBack={onBack} onNext={onNext} disableNext={!canContinue} />
    </div>
  )
}

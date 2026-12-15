import { Input, Checkbox } from 'antd'
import StepNav from './StepNav'

const bdMobile = /^(?:\+?88)?01[3-9]\d{8}$/

export default function CustomerInformationStep({
  values,
  onChange,
  onNext,
  onBack,
}) {
  const nameOk = values.customerName?.trim().length >= 2
  const phoneOk = bdMobile.test(String(values.mobile || '').replace(/\s|-/g, ''))
  const confirmed = !!values.infoConfirmed
  const canContinue = nameOk && phoneOk && confirmed

  return (
    <div>
      <h2 className="text-xl font-bold text-ink sm:text-2xl">
        আপনার যোগাযোগের তথ্য দিন
      </h2>
      <p className="mt-2 text-sm text-muted">
        তথ্য শুধু এই ব্রাউজার সেশনে ব্যবহৃত হবে — কোনো সার্ভারে পাঠানো হয় না।
      </p>

      <div className="mt-6 space-y-4 rounded-2xl border border-teal/15 bg-white p-4 sm:p-6">
        <div>
          <label className="mb-1.5 block text-sm font-semibold">আপনার পূর্ণ নাম *</label>
          <Input
            size="large"
            placeholder="পূর্ণ নাম"
            value={values.customerName || ''}
            onChange={(e) => onChange({ customerName: e.target.value })}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold">মোবাইল নম্বর *</label>
          <Input
            size="large"
            placeholder="01XXXXXXXXX"
            value={values.mobile || ''}
            onChange={(e) => onChange({ mobile: e.target.value })}
            status={values.mobile && !phoneOk ? 'error' : undefined}
          />
          {values.mobile && !phoneOk ? (
            <p className="mt-1 text-xs text-red-500">সঠিক বাংলাদেশি মোবাইল নম্বর দিন</p>
          ) : null}
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold">
            WhatsApp নম্বর (ঐচ্ছিক)
          </label>
          <Input
            size="large"
            placeholder="01XXXXXXXXX"
            value={values.whatsapp || ''}
            onChange={(e) => onChange({ whatsapp: e.target.value })}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold">Email (ঐচ্ছিক)</label>
          <Input
            size="large"
            type="email"
            placeholder="you@example.com"
            value={values.email || ''}
            onChange={(e) => onChange({ email: e.target.value })}
          />
        </div>

        <Checkbox
          checked={confirmed}
          onChange={(e) => onChange({ infoConfirmed: e.target.checked })}
        >
          আমি প্রদত্ত তথ্য সঠিক বলে নিশ্চিত করছি।
        </Checkbox>
      </div>

      <StepNav onBack={onBack} onNext={onNext} disableNext={!canContinue} />
    </div>
  )
}

import { Form, Input, Select, DatePicker, Button, message } from 'antd'
import dayjs from 'dayjs'
import { MessageCircle } from 'lucide-react'
import { useWhatsApp } from '../../hooks/useWhatsApp'

const shiftTypes = [
  { value: 'বাসা পরিবর্তন', label: 'বাসা পরিবর্তন' },
  { value: 'অফিস স্থানান্তর', label: 'অফিস স্থানান্তর' },
  { value: 'ফার্নিচার স্থানান্তর', label: 'ফার্নিচার স্থানান্তর' },
  { value: 'অন্যান্য', label: 'অন্যান্য' },
]

export default function ContactForm() {
  const [form] = Form.useForm()
  const { openInquiry } = useWhatsApp()

  const onFinish = (values) => {
    const payload = {
      name: values.name,
      phone: values.phone,
      shiftType: values.shiftType,
      fromAddress: values.fromAddress,
      toAddress: values.toAddress,
      date: values.date ? dayjs(values.date).format('DD/MM/YYYY') : '',
      notes: values.notes || '',
    }

    openInquiry(payload)
    message.success(
      'WhatsApp খোলা হয়েছে। প্রিফিল করা বার্তাটি পাঠিয়ে দিন যাতে আমরা যোগাযোগ করতে পারি।',
    )
    form.resetFields()
  }

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={onFinish}
      requiredMark="optional"
      className="mts-contact-form"
      size="large"
    >
      <div className="grid gap-x-4 sm:grid-cols-2">
        <Form.Item
          name="name"
          label="আপনার নাম"
          rules={[{ required: true, message: 'নাম লিখুন' }]}
        >
          <Input placeholder="আপনার পূর্ণ নাম" />
        </Form.Item>

        <Form.Item
          name="phone"
          label="মোবাইল নম্বর"
          rules={[
            { required: true, message: 'মোবাইল নম্বর লিখুন' },
            {
              pattern: /^[0-9+\-\s]{8,16}$/,
              message: 'সঠিক মোবাইল নম্বর লিখুন',
            },
          ]}
        >
          <Input placeholder="01XXXXXXXXX" />
        </Form.Item>
      </div>

      <Form.Item
        name="shiftType"
        label="শিফটিংয়ের ধরন"
        rules={[{ required: true, message: 'শিফটিংয়ের ধরন নির্বাচন করুন' }]}
      >
        <Select placeholder="নির্বাচন করুন" options={shiftTypes} />
      </Form.Item>

      <Form.Item
        name="fromAddress"
        label="বর্তমান ঠিকানা"
        rules={[{ required: true, message: 'বর্তমান ঠিকানা লিখুন' }]}
      >
        <Input placeholder="যেখান থেকে স্থানান্তর হবে" />
      </Form.Item>

      <Form.Item
        name="toAddress"
        label="নতুন ঠিকানা"
        rules={[{ required: true, message: 'নতুন ঠিকানা লিখুন' }]}
      >
        <Input placeholder="যেখানে নিয়ে যেতে হবে" />
      </Form.Item>

      <Form.Item name="date" label="সম্ভাব্য শিফটিং তারিখ">
        <DatePicker className="w-full" format="DD/MM/YYYY" placeholder="তারিখ নির্বাচন" />
      </Form.Item>

      <Form.Item name="notes" label="অতিরিক্ত তথ্য">
        <Input.TextArea rows={4} placeholder="মালামালের ধরন, ফ্লোর, লিফট ইত্যাদি" />
      </Form.Item>

      <Form.Item className="mb-0">
        <Button
          type="primary"
          htmlType="submit"
          className="!flex h-12 w-full items-center justify-center gap-2 !rounded-xl !bg-[#25D366] !text-base !font-semibold hover:!brightness-105"
          icon={<MessageCircle className="h-4 w-4" />}
        >
          WhatsApp এ অনুরোধ পাঠান
        </Button>
      </Form.Item>

      <p className="mt-3 text-center text-xs text-muted">
        সাবমিট করলে WhatsApp খুলবে এবং আপনার তথ্যসহ একটি বার্তা প্রিফিল থাকবে।
        বার্তাটি পাঠিয়ে দিন।
      </p>
    </Form>
  )
}

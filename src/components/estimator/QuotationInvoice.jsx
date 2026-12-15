import dayjs from 'dayjs'
import { business } from '../../config/business'
import { shiftingTypes, timeSlots } from '../../config/estimationPricing'
import { chattogramAreas } from '../../data/chattogramAreas'
import { formatBdt } from '../../utils/estimateCalculator'

function areaLabel(id) {
  const a = chattogramAreas.find((x) => x.id === id)
  return a ? `${a.nameBn} (${a.nameEn})` : id || '—'
}

/**
 * A4-styled invoice used for PDF capture. Keep layout stable (fixed width).
 */
export default function QuotationInvoice({ reference, state, estimate, invoiceRef }) {
  const issued = dayjs().format('DD MMMM YYYY, hh:mm A')
  const shiftDate = state.date ? dayjs(state.date).format('DD MMMM YYYY') : '—'
  const shiftType =
    shiftingTypes.find((t) => t.id === state.shiftingType)?.title || '—'
  const timeLabel =
    timeSlots.find((t) => t.id === state.timeSlot)?.label || '—'

  return (
    <div
      ref={invoiceRef}
      className="mts-invoice-sheet bg-white text-[#172B2A]"
      style={{
        width: '794px',
        padding: '36px 40px',
        fontFamily: '"Hind Siliguri", system-ui, sans-serif',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: '20px',
          borderBottom: '3px solid #008F87',
          paddingBottom: '18px',
        }}
      >
        <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
          <img
            src={`${typeof window !== 'undefined' ? window.location.origin : ''}/logo.png`}
            alt={business.fullName}
            style={{
              width: '86px',
              height: 'auto',
              borderRadius: '8px',
              background: '#000',
            }}
          />
          <div>
            <div style={{ fontSize: '22px', fontWeight: 700, color: '#075E59' }}>
              {business.fullName}
            </div>
            <div style={{ fontSize: '12px', color: '#5F6F6D', marginTop: '2px' }}>
              {business.tagline}
            </div>
            <div style={{ fontSize: '12px', color: '#5F6F6D' }}>
              {business.address} · {business.phoneDisplay}
            </div>
            <div style={{ fontSize: '12px', color: '#5F6F6D' }}>{business.email}</div>
          </div>
        </div>
        <div style={{ textAlign: 'right', minWidth: '210px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#FF8A34',
              color: '#fff',
              fontSize: '11px',
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: '0.04em',
              padding: '7px 12px',
              borderRadius: '999px',
              marginBottom: '8px',
              textAlign: 'center',
              whiteSpace: 'nowrap',
            }}
          >
            DEMO QUOTATION
          </div>
          <div style={{ fontSize: '20px', fontWeight: 700, color: '#008F87' }}>
            শিফটিং কোটেশন
          </div>
          <div
            style={{
              marginTop: '6px',
              fontFamily: 'ui-monospace, monospace',
              fontSize: '13px',
              fontWeight: 700,
            }}
          >
            {reference}
          </div>
          <div style={{ marginTop: '4px', fontSize: '12px', color: '#5F6F6D' }}>
            ইস্যু: {issued}
          </div>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '14px',
          marginTop: '18px',
        }}
      >
        <InfoCard title="গ্রাহক তথ্য">
          <p>
            <span style={labelStyle}>নাম</span>
            <br />
            <strong>{state.customerName}</strong>
          </p>
          <p>
            <span style={labelStyle}>মোবাইল</span>
            <br />
            {state.mobile}
          </p>
          {state.whatsapp ? (
            <p>
              <span style={labelStyle}>WhatsApp</span>
              <br />
              {state.whatsapp}
            </p>
          ) : null}
          {state.email ? (
            <p>
              <span style={labelStyle}>Email</span>
              <br />
              {state.email}
            </p>
          ) : null}
        </InfoCard>

        <InfoCard title="শিফটিং তথ্য">
          <p>
            <span style={labelStyle}>ধরন</span>
            <br />
            <strong>{shiftType}</strong>
          </p>
          <p>
            <span style={labelStyle}>তারিখ ও সময়</span>
            <br />
            {shiftDate} · {timeLabel}
          </p>
          <p>
            <span style={labelStyle}>আনুমানিক দূরত্ব</span>
            <br />
            {estimate.distanceKm} কিমি (ডেমো)
          </p>
        </InfoCard>

        <InfoCard title="পিকআপ ঠিকানা">
          <p>
            <strong>{areaLabel(state.fromArea)}</strong>
          </p>
          <p>{state.fromAddress}</p>
          <p style={{ fontSize: '11px', color: '#5F6F6D' }}>
            তলা: {state.fromFloor ?? 0} · লিফট: {state.fromElevator ? 'আছে' : 'নেই'}
          </p>
        </InfoCard>

        <InfoCard title="গন্তব্য ঠিকানা">
          <p>
            <strong>{areaLabel(state.toArea)}</strong>
          </p>
          <p>{state.toAddress}</p>
          <p style={{ fontSize: '11px', color: '#5F6F6D' }}>
            তলা: {state.toFloor ?? 0} · লিফট: {state.toElevator ? 'আছে' : 'নেই'}
          </p>
        </InfoCard>
      </div>

      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          marginTop: '18px',
          fontSize: '13px',
        }}
      >
        <thead>
          <tr style={{ background: '#075E59', color: '#fff' }}>
            <th style={thStyle}>#</th>
            <th style={{ ...thStyle, textAlign: 'left' }}>মালামাল / বিবরণ</th>
            <th style={thStyle}>পরিমাণ</th>
            <th style={{ ...thStyle, textAlign: 'right' }}>একক মূল্য</th>
            <th style={{ ...thStyle, textAlign: 'right' }}>মোট</th>
          </tr>
        </thead>
        <tbody>
          {(estimate.inventoryDetails || []).map((item, i) => (
            <tr
              key={item.id}
              style={{ background: i % 2 === 1 ? '#f4faf9' : '#fff' }}
            >
              <td style={tdStyle}>{i + 1}</td>
              <td style={{ ...tdStyle, textAlign: 'left' }}>
                {item.nameBn}{' '}
                <span style={{ color: '#5F6F6D', fontSize: '11px' }}>
                  ({item.nameEn})
                </span>
              </td>
              <td style={tdStyle}>{item.quantity}</td>
              <td style={{ ...tdStyle, textAlign: 'right' }}>
                {formatBdt(item.unitPrice)}
              </td>
              <td style={{ ...tdStyle, textAlign: 'right' }}>
                {formatBdt(item.subtotal)}
              </td>
            </tr>
          ))}

          {(estimate.serviceDetails || []).length > 0 ? (
            <>
              <tr>
                <td
                  colSpan={5}
                  style={{
                    ...tdStyle,
                    textAlign: 'left',
                    background: '#EAF7F5',
                    fontWeight: 700,
                    color: '#075E59',
                  }}
                >
                  অতিরিক্ত সেবা
                </td>
              </tr>
              {estimate.serviceDetails.map((s, i) => (
                <tr key={s.id} style={{ background: i % 2 === 1 ? '#f4faf9' : '#fff' }}>
                  <td style={tdStyle} colSpan={3}>
                    {s.title}
                  </td>
                  <td style={{ ...tdStyle, textAlign: 'right' }} colSpan={2}>
                    {formatBdt(s.price)}
                  </td>
                </tr>
              ))}
            </>
          ) : null}
        </tbody>
      </table>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '18px' }}>
        <div
          style={{
            width: '320px',
            border: '1px solid #d7e8e5',
            borderRadius: '12px',
            overflow: 'hidden',
            fontSize: '13px',
          }}
        >
          <TotalRow label="বেস চার্জ" value={formatBdt(estimate.baseCharge)} />
          <TotalRow label="দূরত্ব চার্জ" value={formatBdt(estimate.distanceCharge)} />
          <TotalRow label="মালামাল চার্জ" value={formatBdt(estimate.inventoryCharge)} />
          <TotalRow label="অতিরিক্ত সেবা" value={formatBdt(estimate.servicesCharge)} />
          <TotalRow
            label="তলা / হ্যান্ডলিং"
            value={formatBdt(estimate.floorHandlingCharge)}
          />
          <TotalRow
            label="জটিলতা বাফার"
            value={formatBdt(estimate.complexityCharge)}
          />
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '10px 14px',
              background: 'linear-gradient(90deg, #075E59, #008F87)',
              color: '#fff',
              fontWeight: 700,
            }}
          >
            <span>মোট (মধ্যম)</span>
            <span>{formatBdt(estimate.total)}</span>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '10px 14px',
              background: '#FFF3E9',
              fontWeight: 700,
            }}
          >
            <span>আনুমানিক পরিসর</span>
            <span style={{ color: '#FF8A34' }}>
              {formatBdt(estimate.estimatedMin)} – {formatBdt(estimate.estimatedMax)}
            </span>
          </div>
        </div>
      </div>

      {state.notes ? (
        <div style={noteStyle}>
          <strong style={{ color: '#FF8A34' }}>অতিরিক্ত নির্দেশনা:</strong> {state.notes}
        </div>
      ) : null}

      <div style={noteStyle}>
        <strong style={{ color: '#FF8A34' }}>গুরুত্বপূর্ণ নোট:</strong> এটি একটি{' '}
        <strong>ডেমো কোটেশন</strong>। কোনো প্রকৃত বুকিং, পেমেন্ট বা সেবা নিশ্চিতকরণ নয়।
        প্রকৃত খরচ মালামাল, দূরত্ব ও প্রয়োজন অনুযায়ী পরিবর্তিত হতে পারে। যোগাযোগ:{' '}
        {business.phoneDisplay} / WhatsApp।
      </div>

      <div
        style={{
          marginTop: '28px',
          paddingTop: '14px',
          borderTop: '1px dashed #d7e8e5',
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '11px',
          color: '#5F6F6D',
        }}
      >
        <div>
          <div>
            © {new Date().getFullYear()} {business.fullName}
          </div>
          <div>{business.businessHours}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div
            style={{
              marginTop: '28px',
              borderTop: '1px solid #9bb8b4',
              paddingTop: '6px',
              minWidth: '180px',
              display: 'inline-block',
            }}
          >
            অনুমোদন / সিল (ডেমো)
          </div>
        </div>
      </div>
    </div>
  )
}

function InfoCard({ title, children }) {
  return (
    <div
      style={{
        border: '1px solid #d7e8e5',
        borderRadius: '12px',
        padding: '14px 16px',
        background: '#F7FAF9',
        fontSize: '13px',
      }}
    >
      <div
        style={{
          marginBottom: '8px',
          fontSize: '13px',
          fontWeight: 700,
          color: '#008F87',
          letterSpacing: '0.04em',
        }}
      >
        {title}
      </div>
      <div style={{ display: 'grid', gap: '6px' }}>{children}</div>
    </div>
  )
}

function TotalRow({ label, value }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        padding: '8px 14px',
        borderBottom: '1px solid #d7e8e5',
      }}
    >
      <span>{label}</span>
      <span>{value}</span>
    </div>
  )
}

const labelStyle = { color: '#5F6F6D', fontSize: '11px' }
const thStyle = { padding: '10px 8px', fontWeight: 600, textAlign: 'center' }
const tdStyle = {
  padding: '9px 8px',
  borderBottom: '1px solid #d7e8e5',
  textAlign: 'center',
  verticalAlign: 'top',
}
const noteStyle = {
  marginTop: '18px',
  borderLeft: '4px solid #FF8A34',
  background: '#FFF3E9',
  padding: '12px 14px',
  borderRadius: '0 10px 10px 0',
  fontSize: '12px',
  textAlign: 'left',
}

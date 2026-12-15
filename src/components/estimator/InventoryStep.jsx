import { useMemo, useState } from 'react'
import { Minus, Plus, Package } from 'lucide-react'
import { inventoryCategories } from '../../data/inventory'
import { formatBdt } from '../../utils/estimateCalculator'
import { inventoryIcons } from './inventoryIcons'
import StepNav from './StepNav'

export default function InventoryStep({ inventory, onChangeQty, onNext, onBack }) {
  const [activeCategory, setActiveCategory] = useState(inventoryCategories[0].id)

  const { count, subtotal } = useMemo(() => {
    let c = 0
    let s = 0
    inventoryCategories.forEach((cat) => {
      cat.items.forEach((item) => {
        const q = inventory[item.id] || 0
        c += q
        s += q * item.price
      })
    })
    return { count: c, subtotal: s }
  }, [inventory])

  const category = inventoryCategories.find((c) => c.id === activeCategory)

  return (
    <div>
      <h2 className="text-xl font-bold text-ink sm:text-2xl">
        কী কী মালামাল স্থানান্তর করবেন?
      </h2>
      <p className="mt-2 text-sm text-muted">
        পরিমাণ বাড়িয়ে/কমিয়ে নির্বাচন করুন। মূল্যগুলো ডেমো।
      </p>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        {inventoryCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCategory(cat.id)}
            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition sm:text-sm ${
              activeCategory === cat.id
                ? 'bg-teal text-white'
                : 'bg-white text-muted ring-1 ring-teal/15 hover:text-teal'
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {category?.items.map((item) => {
          const Icon = inventoryIcons[item.icon] || Package
          const qty = inventory[item.id] || 0
          return (
            <div
              key={item.id}
              className={`flex items-center gap-3 rounded-2xl border p-3 transition ${
                qty > 0
                  ? 'border-orange/40 bg-orange-light/40'
                  : 'border-teal/10 bg-white'
              }`}
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-light text-teal">
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-bold text-ink">{item.nameBn}</p>
                <p className="text-xs text-muted">
                  {item.nameEn} · {formatBdt(item.price)}/টি
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="কমান"
                  onClick={() => onChangeQty(item.id, Math.max(0, qty - 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface text-ink ring-1 ring-teal/15"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-7 text-center text-sm font-bold text-ink">{qty}</span>
                <button
                  type="button"
                  aria-label="বাড়ান"
                  onClick={() => onChangeQty(item.id, qty + 1)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal text-white"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-teal-light/70 px-4 py-3 text-sm">
        <p className="font-semibold text-ink">
          আপনার নির্বাচিত মালামাল: <span className="text-teal">{count} টি</span>
        </p>
        <p className="font-bold text-orange">সাবটোটাল: {formatBdt(subtotal)}</p>
      </div>

      <StepNav onBack={onBack} onNext={onNext} disableNext={count < 1} />
    </div>
  )
}

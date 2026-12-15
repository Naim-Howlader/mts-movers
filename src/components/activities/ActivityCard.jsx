import { Home, Building2, Armchair, MapPinned } from 'lucide-react'
import { motion } from 'framer-motion'

const typeIcons = {
  home: Home,
  office: Building2,
  furniture: Armchair,
}

export default function ActivityCard({ activity, selected, onSelect }) {
  const Icon = typeIcons[activity.typeKey] || MapPinned

  return (
    <motion.button
      type="button"
      layout
      onClick={() => onSelect(activity.id)}
      className={`w-full rounded-2xl border p-4 text-left transition ${
        selected
          ? 'border-orange bg-orange-light/60 shadow-md shadow-orange/10 ring-2 ring-orange/30'
          : 'border-teal/10 bg-white hover:border-teal/30 hover:shadow-sm'
      }`}
      whileHover={{ y: -2 }}
      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
    >
      <div className="flex items-start gap-3">
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
            selected ? 'bg-orange text-white' : 'bg-teal-light text-teal'
          }`}
        >
          <Icon className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-orange">
              কার্যক্রম {activity.code}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-light px-2 py-0.5 text-[11px] font-semibold text-teal">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-orange" />
              </span>
              {activity.status}
            </span>
          </div>
          <h3 className="mt-1 font-bold text-ink">{activity.type}</h3>
          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted">
            <MapPinned className="h-3.5 w-3.5 shrink-0 text-teal" />
            <span>
              {activity.from}
              <span className="mx-1 text-orange">→</span>
              {activity.to}
            </span>
          </p>
        </div>
      </div>
    </motion.button>
  )
}

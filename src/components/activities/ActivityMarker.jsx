import { useEffect, useMemo, useRef } from 'react'
import { Marker, Popup } from 'react-leaflet'
import { createPulseIcon } from './mapIcons'

export default function ActivityMarker({
  activity,
  selected,
  onSelect,
}) {
  const markerRef = useRef(null)
  const icon = useMemo(
    () => createPulseIcon({ selected, label: activity.code }),
    [selected, activity.code],
  )

  useEffect(() => {
    const marker = markerRef.current
    if (!marker) return
    if (selected) {
      marker.openPopup()
    }
  }, [selected])

  return (
    <Marker
      ref={markerRef}
      position={activity.fromPos}
      icon={icon}
      eventHandlers={{
        click: () => onSelect(activity.id),
      }}
      zIndexOffset={selected ? 800 : 400}
    >
      <Popup className="mts-activity-popup">
        <div className="space-y-1.5 p-0.5 font-sans">
          <p className="text-[10px] font-bold uppercase tracking-wide text-orange">
            ডেমো কার্যক্রম {activity.code}
          </p>
          <p className="text-sm font-bold text-ink">{activity.type}</p>
          <p className="text-xs text-muted">
            {activity.from} → {activity.to}
          </p>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange" />
            {activity.status}
          </p>
          <p className="pt-1 text-[10px] text-muted">
            শুধুমাত্র প্রদর্শনের জন্য — বাস্তব জব নয়
          </p>
        </div>
      </Popup>
    </Marker>
  )
}

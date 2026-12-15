import { Fragment, useMemo } from 'react'
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  CircleMarker,
  AttributionControl,
} from 'react-leaflet'
import L from 'leaflet'
import {
  CHATTOGRAM_CENTER,
  DEFAULT_ZOOM,
  mapAreas,
  demoActivities,
} from '../../data/movingActivities'
import { createAreaLabelIcon } from './mapIcons'
import ActivityMarker from './ActivityMarker'
import MovingTruck from './MovingTruck'
import MapFlyTo from './MapFlyTo'
import 'leaflet/dist/leaflet.css'

delete L.Icon.Default.prototype._getIconUrl

function routePoints(from, to) {
  const mid = [
    (from[0] + to[0]) / 2 + (to[1] - from[1]) * 0.08,
    (from[1] + to[1]) / 2 - (to[0] - from[0]) * 0.08,
  ]
  return [from, mid, to]
}

export default function ChattogramMap({ selectedId, onSelect }) {
  const selected = useMemo(
    () => demoActivities.find((a) => a.id === selectedId) || null,
    [selectedId],
  )

  const flyTarget = selected ? selected.fromPos : null

  return (
    <div className="mts-map-shell relative z-0 isolate h-[420px] w-full overflow-hidden rounded-3xl border border-teal/20 shadow-xl shadow-teal/10 sm:h-[520px] lg:h-[600px]">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-center p-3">
        <span className="rounded-full bg-teal-deep/90 px-3 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur">
          ডেমো মানচিত্র · চট্টগ্রাম
        </span>
      </div>

      <MapContainer
        center={CHATTOGRAM_CENTER}
        zoom={DEFAULT_ZOOM}
        minZoom={11}
        maxZoom={16}
        scrollWheelZoom
        className="mts-leaflet h-full w-full [&_.leaflet-control-attribution]:text-[10px]"
        attributionControl={false}
      >
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          maxZoom={19}
        />
        <AttributionControl position="bottomright" prefix={false} />

        <MapFlyTo target={flyTarget} zoom={selected ? 13.5 : DEFAULT_ZOOM} />

        {mapAreas.map((area) => (
          <Marker
            key={area.id}
            position={area.position}
            icon={createAreaLabelIcon(area.name)}
            interactive={false}
            zIndexOffset={100}
          />
        ))}

        {demoActivities.map((activity) => {
          const isSelected = activity.id === selectedId
          const path = routePoints(activity.fromPos, activity.toPos)
          const showTruck =
            isSelected ||
            activity.statusKey === 'transit' ||
            activity.statusKey === 'moving'

          return (
            <Fragment key={activity.id}>
              <Polyline
                positions={path}
                pathOptions={{
                  color: isSelected ? '#FF8A34' : '#008F87',
                  weight: isSelected ? 4 : 2.5,
                  opacity: isSelected ? 0.95 : 0.4,
                  dashArray: isSelected ? undefined : '8 10',
                  lineCap: 'round',
                  lineJoin: 'round',
                }}
                eventHandlers={{
                  click: () => onSelect(activity.id),
                }}
              />
              <CircleMarker
                center={activity.toPos}
                radius={isSelected ? 8 : 5}
                pathOptions={{
                  color: '#fff',
                  weight: 2,
                  fillColor: isSelected ? '#FF8A34' : '#008F87',
                  fillOpacity: 0.95,
                }}
                eventHandlers={{
                  click: () => onSelect(activity.id),
                }}
              />
              <ActivityMarker
                activity={activity}
                selected={isSelected}
                onSelect={onSelect}
              />
              {showTruck ? (
                <MovingTruck
                  from={activity.fromPos}
                  to={activity.toPos}
                  duration={10000 + (activity.code.charCodeAt(1) % 5) * 1500}
                  delay={(activity.code.charCodeAt(1) % 4) * 800}
                />
              ) : null}
            </Fragment>
          )
        })}
      </MapContainer>
    </div>
  )
}

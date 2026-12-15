import L from 'leaflet'

export function createPulseIcon({ selected = false, label = '' } = {}) {
  const size = selected ? 44 : 34
  const ring = selected ? '#FF8A34' : '#008F87'
  const core = selected ? '#FF8A34' : '#075E59'

  return L.divIcon({
    className: 'mts-map-marker',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2],
    html: `
      <div class="mts-marker-wrap ${selected ? 'is-selected' : ''}" style="--ring:${ring};--core:${core};width:${size}px;height:${size}px">
        <span class="mts-marker-pulse"></span>
        <span class="mts-marker-dot">
          <span class="mts-marker-label">${label}</span>
        </span>
      </div>
    `,
  })
}

export function createAreaLabelIcon(name) {
  return L.divIcon({
    className: 'mts-area-label',
    iconSize: [0, 0],
    iconAnchor: [0, 0],
    html: `<span class="mts-area-chip">${name}</span>`,
  })
}

export function createTruckIcon() {
  return L.divIcon({
    className: 'mts-truck-marker',
    iconSize: [28, 18],
    iconAnchor: [14, 9],
    html: `
      <div class="mts-truck">
        <svg viewBox="0 0 28 18" width="28" height="18" aria-hidden="true">
          <rect x="1" y="5" width="16" height="8" rx="1.5" fill="#008F87"/>
          <path d="M17 7h5l3 4v2H17V7z" fill="#FF8A34"/>
          <circle cx="7" cy="14.5" r="2" fill="#172B2A"/>
          <circle cx="22" cy="14.5" r="2" fill="#172B2A"/>
        </svg>
      </div>
    `,
  })
}

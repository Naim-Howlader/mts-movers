import { useEffect } from 'react'
import { useMap } from 'react-leaflet'

export default function MapFlyTo({ target, zoom = 13 }) {
  const map = useMap()

  useEffect(() => {
    if (!target) return
    map.flyTo(target, zoom, { duration: 0.85 })
  }, [map, target, zoom])

  return null
}

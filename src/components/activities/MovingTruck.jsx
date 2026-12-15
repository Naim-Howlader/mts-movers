import { useEffect, useMemo, useState } from 'react'
import { Marker } from 'react-leaflet'
import { createTruckIcon } from './mapIcons'

function lerp(a, b, t) {
  return a + (b - a) * t
}

function interpolateRoute(from, to, t) {
  // Slight curve via mid offset so routes feel less rigid
  const mid = [
    (from[0] + to[0]) / 2 + (to[1] - from[1]) * 0.08,
    (from[1] + to[1]) / 2 - (to[0] - from[0]) * 0.08,
  ]
  if (t < 0.5) {
    const u = t * 2
    return [lerp(from[0], mid[0], u), lerp(from[1], mid[1], u)]
  }
  const u = (t - 0.5) * 2
  return [lerp(mid[0], to[0], u), lerp(mid[1], to[1], u)]
}

export default function MovingTruck({ from, to, duration = 12000, delay = 0 }) {
  const [t, setT] = useState(0)
  const icon = useMemo(() => createTruckIcon(), [])

  useEffect(() => {
    let frame
    let start
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduce) {
      setT(0.5)
      return undefined
    }

    const tick = (now) => {
      if (start == null) start = now + delay
      if (now < start) {
        frame = requestAnimationFrame(tick)
        return
      }
      const elapsed = (now - start) % duration
      setT(elapsed / duration)
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [delay, duration])

  const position = interpolateRoute(from, to, t)

  return <Marker position={position} icon={icon} interactive={false} zIndexOffset={500} />
}

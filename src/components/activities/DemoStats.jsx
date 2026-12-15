import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { demoStats } from '../../data/movingActivities'
import FadeIn from '../animations/FadeIn'

function CountUp({ value, active, reduce }) {
  const [n, setN] = useState(reduce ? value : 0)

  useEffect(() => {
    if (!active || reduce) {
      setN(value)
      return undefined
    }
    let frame
    const start = performance.now()
    const duration = 900
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      setN(Math.round(value * (1 - Math.pow(1 - t, 3))))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, reduce, value])

  return <span>{n}</span>
}

export default function DemoStats() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const reduce = useReducedMotion()

  return (
    <FadeIn>
      <div
        ref={ref}
        className="mb-4 rounded-2xl border border-orange/25 bg-orange-light/40 px-4 py-3 text-center text-sm font-semibold text-ink"
      >
        ডেমো কার্যক্রম — শুধুমাত্র প্রদর্শনের জন্য · বাস্তব লাইভ ট্র্যাকিং নয়
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {demoStats.map((stat) => (
          <div
            key={stat.id}
            className="rounded-2xl border border-teal/10 bg-white p-4 shadow-sm"
          >
            <p
              className={`text-3xl font-bold ${
                stat.accent === 'orange' ? 'text-orange' : 'text-teal'
              }`}
            >
              <CountUp value={stat.value} active={inView} reduce={!!reduce} />
            </p>
            <p className="mt-1 text-xs font-medium text-muted sm:text-sm">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-2 text-center text-[11px] text-muted">
        উপরের সংখ্যাগুলো শুধুমাত্র উদাহরণস্বরূপ — প্রকৃত পারফরম্যান্স পরিসংখ্যান নয়।
      </p>
    </FadeIn>
  )
}

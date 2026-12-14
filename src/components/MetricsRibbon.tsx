import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { MARQUEE_TOKENS, STATS_ITEMS } from '../data/constructoraData'

function AnimatedNumber({
  target,
  decimals = 0,
  prefix = '',
  suffix = '',
  inView,
}: {
  target: number
  decimals?: number
  prefix?: string
  suffix?: string
  inView: boolean
}) {
  const [value, setValue] = useState(0)
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (!inView || prefersReduced) return

    const start = performance.now()
    const duration = 1500
    let rafId = 0

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 4)
      setValue(target * eased)
      if (t < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setValue(target)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [inView, prefersReduced, target])

  const shown = prefersReduced && inView ? target : value

  return (
    <span className="tabular-nums">
      {prefix}
      {shown.toFixed(decimals)}
      {suffix}
    </span>
  )
}

function VelocityMarquee() {
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 360 })
  const velocityFactor = useTransform(smoothVelocity, [-2000, 0, 2000], [-3.2, 0, 3.2])

  const directionRef = useRef(1)
  const pausedRef = useRef(false)

  useAnimationFrame((_t, delta) => {
    if (pausedRef.current) return
    const vel = velocityFactor.get()
    if (vel < -0.15) directionRef.current = -1
    else if (vel > 0.15) directionRef.current = 1

    const baseSpeed = 1.6 // % per second
    const moveBy = directionRef.current * baseSpeed * (delta / 1000) + vel * (delta / 1000) * 2.2
    let next = baseX.get() - moveBy
    if (next <= -50) next += 50
    if (next > 0) next -= 50
    baseX.set(next)
  })

  const x = useTransform(baseX, (v) => `${v}%`)
  const marqueeSet = [...MARQUEE_TOKENS, ...MARQUEE_TOKENS]

  return (
    <div
      onMouseEnter={() => {
        pausedRef.current = true
      }}
      onMouseLeave={() => {
        pausedRef.current = false
      }}
      className="overflow-hidden border-y border-white/10 bg-[#101218] py-4 select-none"
    >
      <motion.div style={{ x }} className="flex w-max items-center gap-10 whitespace-nowrap will-change-transform">
        {marqueeSet.map((token, idx) => (
          <div key={`${token}-${idx}`} className="flex items-center gap-10">
            <span className="font-mono text-xs font-medium tracking-[0.26em] text-white/80 uppercase">
              {token}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-[#D49B54]" />
          </div>
        ))}
      </motion.div>
    </div>
  )
}

function MetricSpotlightCard({
  item,
  idx,
  inView,
}: {
  item: (typeof STATS_ITEMS)[number]
  idx: number
  inView: boolean
}) {
  const [pos, setPos] = useState({ x: 50, y: 50, active: false })

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className="group relative flex flex-col justify-between overflow-hidden p-8 transition-colors duration-500 hover:bg-[#131620] sm:border-b sm:border-white/10 lg:border-b-0"
    >
      {/* Interactive pointer-tracking molten bronze radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${pos.x}% ${pos.y}%, rgba(212,155,84,0.14), transparent 72%)`,
        }}
      />

      {/* Subtle top bronze reveal bar on hover */}
      <div className="absolute left-0 right-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#D49B54] to-[#ECC287] transition-transform duration-500 group-hover:scale-x-100" />

      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-white/40">
        <span>{item.code}</span>
        <span className="text-[#D49B54]/70">0{idx + 1}</span>
      </div>

      <div className="relative z-10 my-8">
        <div className="font-display text-5xl font-extrabold tracking-tight text-[#F5F4F0] transition-colors duration-300 group-hover:text-[#ECC287] xl:text-6xl">
          <AnimatedNumber
            target={item.numeric}
            decimals={item.decimals ?? 0}
            prefix={item.prefix}
            suffix={item.suffix}
            inView={inView}
          />
        </div>
        <h3 className="mt-3 text-base font-semibold text-white">{item.label}</h3>
      </div>

      <p className="relative z-10 text-xs leading-relaxed text-[#8B92A1]">{item.detail}</p>
    </motion.div>
  )
}

export function MetricsRibbon() {
  const statsRef = useRef<HTMLDivElement>(null)
  const inView = useInView(statsRef, { once: true, margin: '-80px' })

  return (
    <section id="metricas" className="relative overflow-hidden bg-[#090A0D]">
      {/* Scroll-Velocity-Reactive Bidirectional Architectural Marquee */}
      <VelocityMarquee />

      {/* Monumental Metrics Grid */}
      <div ref={statsRef} className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.24em] text-[#D49B54] uppercase">
              00 // SOLIDEZ COMPROBADA
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-[#F5F4F0] sm:text-5xl">
              Cifras que sostienen{' '}
              <span className="font-serif font-normal italic text-[#D49B54]">cada estructura</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#8B92A1] sm:text-base">
            Cada obra se ejecuta bajo control paramétrico de costos, calidad certificada de
            materiales y seguridad industrial de estándar internacional.
          </p>
        </div>

        <div className="grid grid-cols-1 divide-y divide-white/10 border border-white/10 bg-[#0E1015] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {STATS_ITEMS.map((item, idx) => (
            <MetricSpotlightCard key={item.id} item={item} idx={idx} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}

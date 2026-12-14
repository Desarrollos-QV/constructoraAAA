import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface ArchitecturalPreloaderProps {
  onComplete: () => void
}

const STATUS_LINES = [
  'CALIBRANDO EJES TOPOGRÁFICOS',
  'CARGANDO MODELO BIM 5D',
  'VERIFICANDO CARGA ESTRUCTURAL',
  'CONSTRUCTORA AAA · LISTO',
]

export function ArchitecturalPreloader({ onComplete }: ArchitecturalPreloaderProps) {
  const [progress, setProgress] = useState(0)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      onComplete()
      return
    }

    const start = performance.now()
    const duration = 1250
    let rafId = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const t = Math.min(elapsed / duration, 1)
      // Smooth cubic ease-out curve
      const eased = 1 - Math.pow(1 - t, 3)
      const val = Math.round(eased * 100)
      setProgress(val)

      if (t < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setTimeout(() => {
          setExiting(true)
          setTimeout(onComplete, 650)
        }, 160)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [onComplete])

  const statusIdx = Math.min(
    STATUS_LINES.length - 1,
    Math.floor((progress / 100) * STATUS_LINES.length),
  )

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="preloader"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-[#090A0D] p-6 sm:p-10"
        >
          {/* Architectural drafting lines */}
          <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-45" />
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute left-0 right-0 top-1/2 h-px origin-left bg-gradient-to-r from-transparent via-[#D49B54]/40 to-transparent"
          />
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute bottom-0 left-1/2 top-0 w-px origin-top bg-gradient-to-b from-transparent via-white/10 to-transparent"
          />

          {/* Top Metadata */}
          <div className="relative z-10 flex items-center justify-between font-mono text-[11px] tracking-[0.22em] text-white/50">
            <span>SISTEMA ESTRUCTURAL // V.26</span>
            <span>19.4270° N · 99.1677° W</span>
          </div>

          {/* Center Monumental AAA Vector Monogram */}
          <div className="relative z-10 flex flex-col items-center justify-center gap-6">
            <div className="relative flex h-24 w-24 items-center justify-center">
              <svg viewBox="0 0 100 100" className="h-full w-full" fill="none">
                <motion.rect
                  x="6"
                  y="6"
                  width="88"
                  height="88"
                  stroke="rgba(212,155,84,0.3)"
                  strokeWidth="1"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, ease: 'easeInOut' }}
                />
                <motion.path
                  d="M22 76L50 20L78 76"
                  stroke="#F5F4F0"
                  strokeWidth="3"
                  strokeLinecap="square"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.path
                  d="M34 76L50 42L66 76"
                  stroke="#D49B54"
                  strokeWidth="2.5"
                  strokeLinecap="square"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.line
                  x1="31"
                  y1="61"
                  x2="69"
                  y2="61"
                  stroke="#D49B54"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.45 }}
                />
              </svg>
            </div>

            <div className="text-center">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="font-display text-2xl font-bold tracking-[0.28em] text-[#F5F4F0] sm:text-3xl"
              >
                CONSTRUCTORA <span className="text-[#D49B54]">AAA</span>
              </motion.p>
              <p className="mt-2 font-mono text-[11px] tracking-[0.24em] text-[#8B92A1]">
                {STATUS_LINES[statusIdx]}
              </p>
            </div>
          </div>

          {/* Bottom Progress Bar & Odometer */}
          <div className="relative z-10 flex flex-col gap-3">
            <div className="flex items-end justify-between">
              <span className="font-mono text-[11px] tracking-[0.2em] text-white/45">
                ARQUITECTURA &amp; INGENIERÍA DE ALTA PRECISIÓN
              </span>
              <span className="font-mono text-4xl font-semibold tabular-nums tracking-tight text-[#F5F4F0] sm:text-5xl">
                {String(progress).padStart(3, '0')}
                <span className="ml-1 text-lg text-[#D49B54]">%</span>
              </span>
            </div>
            <div className="h-[2px] w-full overflow-hidden bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-[#D49B54] via-[#ECC287] to-[#D49B54] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

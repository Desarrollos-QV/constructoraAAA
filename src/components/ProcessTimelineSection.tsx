import { motion, useScroll, useSpring } from 'framer-motion'
import { Compass } from 'lucide-react'
import { useRef } from 'react'
import { PROCESS_PHASES } from '../data/constructoraData'

export function ProcessTimelineSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 72%', 'end 68%'],
  })

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  })

  return (
    <section
      id="proceso"
      className="relative overflow-hidden border-t border-white/10 bg-[#0D0F14] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-16 max-w-2xl">
          <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.24em] text-[#D49B54] uppercase">
            <Compass className="h-4 w-4" />
            <span>04 // METODOLOGÍA CONSTRUCTIVA</span>
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-[#F5F4F0] sm:text-5xl">
            Del terreno al hito{' '}
            <span className="font-serif font-normal italic text-[#D49B54]">sin improvisación</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#8B92A1] sm:text-base">
            Nuestro protocolo de ejecución en cuatro fases garantiza certidumbre financiera,
            trazabilidad digital en tiempo real y entrega certificada en fecha comprometida.
          </p>
        </div>

        {/* Scroll-Driven Vertical Laser Plumb-Line Timeline */}
        <div ref={containerRef} className="relative pl-8 sm:pl-14 lg:pl-0">
          {/* Background Rail */}
          <div className="absolute bottom-2 left-3 top-2 w-[2px] bg-white/10 sm:left-5 lg:left-1/2 lg:-translate-x-1/2" />
          {/* Active Animated Bronze Plumb-Line */}
          <motion.div
            style={{ scaleY }}
            className="absolute bottom-2 left-3 top-2 w-[2px] origin-top bg-gradient-to-b from-[#D49B54] via-[#ECC287] to-[#D49B54] shadow-[0_0_20px_rgba(212,155,84,0.8)] sm:left-5 lg:left-1/2 lg:-translate-x-1/2"
          />

          <div className="space-y-10 lg:space-y-14">
            {PROCESS_PHASES.map((phase, idx) => {
              const isLeft = idx % 2 === 0
              return (
                <motion.div
                  key={phase.id}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="relative grid grid-cols-1 lg:grid-cols-2 lg:gap-16"
                >
                  {/* Node Marker on Plumb-Line */}
                  <div className="absolute -left-8 top-7 flex h-7 w-7 items-center justify-center rounded-full border border-[#D49B54] bg-[#090A0D] font-mono text-[10px] font-bold text-[#ECC287] shadow-[0_0_20px_rgba(212,155,84,0.45)] sm:-left-[45px] lg:left-1/2 lg:-translate-x-1/2">
                    {phase.step}
                  </div>

                  {/* Alternating Card Placement on Desktop */}
                  <div
                    className={`${
                      isLeft ? 'lg:col-start-1 lg:pr-8' : 'lg:col-start-2 lg:pl-8'
                    }`}
                  >
                    <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#12151E] p-7 transition-all duration-500 hover:border-[#D49B54]/45 hover:bg-[#161A25] sm:p-8">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[10px] tracking-[0.22em] text-[#D49B54] uppercase">
                          {phase.code}
                        </span>
                        <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-white/65">
                          {phase.duration}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-bold text-[#F5F4F0]">
                        {phase.title}
                      </h3>
                      <p className="mt-1 font-serif text-lg italic text-[#D49B54]/90">
                        {phase.subtitle}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-[#9DA4B2]">
                        {phase.description}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                        {phase.deliverables.map((item) => (
                          <span
                            key={item}
                            className="rounded-lg border border-white/10 bg-[#090A0D]/70 px-3 py-1.5 font-mono text-[10px] tracking-[0.1em] text-white/75"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

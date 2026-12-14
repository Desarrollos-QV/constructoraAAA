import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Compass, Layers } from 'lucide-react'
import { useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { HERO_METRICS } from '../data/constructoraData'
import { HeroWireframeCanvas } from './HeroWireframeCanvas'
import { MagneticButton } from './MagneticButton'

interface HeroSectionProps {
  ready: boolean
  onNavigate: (id: string) => void
}

export function HeroSection({ ready, onNavigate }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [spotlight, setSpotlight] = useState({ x: 68, y: 42 })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.16])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0])

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setSpotlight({ x, y })
  }

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#090A0D] pt-20 sm:pt-24"
    >
      {/* Background Architectural Photograph with Scroll Parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <img
          src="/images/hero-tower.jpg"
          alt="Torre corporativa con exoesqueleto de bronce diseñada por Constructora AAA"
          className="h-full w-full object-cover object-[66%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090A0D] via-[#090A0D]/76 to-[#090A0D]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090A0D] via-transparent to-[#090A0D]/55" />
      </motion.div>

      {/* Interactive cursor-reactive blueprint grid illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-blueprint-grid transition-opacity duration-500"
        style={{
          maskImage: `radial-gradient(440px circle at ${spotlight.x}% ${spotlight.y}%, rgba(0,0,0,0.88), transparent 72%)`,
          WebkitMaskImage: `radial-gradient(440px circle at ${spotlight.x}% ${spotlight.y}%, rgba(0,0,0,0.88), transparent 72%)`,
        }}
      />

      {/* Real-time Interactive 3D Three.js Wireframe Elevation Overlay */}
      <HeroWireframeCanvas />

      {/* Main Above-the-Fold Editorial Composition */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 py-8 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:pb-12 lg:pt-8"
      >
        <div className="my-auto max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/12 bg-[#12141A]/75 px-4 py-2 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D49B54] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D49B54]" />
            </span>
            <span className="font-mono text-[11px] tracking-[0.22em] text-[#ECC287] uppercase">
              Ingeniería Estructural &amp; Edificación Clase AAA
            </span>
          </motion.div>

          {/* Monumental Masked Display Headline */}
          <h1 className="font-display text-[clamp(2.65rem,6.8vw,5.9rem)] font-extrabold leading-[0.94] tracking-[-0.03em] text-[#F5F4F0]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={{ y: '105%' }}
                animate={ready ? { y: '0%' } : {}}
                transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                CONSTRUIMOS
              </motion.span>
            </span>

            <span className="block overflow-hidden pb-1">
              <motion.span
                className="flex flex-wrap items-baseline gap-x-4"
                initial={{ y: '105%' }}
                animate={ready ? { y: '0%' } : {}}
                transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              >
                <span>EL</span>
                <span className="font-serif text-[1.12em] font-normal italic tracking-normal text-[#D49B54]">
                  horizonte
                </span>
              </motion.span>
            </span>

            <span className="block overflow-hidden pb-2">
              <motion.span
                className="block"
                initial={{ y: '105%' }}
                animate={ready ? { y: '0%' } : {}}
                transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                DEL FUTURO<span className="text-[#D49B54]">.</span>
              </motion.span>
            </span>
          </h1>

          {/* Copy */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#B6BCC8] sm:text-lg"
          >
            Transformamos acero, concreto de alta resistencia e ingeniería{' '}
            <span className="font-medium text-white">BIM 5D</span> en rascacielos corporativos,
            residencias escultóricas e infraestructura monumental diseñada para trascender
            generaciones.
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={() => onNavigate('obras')}
              cursorLabel="EXPLORAR"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-[#D49B54] px-7 py-4 text-xs font-bold tracking-[0.16em] text-[#090A0D] uppercase transition-all duration-300 hover:bg-[#ECC287] hover:shadow-[0_0_40px_rgba(212,155,84,0.45)]"
            >
              <span>Explorar Portafolio</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </MagneticButton>

            <MagneticButton
              onClick={() => onNavigate('rayos-x')}
              cursorLabel="RAYOS X"
              className="group inline-flex items-center gap-3 rounded-full border border-white/18 bg-[#12141A]/75 px-6 py-4 text-xs font-semibold tracking-[0.15em] text-[#F5F4F0] uppercase backdrop-blur-md transition-all duration-300 hover:border-[#D49B54]/70 hover:bg-[#191D26]"
            >
              <Layers className="h-4 w-4 text-[#D49B54] transition-transform duration-300 group-hover:scale-110" />
              <span>Escáner Estructural BIM</span>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Floating Architectural Telemetry Card Anchored Right-Bottom on Desktop */}
        <motion.button
          type="button"
          onClick={() => onNavigate('rayos-x')}
          data-cursor="INSPECCIONAR"
          initial={{ opacity: 0, x: 28 }}
          animate={ready ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="group hidden shrink-0 items-center gap-4 rounded-2xl border border-white/15 bg-[#0D0F14]/78 p-4 text-left backdrop-blur-xl transition-all duration-300 hover:border-[#D49B54]/60 hover:bg-[#121620]/90 lg:flex"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D49B54]/35 bg-[#D49B54]/10 text-[#D49B54] transition-transform duration-500 group-hover:rotate-45">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#D49B54] uppercase">
              OBRA DESTACADA · TORRE ÁUREA
            </p>
            <p className="mt-0.5 text-sm font-semibold text-white">
              Diagrid A-992 · 42 Niveles · LEED Platinum
            </p>
          </div>
          <div className="h-8 w-px bg-white/10" />
          <div className="text-right font-mono text-[10px] leading-relaxed text-white/55">
            <div>ELEV. +186.4 M</div>
            <div className="text-[#ECC287]">TOL. ±2.0 MM</div>
          </div>
        </motion.button>
      </motion.div>

      {/* Bottom Telemetry Strip & Animated Plumb-Line */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={ready ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.75, delay: 0.72 }}
        className="relative z-10 border-t border-white/10 bg-[#090A0D]/70 backdrop-blur-md"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 items-center gap-4 px-5 py-4 sm:px-8 md:grid-cols-4 lg:px-12">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col">
              <span className="font-mono text-[10px] tracking-[0.2em] text-white/45 uppercase">
                {metric.label}
              </span>
              <span className="mt-0.5 font-display text-sm font-bold tracking-wide text-[#F5F4F0] sm:text-base">
                {metric.value}
              </span>
            </div>
          ))}

          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={() => onNavigate('metricas')}
              className="group inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.22em] text-white/60 uppercase transition-colors hover:text-[#ECC287]"
              data-cursor="SCROLL"
            >
              <span className="hidden sm:inline">Desplazar</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition-all duration-300 group-hover:border-[#D49B54] group-hover:bg-[#D49B54]/10">
                <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#D49B54]" />
              </span>
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

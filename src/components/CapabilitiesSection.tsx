import { AnimatePresence, motion } from 'framer-motion'
import { Check, Cpu } from 'lucide-react'
import { useState } from 'react'
import { CAPABILITIES } from '../data/constructoraData'
import type { CapabilityItem } from '../data/constructoraData'

function ArchitecturalSchematicSVG({ type }: { type: CapabilityItem['blueprintType'] }) {
  const drawTransition = { duration: 1.05, ease: [0.22, 1, 0.36, 1] as const }

  if (type === 'tower') {
    return (
      <svg viewBox="0 0 420 280" className="h-full w-full" fill="none">
        {/* Ground datum */}
        <motion.line
          x1="36"
          y1="244"
          x2="384"
          y2="244"
          stroke="rgba(212,155,84,0.65)"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={drawTransition}
        />
        {/* Deep foundation piles */}
        {[150, 185, 220, 255].map((x, idx) => (
          <motion.line
            key={x}
            x1={x}
            y1="244"
            x2={x}
            y2="270"
            stroke="rgba(56,189,248,0.5)"
            strokeWidth="2"
            strokeDasharray="3 3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ ...drawTransition, delay: 0.1 * idx }}
          />
        ))}
        {/* Tower outer envelope */}
        <motion.path
          d="M140 244 L158 40 L262 40 L280 244"
          stroke="#F5F4F0"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={drawTransition}
        />
        {/* Crown & TMD core */}
        <motion.rect
          x="176"
          y="22"
          width="68"
          height="18"
          stroke="#D49B54"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ ...drawTransition, delay: 0.25 }}
        />
        {/* Cantilever sky decks */}
        <motion.path
          d="M118 118 H151 M269 86 H302 M116 178 H146"
          stroke="#D49B54"
          strokeWidth="2.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ ...drawTransition, delay: 0.3 }}
        />
        {/* Diagrid steel bracing */}
        <motion.path
          d="M140 244 L268 184 L150 124 L262 40 M280 244 L152 184 L270 124 L158 40"
          stroke="#D49B54"
          strokeWidth="1.4"
          strokeOpacity="0.85"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ ...drawTransition, delay: 0.2 }}
        />
        {/* Structural core */}
        <motion.rect
          x="194"
          y="40"
          width="32"
          height="204"
          stroke="rgba(56,189,248,0.55)"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ ...drawTransition, delay: 0.35 }}
        />
        {/* Dimension callout line */}
        <motion.path
          d="M326 40 V244 M318 40 H334 M318 244 H334"
          stroke="rgba(236,194,135,0.55)"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ ...drawTransition, delay: 0.45 }}
        />
        <text x="340" y="146" fill="#ECC287" fontSize="10" fontFamily="JetBrains Mono, monospace">
          +215M
        </text>
      </svg>
    )
  }

  if (type === 'bridge') {
    return (
      <svg viewBox="0 0 420 280" className="h-full w-full" fill="none">
        {/* Water line */}
        <motion.line
          x1="20"
          y1="234"
          x2="400"
          y2="234"
          stroke="rgba(56,189,248,0.45)"
          strokeWidth="1.2"
          strokeDasharray="6 4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={drawTransition}
        />
        {/* Bridge deck */}
        <motion.path
          d="M24 188 Q210 174 396 188"
          stroke="#F5F4F0"
          strokeWidth="3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={drawTransition}
        />
        {/* Sculptural pylons */}
        <motion.path
          d="M128 244 L138 56 L148 244 M272 244 L282 56 L292 244"
          stroke="#F5F4F0"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ ...drawTransition, delay: 0.15 }}
        />
        {/* Stay cables left & right fans */}
        {[46, 68, 90, 112, 166, 188, 210].map((tx, i) => (
          <motion.line
            key={`l-${tx}`}
            x1="138"
            y1={66 + i * 7}
            x2={tx}
            y2="184"
            stroke="#D49B54"
            strokeWidth="1.2"
            strokeOpacity="0.82"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.7, delay: 0.25 + i * 0.05 }}
          />
        ))}
        {[210, 232, 254, 308, 330, 352, 374].map((tx, i) => (
          <motion.line
            key={`r-${tx}`}
            x1="282"
            y1={66 + i * 7}
            x2={tx}
            y2="184"
            stroke="#D49B54"
            strokeWidth="1.2"
            strokeOpacity="0.82"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.7, delay: 0.3 + i * 0.05 }}
          />
        ))}
        {/* Span marker */}
        <motion.path
          d="M138 256 H282 M138 249 V263 M282 249 V263"
          stroke="rgba(236,194,135,0.65)"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ ...drawTransition, delay: 0.5 }}
        />
        <text x="176" y="271" fill="#ECC287" fontSize="10" fontFamily="JetBrains Mono, monospace">
          CLARO 420M
        </text>
      </svg>
    )
  }

  if (type === 'bim') {
    return (
      <svg viewBox="0 0 420 280" className="h-full w-full" fill="none">
        {/* Isometric BIM 5D Exploded Layers */}
        {[0, 42, 84].map((offset, idx) => (
          <motion.path
            key={offset}
            d={`M210 ${42 + offset} L328 ${92 + offset} L210 ${142 + offset} L92 ${92 + offset} Z`}
            stroke={idx === 1 ? '#D49B54' : idx === 2 ? '#38BDF8' : '#F5F4F0'}
            strokeWidth={idx === 1 ? '2' : '1.4'}
            fill={idx === 1 ? 'rgba(212,155,84,0.08)' : 'rgba(56,189,248,0.04)'}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.9, delay: idx * 0.16 }}
          />
        ))}
        {/* Vertical BIM synchronization vectors */}
        {[
          [210, 42, 210, 226],
          [328, 92, 328, 176],
          [92, 92, 92, 176],
        ].map(([x1, y1, x2, y2], idx) => (
          <motion.line
            key={idx}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="1"
            strokeDasharray="3 4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, delay: 0.4 + idx * 0.1 }}
          />
        ))}
        <text x="336" y="96" fill="#F5F4F0" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          ARQ · LOD 400
        </text>
        <text x="336" y="138" fill="#ECC287" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          ESTRUCTURA 5D
        </text>
        <text x="336" y="180" fill="#7DD3FC" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          MEP · CLASH 0%
        </text>
      </svg>
    )
  }

  // industrial
  return (
    <svg viewBox="0 0 420 280" className="h-full w-full" fill="none">
      {/* Ground slab */}
      <motion.line
        x1="30"
        y1="226"
        x2="390"
        y2="226"
        stroke="#D49B54"
        strokeWidth="2.5"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={drawTransition}
      />
      {/* Sawtooth / Catenary Roof Ribs */}
      <motion.path
        d="M52 226 V116 L124 86 V122 L196 86 V122 L268 86 V122 L340 86 V226"
        stroke="#F5F4F0"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={drawTransition}
      />
      {/* Solar PV Roof Strips */}
      {[
        [58, 113, 120, 88],
        [130, 118, 192, 88],
        [202, 118, 264, 88],
        [274, 118, 336, 88],
      ].map(([x1, y1, x2, y2], idx) => (
        <motion.line
          key={idx}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="#38BDF8"
          strokeWidth="2.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7, delay: 0.2 + idx * 0.08 }}
        />
      ))}
      {/* Long-span steel trusses */}
      <motion.path
        d="M52 146 H340 M52 146 L94 126 L136 146 L178 126 L220 146 L262 126 L304 146 L340 126"
        stroke="#D49B54"
        strokeWidth="1.2"
        strokeOpacity="0.85"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ ...drawTransition, delay: 0.3 }}
      />
      <text x="54" y="250" fill="#ECC287" fontSize="10" fontFamily="JetBrains Mono, monospace">
        LOSA SUPERPLANA FMIN 100 · SOLAR 6.4 MW · EDGE ZERO CARBON
      </text>
    </svg>
  )
}

export function CapabilitiesSection() {
  const [activeId, setActiveId] = useState(CAPABILITIES[0].id)
  const active = CAPABILITIES.find((c) => c.id === activeId) ?? CAPABILITIES[0]

  return (
    <section
      id="ingenieria"
      className="relative overflow-hidden border-t border-white/10 bg-[#090A0D] py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-30" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.24em] text-[#D49B54] uppercase">
              <Cpu className="h-4 w-4" />
              <span>03 // CAPACIDADES E INGENIERÍA</span>
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-[#F5F4F0] sm:text-5xl">
              Dominio técnico en{' '}
              <span className="font-serif font-normal italic text-[#D49B54]">cada especialidad</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#8B92A1] sm:text-base">
            Integramos cálculo estructural, tecnología BIM 5D y ejecución en sitio bajo un solo
            comando técnico de máxima responsabilidad.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Interactive Discipline Selector */}
          <div className="flex flex-col gap-3 lg:col-span-5">
            {CAPABILITIES.map((cap) => {
              const isSelected = cap.id === active.id
              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => setActiveId(cap.id)}
                  onMouseEnter={() => setActiveId(cap.id)}
                  className={`group relative overflow-hidden rounded-2xl border p-6 text-left transition-all duration-300 ${
                    isSelected
                      ? 'border-[#D49B54]/70 bg-[#141821] shadow-[0_14px_45px_rgba(0,0,0,0.45)]'
                      : 'border-white/10 bg-[#0E1016] hover:border-white/25 hover:bg-[#12151D]'
                  }`}
                >
                  {/* Animated left active indicator bar */}
                  {isSelected && (
                    <motion.span
                      layoutId="capabilityActiveBar"
                      className="absolute bottom-4 left-0 top-4 w-[3px] rounded-r-full bg-[#D49B54]"
                    />
                  )}

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span
                        className={`font-mono text-[11px] tracking-[0.2em] ${
                          isSelected ? 'text-[#D49B54]' : 'text-white/40'
                        }`}
                      >
                        DISCIPLINA // {cap.number}
                      </span>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-[#F5F4F0] sm:text-2xl">
                        {cap.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#8B92A1]">{cap.subtitle}</p>
                    </div>

                    <span
                      className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-mono text-xs transition-colors ${
                        isSelected
                          ? 'border-[#D49B54] bg-[#D49B54] font-bold text-[#090A0D]'
                          : 'border-white/15 text-white/50 group-hover:border-white/35'
                      }`}
                    >
                      {cap.number}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Right Live CAD Blueprint & Specifications Display */}
          <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-[#0E1118] p-6 sm:p-8 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full flex-col justify-between gap-6"
              >
                {/* Live Self-Drawing Blueprint Viewport */}
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#070D17] bg-blueprint-grid p-4 sm:p-6">
                  {/* Subtle animated laser scan line */}
                  <div className="animate-scan pointer-events-none absolute left-0 right-0 top-0 h-16 bg-gradient-to-b from-transparent via-[#D49B54]/14 to-transparent" />

                  <div className="mb-2 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-[#7DD3FC]">
                    <span>ESQUEMA ESTRUCTURAL // {active.blueprintType.toUpperCase()}</span>
                    <span className="text-[#ECC287]">ESCALA 1:250 · BIM LOD 400</span>
                  </div>

                  <div className="h-[210px] w-full sm:h-[240px]">
                    <ArchitecturalSchematicSVG type={active.blueprintType} />
                  </div>
                </div>

                {/* Narrative & Metrics */}
                <div>
                  <p className="text-sm leading-relaxed text-[#C2C8D4] sm:text-base">
                    {active.description}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {active.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-white/10 bg-[#141822] p-4"
                      >
                        <span className="block font-mono text-[10px] tracking-[0.16em] text-white/45 uppercase">
                          {m.label}
                        </span>
                        <span className="mt-1 block font-display text-lg font-bold text-[#ECC287]">
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-5 sm:grid-cols-1">
                    {active.deliverables.map((del) => (
                      <li key={del} className="flex items-center gap-3 text-sm text-white/80">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D49B54]/15 text-[#D49B54]">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

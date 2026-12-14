import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Building2,
  Calculator,
  CheckCircle2,
  Factory,
  Home,
  Landmark,
  Sparkles,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import type { ProjectItem } from '../data/constructoraData'
import { MagneticButton } from './MagneticButton'

type BuildingType = ProjectItem['category']
type StandardTier = 'aaa' | 'leed-gold' | 'leed-platinum'

const BUILDING_OPTIONS: {
  id: BuildingType
  label: string
  ratePerSqm: number
  monthsBase: number
  icon: typeof Building2
}[] = [
  { id: 'corporativo', label: 'Torre Corporativa', ratePerSqm: 1950, monthsBase: 14, icon: Building2 },
  { id: 'residencial', label: 'Residencial Lujo', ratePerSqm: 2250, monthsBase: 12, icon: Home },
  { id: 'infraestructura', label: 'Infraestructura Civil', ratePerSqm: 2600, monthsBase: 16, icon: Landmark },
  { id: 'industrial', label: 'Hub Industrial 4.0', ratePerSqm: 1180, monthsBase: 9, icon: Factory },
]

const TIER_OPTIONS: {
  id: StandardTier
  label: string
  multiplier: number
  carbonReduction: string
  tag: string
}[] = [
  {
    id: 'aaa',
    label: 'Estándar AAA',
    multiplier: 1,
    carbonReduction: '-18%',
    tag: 'ISO 9001 + BIM 4D',
  },
  {
    id: 'leed-gold',
    label: 'LEED Gold',
    multiplier: 1.12,
    carbonReduction: '-31%',
    tag: 'Eficiencia Energética',
  },
  {
    id: 'leed-platinum',
    label: 'LEED Platinum',
    multiplier: 1.24,
    carbonReduction: '-44%',
    tag: 'BIM 5D + Gemelo Digital',
  },
]

interface ProjectEstimatorSectionProps {
  selectedCategory: BuildingType
  onSelectCategory: (category: BuildingType) => void
}

export function ProjectEstimatorSection({
  selectedCategory: buildingType,
  onSelectCategory: setBuildingType,
}: ProjectEstimatorSectionProps) {
  const [area, setArea] = useState(18000)
  const [tier, setTier] = useState<StandardTier>('leed-platinum')

  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [email, setEmail] = useState('')
  const [submittedFolio, setSubmittedFolio] = useState<string | null>(null)

  const estimate = useMemo(() => {
    const selectedType =
      BUILDING_OPTIONS.find((o) => o.id === buildingType) ?? BUILDING_OPTIONS[0]
    const selectedTier = TIER_OPTIONS.find((t) => t.id === tier) ?? TIER_OPTIONS[2]

    const baseCost = area * selectedType.ratePerSqm * selectedTier.multiplier
    const minM = (baseCost * 0.92) / 1_000_000
    const maxM = (baseCost * 1.08) / 1_000_000
    const months = Math.round(selectedType.monthsBase + Math.sqrt(area / 1000) * 2.4)
    const specialists = Math.max(18, Math.round(area / 520))

    return {
      minM: minM.toFixed(1),
      maxM: maxM.toFixed(1),
      months,
      specialists,
      carbon: selectedTier.carbonReduction,
      typeLabel: selectedType.label,
      tierLabel: selectedTier.label,
    }
  }, [area, buildingType, tier])

  const sliderPct = ((area - 2000) / (60000 - 2000)) * 100

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const randomCode = Math.floor(1000 + Math.random() * 9000)
    setSubmittedFolio(`AAA-2026-${randomCode}`)
  }

  return (
    <section
      id="cotizador"
      className="relative overflow-hidden border-t border-white/10 bg-[#090A0D] py-24 lg:py-32"
    >
      {/* Subtle bronze radial ambient light */}
      <div className="pointer-events-none absolute -right-40 top-1/4 h-[520px] w-[520px] rounded-full bg-[#D49B54]/10 blur-[140px]" />
      <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-30" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.24em] text-[#D49B54] uppercase">
              <Calculator className="h-4 w-4" />
              <span>05 // CONFIGURADOR DE PROYECTO AAA</span>
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-[#F5F4F0] sm:text-5xl">
              Estima tu obra en{' '}
              <span className="font-serif font-normal italic text-[#D49B54]">tiempo real</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#8B92A1] sm:text-base">
            Ajusta tipología, superficie y estándar de certificación para obtener un cálculo
            paramétrico inmediato y agendar sesión con Dirección de Ingeniería.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Interactive Configurator Controls */}
          <div className="flex flex-col justify-between gap-8 rounded-3xl border border-white/12 bg-[#10131B] p-6 sm:p-8 lg:col-span-7">
            {/* Step 1: Building Type */}
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.2em] text-[#D49B54] uppercase">
                  01 · TIPOLOGÍA ESTRUCTURAL
                </span>
                <span className="font-mono text-[10px] text-white/40">SELECCIÓN ACTIVA</span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {BUILDING_OPTIONS.map((opt) => {
                  const Icon = opt.icon
                  const active = buildingType === opt.id
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setBuildingType(opt.id)}
                      className={`flex items-center gap-3.5 rounded-2xl border p-4 text-left transition-all duration-300 ${
                        active
                          ? 'border-[#D49B54] bg-[#D49B54]/12 text-white shadow-[0_0_24px_rgba(212,155,84,0.16)]'
                          : 'border-white/10 bg-[#090A0D]/60 text-white/65 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                          active
                            ? 'border-[#D49B54] bg-[#D49B54] text-[#090A0D]'
                            : 'border-white/10 bg-white/[0.03] text-[#D49B54]'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <span className="block text-sm font-bold">{opt.label}</span>
                        <span className="font-mono text-[10px] text-white/45">
                          BASE ~${opt.ratePerSqm.toLocaleString('en-US')} USD/m²
                        </span>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Step 2: Area Slider */}
            <div className="rounded-2xl border border-white/10 bg-[#090A0D]/65 p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <label
                  htmlFor="area-range"
                  className="font-mono text-[11px] tracking-[0.2em] text-[#D49B54] uppercase"
                >
                  02 · SUPERFICIE PROYECTADA
                </label>
                <span className="font-display text-3xl font-extrabold tabular-nums text-[#F5F4F0]">
                  {area.toLocaleString('es-MX')}{' '}
                  <span className="font-mono text-sm font-normal text-[#D49B54]">m²</span>
                </span>
              </div>

              <div className="mt-5">
                <input
                  id="area-range"
                  type="range"
                  min={2000}
                  max={60000}
                  step={1000}
                  value={area}
                  onChange={(e) => setArea(Number(e.target.value))}
                  className="aaa-slider"
                  style={{
                    background: `linear-gradient(to right, #D49B54 0%, #ECC287 ${sliderPct}%, rgba(255,255,255,0.14) ${sliderPct}%, rgba(255,255,255,0.14) 100%)`,
                  }}
                />
                <div className="mt-3 flex justify-between font-mono text-[10px] text-white/40">
                  <span>2,000 m²</span>
                  <span>20,000 m²</span>
                  <span>40,000 m²</span>
                  <span>60,000 m²</span>
                </div>
              </div>
            </div>

            {/* Step 3: Certification Tier */}
            <div>
              <span className="mb-4 block font-mono text-[11px] tracking-[0.2em] text-[#D49B54] uppercase">
                03 · ESTÁNDAR DE CERTIFICACIÓN &amp; TECNOLOGÍA
              </span>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {TIER_OPTIONS.map((t) => {
                  const active = tier === t.id
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTier(t.id)}
                      className={`rounded-2xl border p-4 text-left transition-all duration-300 ${
                        active
                          ? 'border-[#D49B54] bg-[#D49B54]/12 text-white'
                          : 'border-white/10 bg-[#090A0D]/60 text-white/60 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      <span className="block text-sm font-bold">{t.label}</span>
                      <span className="mt-1 block font-mono text-[10px] text-[#ECC287]/85">
                        {t.tag}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right Live Parametrics Output + Executive Inquiry Form */}
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[#D49B54]/30 bg-gradient-to-b from-[#161924] to-[#0E1016] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.55)] sm:p-8 lg:col-span-5">
            {/* Parametric Telemetry Box */}
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#ECC287] uppercase">
                  <Sparkles className="h-3.5 w-3.5 text-[#D49B54]" />
                  <span>ESTIMACIÓN PARAMÉTRICA</span>
                </span>
                <span className="font-mono text-[10px] text-white/45">USD REF.</span>
              </div>

              <div className="mt-5">
                <span className="font-mono text-[10px] tracking-[0.18em] text-white/50 uppercase">
                  RANGO DE INVERSIÓN ESTIMADO
                </span>
                <motion.div
                  key={`${estimate.minM}-${estimate.maxM}`}
                  initial={{ opacity: 0.4, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="mt-1 font-display text-3xl font-extrabold tabular-nums tracking-tight text-[#F5F4F0] sm:text-4xl"
                >
                  ${estimate.minM}M – ${estimate.maxM}M{' '}
                  <span className="font-mono text-sm font-medium text-[#D49B54]">USD</span>
                </motion.div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-white/10 bg-[#090A0D]/70 p-3">
                  <span className="block font-mono text-[9px] tracking-[0.14em] text-white/45 uppercase">
                    PLAZO EST.
                  </span>
                  <span className="mt-1 block font-display text-lg font-bold tabular-nums text-white">
                    {estimate.months} Meses
                  </span>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#090A0D]/70 p-3">
                  <span className="block font-mono text-[9px] tracking-[0.14em] text-white/45 uppercase">
                    INGENIEROS
                  </span>
                  <span className="mt-1 block font-display text-lg font-bold tabular-nums text-white">
                    {estimate.specialists}+
                  </span>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#090A0D]/70 p-3">
                  <span className="block font-mono text-[9px] tracking-[0.14em] text-white/45 uppercase">
                    AHORRO CO₂
                  </span>
                  <span className="mt-1 block font-display text-lg font-bold text-[#ECC287]">
                    {estimate.carbon}
                  </span>
                </div>
              </div>
            </div>

            {/* Executive Contact Form */}
            <AnimatePresence mode="wait">
              {submittedFolio ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-[#D49B54]/40 bg-[#090A0D]/80 p-6 text-center"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#D49B54]/15 text-[#D49B54]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <span className="mt-4 font-mono text-[11px] tracking-[0.22em] text-[#ECC287] uppercase">
                    EXPEDIENTE REGISTRADO · {submittedFolio}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    Solicitud Recibida
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9DA4B2]">
                    Gracias, <span className="text-white">{name || 'equipo'}</span>. Un Director de
                    Ingeniería revisará tu proyecto{' '}
                    <span className="text-[#ECC287]">{estimate.typeLabel}</span> (
                    {area.toLocaleString('es-MX')} m² · {estimate.tierLabel}) en menos de 24 horas.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedFolio(null)
                      setName('')
                      setCompany('')
                      setEmail('')
                    }}
                    className="mt-6 rounded-full border border-white/15 px-5 py-2 font-mono text-[11px] tracking-[0.16em] text-white/75 uppercase transition-colors hover:border-[#D49B54] hover:text-white"
                  >
                    Configurar Otro Proyecto
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-3.5 border-t border-white/10 pt-5"
                >
                  <p className="font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase">
                    RECIBIR DOSSIER TÉCNICO &amp; AGENDA DIRECTIVA
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nombre completo"
                      className="w-full rounded-xl border border-white/12 bg-[#090A0D]/80 px-4 py-3 text-sm text-white placeholder-white/35 outline-none transition-colors focus:border-[#D49B54]"
                    />
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Empresa / Desarrolladora"
                      className="w-full rounded-xl border border-white/12 bg-[#090A0D]/80 px-4 py-3 text-sm text-white placeholder-white/35 outline-none transition-colors focus:border-[#D49B54]"
                    />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Correo corporativo"
                    className="w-full rounded-xl border border-white/12 bg-[#090A0D]/80 px-4 py-3 text-sm text-white placeholder-white/35 outline-none transition-colors focus:border-[#D49B54]"
                  />

                  <div className="pt-2">
                    <MagneticButton
                      type="submit"
                      cursorLabel="ENVIAR"
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D49B54] px-6 py-4 text-xs font-bold tracking-[0.16em] text-[#090A0D] uppercase transition-all duration-300 hover:bg-[#ECC287] hover:shadow-[0_0_32px_rgba(212,155,84,0.45)]"
                    >
                      <span>Solicitar Propuesta Ejecutiva</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </MagneticButton>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

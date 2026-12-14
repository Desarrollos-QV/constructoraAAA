import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Award, CheckCircle2, Eye, Layers, MapPin, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { ProjectItem } from '../data/constructoraData'

interface ProjectModalProps {
  project: ProjectItem | null
  onClose: () => void
  onRequestQuote: (category: ProjectItem['category']) => void
}

export function ProjectModal({ project, onClose, onRequestQuote }: ProjectModalProps) {
  const [blueprintProjectId, setBlueprintProjectId] = useState<string | null>(null)
  const blueprintMode = project !== null && blueprintProjectId === project.id

  useEffect(() => {
    if (!project) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#090A0D]/85 p-4 backdrop-blur-xl sm:p-6 lg:p-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0E1016] text-[#F5F4F0] shadow-[0_32px_100px_rgba(0,0,0,0.85)]"
          >
            {/* Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#0E1016]/92 px-6 py-4 backdrop-blur-md sm:px-8">
              <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-[#D49B54] uppercase">
                <span>{project.code}</span>
                <span className="text-white/25">/</span>
                <span className="text-white/60">{project.coordinates}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar expediente"
                data-cursor="CERRAR"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/80 transition-colors hover:border-[#D49B54] hover:text-[#ECC287]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Hero Visual with Live CAD Blueprint Mode Toggle */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#07101C]">
              <img
                src={project.image}
                alt={project.title}
                className={`h-full w-full object-cover transition-all duration-700 ${
                  blueprintMode
                    ? 'scale-[1.03] contrast-150 grayscale invert hue-rotate-180 brightness-90 saturate-200'
                    : 'scale-100'
                }`}
              />
              {blueprintMode && (
                <div className="pointer-events-none absolute inset-0 bg-[#0A2540]/55 bg-blueprint-grid mix-blend-color" />
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1016] via-transparent to-transparent" />

              {/* Toggle Blueprint Filter Button */}
              <button
                type="button"
                onClick={() =>
                  setBlueprintProjectId((curr) => (curr === project.id ? null : project.id))
                }
                className="absolute bottom-5 right-5 z-10 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#090A0D]/80 px-4 py-2 font-mono text-[11px] tracking-[0.16em] text-[#ECC287] uppercase backdrop-blur-md transition-all hover:border-[#D49B54] hover:bg-[#090A0D]"
              >
                {blueprintMode ? <Eye className="h-3.5 w-3.5" /> : <Layers className="h-3.5 w-3.5" />}
                <span>{blueprintMode ? 'Ver Obra Real' : 'Vista Plano CAD'}</span>
              </button>

              <div className="absolute bottom-5 left-6 z-10 sm:left-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D49B54]/40 bg-[#090A0D]/75 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-[#ECC287] uppercase backdrop-blur-md">
                  <Award className="h-3.5 w-3.5" />
                  <span>{project.certification}</span>
                </div>
                <h3 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
                  {project.title}
                </h3>
                <p className="mt-1 flex items-center gap-2 text-xs text-white/75 sm:text-sm">
                  <MapPin className="h-3.5 w-3.5 text-[#D49B54]" />
                  <span>
                    {project.location} · {project.year} · {project.heightOrSpan}
                  </span>
                </p>
              </div>
            </div>

            {/* Body Content */}
            <div className="p-6 sm:p-8 lg:p-10">
              {/* Specs Strip */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {project.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-xl border border-white/10 bg-[#141720] p-4"
                  >
                    <span className="block font-mono text-[10px] tracking-[0.16em] text-white/45 uppercase">
                      {spec.label}
                    </span>
                    <span className="mt-1.5 block font-display text-sm font-bold text-[#F5F4F0] sm:text-base">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Challenge & Solution */}
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-6">
                  <span className="font-mono text-[10px] tracking-[0.22em] text-[#D49B54] uppercase">
                    DESAFÍO ESTRUCTURAL
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-[#B6BCC8]">{project.challenge}</p>
                </div>

                <div className="rounded-2xl border border-[#D49B54]/20 bg-[#D49B54]/[0.04] p-6">
                  <span className="font-mono text-[10px] tracking-[0.22em] text-[#ECC287] uppercase">
                    SOLUCIÓN CONSTRUCTORA AAA
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-[#E4E7ED]">{project.solution}</p>
                </div>
              </div>

              {/* Highlights + Action */}
              <div className="mt-8 flex flex-col justify-between gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center">
                <ul className="space-y-2.5">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-[#D2D6DE]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D49B54]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onRequestQuote(project.category)}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#D49B54] px-7 py-4 text-xs font-bold tracking-[0.14em] text-[#090A0D] uppercase transition-all hover:bg-[#ECC287] hover:shadow-[0_0_32px_rgba(212,155,84,0.45)]"
                >
                  <span>Cotizar Obra Similar</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, Award, MapPin } from 'lucide-react'
import { useState } from 'react'
import type { MouseEvent } from 'react'
import { PROJECTS } from '../data/constructoraData'
import type { ProjectCategory, ProjectItem } from '../data/constructoraData'

const CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'todos', label: 'Todas las Obras' },
  { id: 'corporativo', label: 'Corporativo' },
  { id: 'residencial', label: 'Residencial' },
  { id: 'infraestructura', label: 'Infraestructura' },
  { id: 'industrial', label: 'Hub Logístico' },
]

function ProjectCard({
  project,
  idx,
  onSelect,
}: {
  project: ProjectItem
  idx: number
  onSelect: (project: ProjectItem) => void
}) {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [3.5, -3.5]), {
    stiffness: 220,
    damping: 24,
  })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-3.5, 3.5]), {
    stiffness: 220,
    damping: 24,
  })

  const [glare, setGlare] = useState({ x: 50, y: 50, active: false })

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    mx.set(px - 0.5)
    my.set(py - 0.5)
    setGlare({ x: px * 100, y: py * 100, active: true })
  }

  const handleMouseLeave = () => {
    mx.set(0)
    my.set(0)
    setGlare((g) => ({ ...g, active: false }))
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(project)}
      data-cursor="VER OBRA"
      className="group relative cursor-pointer overflow-hidden rounded-3xl border border-[#0F1116]/12 bg-white shadow-[0_14px_45px_rgba(15,17,22,0.06)] transition-shadow duration-500 hover:shadow-[0_32px_80px_rgba(15,17,22,0.16)] will-change-transform"
    >
      {/* Subtle architectural specular highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-500"
        style={{
          opacity: glare.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${glare.x}% ${glare.y}%, rgba(212,155,84,0.12), transparent 65%)`,
        }}
      />

      {/* Image Stage */}
      <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#111318]">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090A0D]/78 via-[#090A0D]/15 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />

        {/* Top Metadata Pills */}
        <div className="absolute left-5 right-5 top-5 flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/20 bg-[#090A0D]/70 px-3.5 py-1 font-mono text-[10px] tracking-[0.2em] text-[#ECC287] uppercase backdrop-blur-md">
            {project.code} · {project.categoryLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#090A0D]/70 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-white/90 uppercase backdrop-blur-md">
            <Award className="h-3 w-3 text-[#D49B54]" />
            {project.certification}
          </span>
        </div>

        {/* Bottom Over-Image Specs */}
        <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
          <div>
            <span className="font-mono text-[10px] tracking-[0.2em] text-white/70">
              {project.coordinates}
            </span>
            <h3 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
              {project.title}
            </h3>
          </div>
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:border-[#D49B54] group-hover:bg-[#D49B54] group-hover:text-[#090A0D]">
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </div>
        </div>
      </div>

      {/* Editorial Spec Footer */}
      <div className="relative z-10 p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0F1116]/10 pb-4">
          <span className="flex items-center gap-1.5 text-xs font-medium text-[#4B5160]">
            <MapPin className="h-3.5 w-3.5 text-[#9E6A28]" />
            {project.location}
          </span>
          <div className="flex items-center gap-3 font-mono text-[11px] font-semibold text-[#0F1116]">
            <span>{project.area}</span>
            <span className="text-[#0F1116]/25">|</span>
            <span className="text-[#9E6A28]">{project.year}</span>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#4B5160]">{project.summary}</p>

        <div className="mt-5 flex items-center justify-between">
          <span className="font-mono text-[11px] tracking-[0.16em] text-[#0F1116]/55 uppercase">
            {project.heightOrSpan}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.12em] text-[#0F1116] uppercase transition-colors group-hover:text-[#9E6A28]">
            <span>Expediente Técnico</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </motion.article>
  )
}

interface ProjectsShowcaseProps {
  onSelectProject: (project: ProjectItem) => void
}

export function ProjectsShowcase({ onSelectProject }: ProjectsShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('todos')

  const filtered =
    activeCategory === 'todos'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory)

  return (
    <section
      id="obras"
      className="relative overflow-hidden bg-[#F2EFE9] py-24 text-[#0F1116] lg:py-32"
    >
      {/* Subtle architectural limestone grid */}
      <div className="pointer-events-none absolute inset-0 bg-arch-grid-light opacity-70" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Editorial Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#0F1116]/12 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold tracking-[0.24em] text-[#9E6A28] uppercase">
              01 // PORTAFOLIO SELECTO
            </span>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.02] tracking-tight text-[#0F1116] sm:text-6xl">
              Obras que redefinen{' '}
              <span className="font-serif font-normal italic text-[#9E6A28]">el paisaje urbano</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#4B5160] sm:text-base">
            Cada proyecto combina rigor estructural, curaduría material y arquitectura icónica.
            Selecciona cualquier obra para inspeccionar su expediente técnico completo.
          </p>
        </div>

        {/* Shared-Element Animated Category Filter Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-[#0F1116]/12 bg-white/75 p-1.5 backdrop-blur-md">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors ${
                    isActive ? 'text-[#F5F4F0]' : 'text-[#4B5160] hover:text-[#0F1116]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#0F1116]"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              )
            })}
          </div>

          <span className="font-mono text-xs tracking-[0.18em] text-[#4B5160] uppercase">
            MOSTRANDO 0{filtered.length} / 0{PROJECTS.length} HITOS
          </span>
        </div>

        {/* Architectural Editorial Grid */}
        <motion.div layout className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                idx={idx}
                onSelect={onSelectProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

import Lenis from 'lenis'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArchitecturalPreloader } from './components/ArchitecturalPreloader'
import { CapabilitiesSection } from './components/CapabilitiesSection'
import { CustomCursor } from './components/CustomCursor'
import { FooterSection } from './components/FooterSection'
import { HeroSection } from './components/HeroSection'
import { MetricsRibbon } from './components/MetricsRibbon'
import { Navbar } from './components/Navbar'
import { ProcessTimelineSection } from './components/ProcessTimelineSection'
import { ProjectEstimatorSection } from './components/ProjectEstimatorSection'
import { ProjectModal } from './components/ProjectModal'
import { ProjectsShowcase } from './components/ProjectsShowcase'
import { XRayBlueprintSection } from './components/XRayBlueprintSection'
import type { ProjectItem } from './data/constructoraData'

export function App() {
  const [preloaderDone, setPreloaderDone] = useState(false)
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [estimatorCategory, setEstimatorCategory] =
    useState<ProjectItem['category']>('corporativo')
  const lenisRef = useRef<Lenis | null>(null)

  // Initialize Lenis silky inertial scroll
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    })
    lenisRef.current = lenis

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Pause Lenis scroll when case study modal is open
  useEffect(() => {
    if (selectedProject) {
      lenisRef.current?.stop()
      document.body.style.overflow = 'hidden'
    } else {
      lenisRef.current?.start()
      document.body.style.overflow = ''
    }
  }, [selectedProject])

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -72, duration: 1.25 })
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  const handleRequestQuoteFromModal = useCallback(
    (category: ProjectItem['category']) => {
      setSelectedProject(null)
      setEstimatorCategory(category)
      setTimeout(() => {
        scrollToSection('cotizador')
      }, 280)
    },
    [scrollToSection],
  )

  return (
    <div className="relative min-h-screen bg-[#090A0D] text-[#F5F4F0]">
      {/* Subtle architectural film grain */}
      <div className="noise-overlay pointer-events-none fixed inset-0 z-[60] opacity-70" />

      {/* Precision Magnetic Cursor (desktop fine pointers) */}
      <CustomCursor />

      {/* Architectural Monogram Preloader */}
      {!preloaderDone && (
        <ArchitecturalPreloader onComplete={() => setPreloaderDone(true)} />
      )}

      {/* Floating Glassmorphic Navigation */}
      <Navbar onNavigate={scrollToSection} />

      {/* Main Experience */}
      <main>
        <HeroSection ready={preloaderDone} onNavigate={scrollToSection} />
        <MetricsRibbon />
        <ProjectsShowcase onSelectProject={setSelectedProject} />
        <XRayBlueprintSection />
        <CapabilitiesSection />
        <ProcessTimelineSection />
        <ProjectEstimatorSection
          selectedCategory={estimatorCategory}
          onSelectCategory={setEstimatorCategory}
        />
      </main>

      <FooterSection onNavigate={scrollToSection} />

      {/* Case Study Expediente Técnico Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestQuote={handleRequestQuoteFromModal}
      />
    </div>
  )
}

export default App

import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { MagneticButton } from './MagneticButton'

const NAV_LINKS = [
  { id: 'obras', index: '01', label: 'Obras Icónicas' },
  { id: 'rayos-x', index: '02', label: 'Rayos X BIM' },
  { id: 'ingenieria', index: '03', label: 'Ingeniería' },
  { id: 'proceso', index: '04', label: 'Proceso' },
  { id: 'cotizador', index: '05', label: 'Simulador' },
]

interface NavbarProps {
  onNavigate: (id: string) => void
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = (id: string) => {
    setMenuOpen(false)
    onNavigate(id)
  }

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/10 bg-[#090A0D]/80 py-3.5 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
            : 'border-b border-transparent bg-gradient-to-b from-[#090A0D]/75 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Logo */}
          <button
            type="button"
            onClick={() => handleLinkClick('hero')}
            className="group flex items-center gap-3.5 text-left"
            data-cursor="INICIO"
          >
            <div className="relative flex h-10 w-10 items-center justify-center border border-[#D49B54]/40 bg-[#12141A]/90 transition-colors duration-300 group-hover:border-[#D49B54]">
              <svg viewBox="0 0 64 64" className="h-6 w-6" fill="none">
                <path d="M12 50L32 12L52 50" stroke="#F5F4F0" strokeWidth="4" strokeLinecap="square" />
                <path d="M21 50L32 28L43 50" stroke="#D49B54" strokeWidth="3" strokeLinecap="square" />
                <line x1="19" y1="40" x2="45" y2="40" stroke="#D49B54" strokeWidth="2.5" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-sm font-bold tracking-[0.22em] text-[#F5F4F0] sm:text-base">
                CONSTRUCTORA <span className="text-[#D49B54]">AAA</span>
              </span>
              <span className="font-mono text-[9px] tracking-[0.24em] text-white/45 uppercase">
                Ingeniería &amp; Arquitectura
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-[#12141A]/65 px-2 py-1.5 backdrop-blur-md lg:flex">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className="group relative flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium tracking-wide text-white/75 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                <span className="font-mono text-[10px] text-[#D49B54]/75 transition-colors group-hover:text-[#ECC287]">
                  {item.index}
                </span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Right CTA + Mobile Menu */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <MagneticButton
                onClick={() => handleLinkClick('cotizador')}
                cursorLabel="COTIZAR"
                className="group inline-flex items-center gap-2 rounded-full bg-[#D49B54] px-5 py-2.5 text-xs font-bold tracking-[0.12em] text-[#090A0D] uppercase transition-all duration-300 hover:bg-[#ECC287] hover:shadow-[0_0_28px_rgba(212,155,84,0.4)]"
              >
                <span>Iniciar Proyecto</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Abrir menú"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#D49B54]/60 hover:text-[#ECC287] lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Hairline Scroll Progress */}
        <motion.div
          style={{ scaleX }}
          className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#D49B54] via-[#ECC287] to-[#D49B54]"
        />
      </header>

      {/* Fullscreen Architectural Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#090A0D]/98 px-6 pb-10 pt-28 backdrop-blur-2xl lg:hidden"
          >
            <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-35" />
            <div className="relative z-10 flex flex-col gap-3">
              {NAV_LINKS.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + idx * 0.06, duration: 0.4 }}
                  onClick={() => handleLinkClick(item.id)}
                  className="flex items-baseline justify-between border-b border-white/10 py-4 text-left"
                >
                  <span className="font-display text-3xl font-bold text-[#F5F4F0]">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-[#D49B54]">{item.index}</span>
                </motion.button>
              ))}
            </div>

            <div className="relative z-10 flex flex-col gap-4">
              <button
                type="button"
                onClick={() => handleLinkClick('cotizador')}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D49B54] py-4 text-sm font-bold tracking-[0.14em] text-[#090A0D] uppercase"
              >
                Cotizar Proyecto AAA
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <div className="flex justify-between font-mono text-[10px] tracking-[0.2em] text-white/40">
                <span>INGENIERÍA ESTRUCTURAL</span>
                <span>EST. 1998 · ISO 9001</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

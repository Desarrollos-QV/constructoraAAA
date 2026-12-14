import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { useState } from 'react'
import type { MouseEvent } from 'react'

interface FooterSectionProps {
  onNavigate: (id: string) => void
}

export function FooterSection({ onNavigate }: FooterSectionProps) {
  const [glow, setGlow] = useState({ x: 50, y: 50 })

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setGlow({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    })
  }

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#06070A] pt-20 text-[#F5F4F0]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top 3-column architectural contact & navigation */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center border border-[#D49B54]/40 bg-[#12141A]">
                <svg viewBox="0 0 64 64" className="h-6 w-6" fill="none">
                  <path d="M12 50L32 12L52 50" stroke="#F5F4F0" strokeWidth="4" strokeLinecap="square" />
                  <path d="M21 50L32 28L43 50" stroke="#D49B54" strokeWidth="3" strokeLinecap="square" />
                  <line x1="19" y1="40" x2="45" y2="40" stroke="#D49B54" strokeWidth="2.5" />
                </svg>
              </div>
              <span className="font-display text-lg font-bold tracking-[0.22em]">
                CONSTRUCTORA <span className="text-[#D49B54]">AAA</span>
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#8B92A1]">
              Ingeniería estructural de precisión, edificación vertical clase AAA e infraestructura
              monumental respaldada por tecnología BIM 5D y certificaciones internacionales.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 font-mono text-[10px] tracking-[0.16em] text-white/50">
              <span className="rounded-md border border-white/10 px-2.5 py-1">ISO 9001:2015</span>
              <span className="rounded-md border border-white/10 px-2.5 py-1">ISO 45001</span>
              <span className="rounded-md border border-white/10 px-2.5 py-1">LEED PARTNER</span>
              <span className="rounded-md border border-white/10 px-2.5 py-1">BIM LEVEL 3</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <span className="font-mono text-[11px] tracking-[0.22em] text-[#D49B54] uppercase">
              Navegación
            </span>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              {[
                { id: 'hero', label: 'Inicio' },
                { id: 'obras', label: 'Obras Icónicas' },
                { id: 'rayos-x', label: 'Escáner BIM Rayos X' },
                { id: 'ingenieria', label: 'Capacidades Técnicas' },
                { id: 'proceso', label: 'Metodología de Obra' },
                { id: 'cotizador', label: 'Configurador de Proyecto' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="group inline-flex items-center gap-1.5 transition-colors hover:text-[#ECC287]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <span className="font-mono text-[11px] tracking-[0.22em] text-[#D49B54] uppercase">
              Sede Corporativa
            </span>
            <ul className="mt-5 space-y-4 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D49B54]" />
                <span>
                  Av. Paseo de la Reforma 505, Piso 38
                  <br />
                  Distrito Financiero · 19.4270° N, 99.1677° W
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#D49B54]" />
                <span className="font-mono">+52 (55) 4800-3600</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#D49B54]" />
                <span>ingenieria@constructora-aaa.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Monumental Interactive Wordmark */}
        <div
          onMouseMove={handleMouseMove}
          className="relative select-none overflow-hidden py-10 text-center"
        >
          <div
            className="font-display text-[clamp(2.4rem,9.2vw,8.6rem)] font-extrabold leading-none tracking-[-0.04em] text-transparent bg-clip-text transition-all duration-150"
            style={{
              backgroundImage: `radial-gradient(360px circle at ${glow.x}% ${glow.y}%, #ECC287 0%, #D49B54 28%, rgba(255,255,255,0.14) 72%)`,
            }}
          >
            CONSTRUCTORA AAA
          </div>
        </div>

        {/* Bottom Copyright & Craft Line */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 font-mono text-[10px] tracking-[0.18em] text-white/40 uppercase sm:flex-row">
          <span>© 2026 CONSTRUCTORA AAA · TODOS LOS DERECHOS RESERVADOS</span>
          <span>PROPUESTA CONCEPTUAL DE ALTO IMPACTO VISUAL</span>
        </div>
      </div>
    </footer>
  )
}

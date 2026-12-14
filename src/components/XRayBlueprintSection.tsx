import { AnimatePresence, motion, useInView } from 'framer-motion'
import { MoveHorizontal, Pause, Play, ScanLine, ShieldCheck } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent as ReactPointerEvent } from 'react'
import { XRAY_HOTSPOTS } from '../data/constructoraData'

export function XRayBlueprintSection() {
  const [sliderPos, setSliderPos] = useState(52)
  const sliderPosRef = useRef(52)
  const [isDragging, setIsDragging] = useState(false)
  const [autoScan, setAutoScan] = useState(true)
  const [activeHotspotId, setActiveHotspotId] = useState<string>(XRAY_HOTSPOTS[0].id)
  const [blueprintReady, setBlueprintReady] = useState(false)

  const setSlider = useCallback((next: number | ((prev: number) => number)) => {
    setSliderPos((prev) => {
      const val = typeof next === 'function' ? next(prev) : next
      sliderPosRef.current = val
      return val
    })
  }, [])

  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const blueprintCanvasRef = useRef<HTMLCanvasElement>(null)
  const inView = useInView(sectionRef, { margin: '-120px' })

  const activeHotspot =
    XRAY_HOTSPOTS.find((h) => h.id === activeHotspotId) ?? XRAY_HOTSPOTS[0]

  // Generate 100% pixel-aligned Sobel architectural CAD wireframe blueprint from project-aurea.jpg
  useEffect(() => {
    const canvas = blueprintCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return

    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.src = '/images/project-aurea.jpg'

    img.onload = () => {
      const targetW = img.naturalWidth || 1152
      const targetH = img.naturalHeight || 864
      canvas.width = targetW
      canvas.height = targetH

      ctx.drawImage(img, 0, 0, targetW, targetH)
      const srcData = ctx.getImageData(0, 0, targetW, targetH)
      const data = srcData.data

      // Convert to grayscale luminance buffer
      const gray = new Float32Array(targetW * targetH)
      for (let i = 0, p = 0; i < data.length; i += 4, p++) {
        gray[p] = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114
      }

      const out = ctx.createImageData(targetW, targetH)
      const dst = out.data

      // Sobel edge operator + Prussian architectural CAD blueprint grading
      for (let y = 1; y < targetH - 1; y++) {
        for (let x = 1; x < targetW - 1; x++) {
          const idx = y * targetW + x
          const gx =
            -gray[idx - targetW - 1] +
            gray[idx - targetW + 1] -
            2 * gray[idx - 1] +
            2 * gray[idx + 1] -
            gray[idx + targetW - 1] +
            gray[idx + targetW + 1]

          const gy =
            -gray[idx - targetW - 1] -
            2 * gray[idx - targetW] -
            gray[idx - targetW + 1] +
            gray[idx + targetW - 1] +
            2 * gray[idx + targetW] +
            gray[idx + targetW + 1]

          const mag = Math.min(255, Math.sqrt(gx * gx + gy * gy) * 1.45)
          const lum = gray[idx] / 255
          const edge = Math.pow(mag / 255, 0.78)

          // Deep CAD Prussian obsidian base with glowing gold & cyan structural edges
          const isVerticalOrHorizontal = Math.abs(gx) > Math.abs(gy) * 1.4 || Math.abs(gy) > Math.abs(gx) * 1.4
          const r = Math.min(255, 7 + lum * 12 + edge * (isVerticalOrHorizontal ? 228 : 140))
          const g = Math.min(255, 16 + lum * 24 + edge * (isVerticalOrHorizontal ? 172 : 205))
          const b = Math.min(255, 31 + lum * 42 + edge * (isVerticalOrHorizontal ? 105 : 248))

          const o = idx * 4
          dst[o] = r
          dst[o + 1] = g
          dst[o + 2] = b
          dst[o + 3] = 255
        }
      }

      ctx.putImageData(out, 0, 0)

      // Overlay crisp architectural CAD drafting grid & structural elevation markers onto canvas
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)'
      ctx.lineWidth = 1
      const step = 48
      for (let x = 0; x < targetW; x += step) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, targetH)
        ctx.stroke()
      }
      for (let y = 0; y < targetH; y += step) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(targetW, y)
        ctx.stroke()
      }

      // Highlight major structural elevation datum lines
      const datums = [
        { y: 0.12, label: 'NVL +186.0M // CORONA TMD' },
        { y: 0.34, label: 'NVL +132.4M // TERRAZA VOLADIZO B' },
        { y: 0.58, label: 'NVL +78.2M // DIAGRID A-992' },
        { y: 0.84, label: 'NVL ±0.00M // PODIO ACCESO' },
      ]
      ctx.font = '600 13px "JetBrains Mono", monospace'
      datums.forEach((d) => {
        const py = Math.round(targetH * d.y)
        ctx.strokeStyle = 'rgba(212, 155, 84, 0.38)'
        ctx.setLineDash([6, 6])
        ctx.beginPath()
        ctx.moveTo(24, py)
        ctx.lineTo(targetW - 24, py)
        ctx.stroke()
        ctx.setLineDash([])

        ctx.fillStyle = 'rgba(236, 194, 135, 0.85)'
        ctx.fillText(d.label, 30, py - 7)
      })

      setBlueprintReady(true)
    }
  }, [])

  // Smooth auto-scan loop while visible until user interacts manually
  useEffect(() => {
    if (!autoScan || isDragging || !inView) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    let rafId = 0
    const start = performance.now()
    const clamped = Math.max(-1, Math.min(1, (sliderPosRef.current - 50) / 36))
    const initialPhase = Math.asin(clamped)

    const animate = (now: number) => {
      const elapsed = (now - start) / 1000
      const pos = 50 + Math.sin(elapsed * 0.65 + initialPhase) * 36
      setSlider(pos)
      rafId = requestAnimationFrame(animate)
    }
    rafId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafId)
  }, [autoScan, isDragging, inView, setSlider])

  const updateFromClientX = useCallback(
    (clientX: number) => {
      const stage = stageRef.current
      if (!stage) return
      const rect = stage.getBoundingClientRect()
      const pct = ((clientX - rect.left) / rect.width) * 100
      setSlider(Math.max(4, Math.min(96, pct)))
    },
    [setSlider],
  )

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    // Allow clicking hotspot buttons without hijacking drag
    if ((e.target as HTMLElement).closest('button[data-hotspot]')) return
    setAutoScan(false)
    setIsDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
    updateFromClientX(e.clientX)
  }

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging) return
    updateFromClientX(e.clientX)
  }

  const handlePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging) return
    setIsDragging(false)
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setAutoScan(false)
      setSlider((p) => Math.max(4, p - 4))
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      setAutoScan(false)
      setSlider((p) => Math.min(96, p + 4))
    }
  }

  return (
    <section
      id="rayos-x"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/10 bg-[#090A0D] py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-30" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.24em] text-[#D49B54] uppercase">
              <ScanLine className="h-4 w-4" />
              <span>02 // ESCÁNER ESTRUCTURAL BIM 5D</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.05] text-[#F5F4F0] sm:text-5xl">
              Del plano estructural{' '}
              <span className="font-serif font-normal italic text-[#D49B54]">
                a la obra monumental
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#8B92A1] sm:text-base">
              Arrastra el haz láser para contrastar en tiempo real nuestra ingeniería estructural
              BIM con la ejecución arquitectónica terminada. Explora cada nodo técnico para ver sus
              especificaciones reales.
            </p>
          </div>

          {/* Interactive Mode Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { label: 'Plano BIM', value: 92 },
              { label: '50 / 50', value: 50 },
              { label: 'Obra Real', value: 8 },
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setAutoScan(false)
                  setSlider(preset.value)
                }}
                className={`rounded-full border px-4 py-2 font-mono text-[11px] tracking-[0.14em] uppercase transition-all ${
                  Math.abs(sliderPos - preset.value) < 6 && !autoScan
                    ? 'border-[#D49B54] bg-[#D49B54]/15 text-[#ECC287]'
                    : 'border-white/12 bg-white/[0.03] text-white/65 hover:border-white/30 hover:text-white'
                }`}
              >
                {preset.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setAutoScan((v) => !v)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] tracking-[0.14em] uppercase transition-all ${
                autoScan
                  ? 'border-[#D49B54] bg-[#D49B54] font-semibold text-[#090A0D]'
                  : 'border-white/12 bg-white/[0.03] text-white/75 hover:border-[#D49B54]/60'
              }`}
            >
              {autoScan ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{autoScan ? 'Pausar Escaneo' : 'Auto-Escaneo'}</span>
            </button>
          </div>
        </div>

        {/* Interactive Split X-Ray Stage + Live Node Inspector */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Main Laser Comparison Viewport */}
          <div className="lg:col-span-8">
            <div
              ref={stageRef}
              role="slider"
              tabIndex={0}
              aria-label="Comparador interactivo entre plano estructural BIM y obra terminada"
              aria-valuemin={4}
              aria-valuemax={96}
              aria-valuenow={Math.round(sliderPos)}
              onKeyDown={handleKeyDown}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              data-cursor="ARRASTRAR"
              className="group relative aspect-[4/3] w-full select-none overflow-hidden rounded-2xl border border-white/15 bg-[#07101C] shadow-[0_24px_80px_rgba(0,0,0,0.65)] outline-none focus-visible:ring-2 focus-visible:ring-[#D49B54] touch-none"
            >
              {/* Layer 1 (Right / Full Base): Finished Photorealistic Tower */}
              <img
                src="/images/project-aurea.jpg"
                alt="Torre Áurea 360 terminada por Constructora AAA"
                draggable={false}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />

              {/* Layer 2 (Left Clipped): Pixel-Aligned Real-Time Sobel CAD Blueprint */}
              <div
                className="pointer-events-none absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <canvas
                  ref={blueprintCanvasRef}
                  className={`h-full w-full object-cover transition-opacity duration-500 ${
                    blueprintReady ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                {/* Subtle CAD corner reticles */}
                <div className="absolute inset-4 border border-[#38BDF8]/20" />
              </div>

              {/* Laser Beam Divider & Handle */}
              <div
                className="pointer-events-none absolute bottom-0 top-0 z-20 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#ECC287] via-[#D49B54] to-[#ECC287] shadow-[0_0_24px_#D49B54,0_0_48px_rgba(212,155,84,0.75)]"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#ECC287] bg-[#090A0D]/90 text-[#ECC287] shadow-[0_0_30px_rgba(212,155,84,0.65)] backdrop-blur-md">
                  <MoveHorizontal className="h-5 w-5" />
                </div>
              </div>

              {/* Top Corner Mode Badges */}
              <div className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full border border-[#38BDF8]/35 bg-[#07101C]/85 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.2em] text-[#7DD3FC] uppercase backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                <span>MODELO BIM · CAD ESTRUCTURAL</span>
              </div>

              <div className="pointer-events-none absolute right-4 top-4 z-10 flex items-center gap-2 rounded-full border border-[#D49B54]/40 bg-[#090A0D]/80 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.2em] text-[#ECC287] uppercase backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D49B54]" />
                <span>EJECUCIÓN TERMINADA · 2025</span>
              </div>

              {/* Interactive Pulsing Structural Hotspots */}
              {XRAY_HOTSPOTS.map((spot) => {
                const isActive = spot.id === activeHotspot.id
                return (
                  <button
                    key={spot.id}
                    type="button"
                    data-hotspot="true"
                    onClick={() => setActiveHotspotId(spot.id)}
                    onMouseEnter={() => setActiveHotspotId(spot.id)}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    aria-label={spot.title}
                    className="absolute z-30 -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                  >
                    <span
                      className={`absolute -inset-2.5 rounded-full transition-opacity ${
                        isActive
                          ? 'animate-ping bg-[#D49B54]/55 opacity-100'
                          : 'bg-[#D49B54]/20 opacity-60'
                      }`}
                    />
                    <span
                      className={`relative flex h-8 w-8 items-center justify-center rounded-full border font-mono text-[11px] font-bold transition-all duration-300 ${
                        isActive
                          ? 'scale-110 border-[#ECC287] bg-[#D49B54] text-[#090A0D] shadow-[0_0_24px_rgba(212,155,84,0.85)]'
                          : 'border-white/50 bg-[#090A0D]/85 text-white hover:border-[#D49B54] hover:text-[#ECC287]'
                      }`}
                    >
                      {spot.index}
                    </span>
                  </button>
                )
              })}

              {/* Bottom Coordinate Readout Bar */}
              <div className="pointer-events-none absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between rounded-xl border border-white/10 bg-[#090A0D]/75 px-4 py-2 font-mono text-[10px] tracking-[0.18em] text-white/65 backdrop-blur-md">
                <span>ESCANEANDO: {Math.round(sliderPos)}% CAD / {Math.round(100 - sliderPos)}% OBRA</span>
                <span className="hidden text-[#D49B54] sm:inline">PRECISIÓN AS-BUILT ±2.0 MM</span>
              </div>
            </div>
          </div>

          {/* Right Structural Node Inspector Panel */}
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-[#10131A] p-6 sm:p-8 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-[11px] tracking-[0.2em] text-[#D49B54] uppercase">
                  INSPECTOR DE NODOS
                </span>
                <span className="font-mono text-[11px] text-white/40">
                  {activeHotspot.index} / 0{XRAY_HOTSPOTS.length}
                </span>
              </div>

              {/* Hotspot Selector Pills */}
              <div className="mt-5 grid grid-cols-2 gap-2">
                {XRAY_HOTSPOTS.map((spot) => {
                  const selected = spot.id === activeHotspot.id
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveHotspotId(spot.id)}
                      className={`rounded-xl border px-3 py-2.5 text-left transition-all duration-300 ${
                        selected
                          ? 'border-[#D49B54] bg-[#D49B54]/12 text-white'
                          : 'border-white/8 bg-white/[0.02] text-white/55 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      <span className="block font-mono text-[10px] text-[#D49B54]">
                        NODO {spot.index}
                      </span>
                      <span className="mt-0.5 block truncate text-xs font-semibold">
                        {spot.tag.split('·')[0].trim()}
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* Active Hotspot Detail Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeHotspot.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-6 rounded-xl border border-white/10 bg-[#090A0D]/80 p-5"
                >
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#7DD3FC] uppercase">
                    {activeHotspot.tag}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold leading-snug text-[#F5F4F0]">
                    {activeHotspot.title}
                  </h3>
                  <div className="mt-3 inline-flex rounded-md border border-[#D49B54]/30 bg-[#D49B54]/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#ECC287]">
                    {activeHotspot.metric}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#9DA4B2]">
                    {activeHotspot.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Certification Note */}
            <div className="flex items-start gap-3.5 rounded-xl border border-white/8 bg-white/[0.02] p-4">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#D49B54]" />
              <div>
                <p className="text-xs font-semibold text-white">
                  Verificación LiDAR 3D en cada nivel colado
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#8B92A1]">
                  Contrastamos semanalmente la nube de puntos real contra el modelo BIM 5D para
                  asegurar cero desviaciones estructurales.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

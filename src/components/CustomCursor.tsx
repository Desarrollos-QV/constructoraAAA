import { useEffect, useRef, useState } from 'react'

export function CustomCursor() {
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return finePointer && !reducedMotion
  })
  const [visible, setVisible] = useState(false)
  const [label, setLabel] = useState<string>('')
  const [pressed, setPressed] = useState(false)

  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!enabled) return

    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let ringX = mouseX
    let ringY = mouseY
    let rafId = 0

    const handleMove = (e: PointerEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      setVisible(true)

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`
      }

      const target = e.target as HTMLElement | null
      const cursorEl = target?.closest<HTMLElement>('[data-cursor]')
      if (cursorEl) {
        setLabel(cursorEl.dataset.cursor || '')
      } else {
        const interactive = target?.closest('a, button, input, select, textarea')
        setLabel(interactive ? '•' : '')
      }
    }

    const handleDown = () => setPressed(true)
    const handleUp = () => setPressed(false)
    const handleLeave = () => setVisible(false)

    const render = () => {
      ringX += (mouseX - ringX) * 0.16
      ringY += (mouseY - ringY) * 0.16
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      }
      rafId = requestAnimationFrame(render)
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    window.addEventListener('pointerdown', handleDown)
    window.addEventListener('pointerup', handleUp)
    document.addEventListener('pointerleave', handleLeave)
    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerdown', handleDown)
      window.removeEventListener('pointerup', handleUp)
      document.removeEventListener('pointerleave', handleLeave)
    }
  }, [enabled])

  if (!enabled) return null

  const hasTextLabel = label.length > 1
  const isInteractiveDot = label === '•'

  return (
    <>
      <div
        ref={dotRef}
        className={`pointer-events-none fixed left-0 top-0 z-[9999] -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#D49B54] transition-opacity duration-200 ${
          visible && !hasTextLabel ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div
        ref={ringRef}
        className={`pointer-events-none fixed left-0 top-0 z-[9998] flex items-center justify-center transition-opacity duration-200 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-all duration-300 ease-out ${
            hasTextLabel
              ? 'h-11 min-w-[104px] border-[#D49B54]/80 bg-[#090A0D]/88 px-4 backdrop-blur-md shadow-[0_0_24px_rgba(212,155,84,0.28)]'
              : isInteractiveDot
                ? 'h-11 w-11 border-[#D49B54]/75 bg-[#D49B54]/10'
                : 'h-8 w-8 border-white/25 bg-transparent'
          } ${pressed ? 'scale-90' : 'scale-100'}`}
        >
          {hasTextLabel && (
            <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-[#ECC287] uppercase whitespace-nowrap">
              {label}
            </span>
          )}
        </div>
      </div>
    </>
  )
}

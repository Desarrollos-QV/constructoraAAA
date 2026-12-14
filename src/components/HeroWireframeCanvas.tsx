import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export function HeroWireframeCanvas() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let renderer: THREE.WebGLRenderer | null = null
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return
    }

    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || window.innerHeight
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height)
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 120)
    camera.position.set(0, 1.8, 16)

    // Master architectural wireframe group positioned slightly toward the right side over the skyscraper
    const archGroup = new THREE.Group()
    archGroup.position.set(3.2, -1.6, 0)
    scene.add(archGroup)

    // 1. Sculptural tapering parametric diagrid tower wireframe
    const linePoints: number[] = []
    const levels = 14
    const totalHeight = 11.5

    for (let i = 0; i <= levels; i++) {
      const t = i / levels
      const y = t * totalHeight - totalHeight * 0.38
      const r = 2.6 * (1 - t * 0.56)
      const sides = 6

      for (let s = 0; s < sides; s++) {
        const a1 = (s / sides) * Math.PI * 2 + Math.PI / 6
        const a2 = ((s + 1) / sides) * Math.PI * 2 + Math.PI / 6
        // Horizontal slab edge
        linePoints.push(
          Math.cos(a1) * r,
          y,
          Math.sin(a1) * r,
          Math.cos(a2) * r,
          y,
          Math.sin(a2) * r,
        )

        if (i < levels) {
          const tNext = (i + 1) / levels
          const yNext = tNext * totalHeight - totalHeight * 0.38
          const rNext = 2.6 * (1 - tNext * 0.56)

          // Vertical rib
          linePoints.push(
            Math.cos(a1) * r,
            y,
            Math.sin(a1) * r,
            Math.cos(a1) * rNext,
            yNext,
            Math.sin(a1) * rNext,
          )
          // Diagrid cross brace every 2 levels
          if (i % 2 === 0) {
            linePoints.push(
              Math.cos(a1) * r,
              y,
              Math.sin(a1) * r,
              Math.cos(a2) * rNext,
              yNext,
              Math.sin(a2) * rNext,
            )
          }
        }
      }
    }

    const towerGeo = new THREE.BufferGeometry()
    towerGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePoints, 3))
    const towerMat = new THREE.LineBasicMaterial({
      color: 0xd49b54,
      transparent: true,
      opacity: 0.24,
    })
    const towerLines = new THREE.LineSegments(towerGeo, towerMat)
    archGroup.add(towerLines)

    // 2. Ground architectural survey plane grid
    const gridHelper = new THREE.GridHelper(28, 28, 0xd49b54, 0x38bdf8)
    gridHelper.position.set(0, -totalHeight * 0.38, 0)
    const gridMat = gridHelper.material as THREE.Material | THREE.Material[]
    if (Array.isArray(gridMat)) {
      gridMat.forEach((m) => {
        m.transparent = true
        m.opacity = 0.09
      })
    } else {
      gridMat.transparent = true
      gridMat.opacity = 0.09
    }
    archGroup.add(gridHelper)

    // 3. Laser elevation scanning ring
    const ringGeo = new THREE.RingGeometry(2.75, 2.84, 64)
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xecc287,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.55,
    })
    const scanRing = new THREE.Mesh(ringGeo, ringMat)
    scanRing.rotation.x = Math.PI / 2
    archGroup.add(scanRing)

    // 4. Floating survey telemetry dust / elevation nodes
    const particleCount = 140
    const particlePos = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      particlePos[i * 3] = (Math.random() - 0.35) * 24
      particlePos[i * 3 + 1] = (Math.random() - 0.5) * 14
      particlePos[i * 3 + 2] = (Math.random() - 0.5) * 12
    }
    const particleGeo = new THREE.BufferGeometry()
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3))
    const particleMat = new THREE.PointsMaterial({
      color: 0xecc287,
      size: 0.075,
      transparent: true,
      opacity: 0.45,
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // Mouse parallax tracking
    const targetMouse = { x: 0, y: 0 }
    const smoothMouse = { x: 0, y: 0 }

    const handlePointerMove = (e: PointerEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1
      targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1
    }

    const handleResize = () => {
      if (!container || !renderer) return
      const w = container.clientWidth || window.innerWidth
      const h = container.clientHeight || window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('resize', handleResize)

    let rafId = 0
    const clock = new THREE.Clock()

    const animate = () => {
      const elapsed = clock.getElapsedTime()

      smoothMouse.x += (targetMouse.x - smoothMouse.x) * 0.04
      smoothMouse.y += (targetMouse.y - smoothMouse.y) * 0.04

      if (!reducedMotion) {
        archGroup.rotation.y = elapsed * 0.08 + smoothMouse.x * 0.25
        archGroup.rotation.x = smoothMouse.y * 0.08
        particles.rotation.y = -elapsed * 0.018

        // Smooth laser elevation sweep up the tower
        const cycle = (elapsed * 0.22) % 1
        const ringY = cycle * totalHeight - totalHeight * 0.38
        const ringScale = 1 - cycle * 0.52
        scanRing.position.y = ringY
        scanRing.scale.set(ringScale, ringScale, 1)
        ringMat.opacity = Math.sin(cycle * Math.PI) * 0.55
      }

      camera.position.x = smoothMouse.x * 0.9
      camera.position.y = 1.8 + smoothMouse.y * 0.55
      camera.lookAt(1.6, 0.2, 0)

      renderer?.render(scene, camera)
      rafId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('resize', handleResize)
      towerGeo.dispose()
      towerMat.dispose()
      ringGeo.dispose()
      ringMat.dispose()
      particleGeo.dispose()
      particleMat.dispose()
      renderer?.dispose()
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] mix-blend-screen opacity-85"
    />
  )
}

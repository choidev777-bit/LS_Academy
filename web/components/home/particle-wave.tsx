"use client"

import * as React from "react"

interface ParticleWaveProps {
  className?: string
}

const STRAND_COUNT = 7
const BASE_FREQ = 1.35
const BASE_SPEED = 2.05

export function ParticleWave({ className }: ParticleWaveProps) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)

  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    let rafId = 0
    let visible = true
    let width = 0
    let height = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (t: number) => {
      if (!width || !height) return
      ctx.clearRect(0, 0, width, height)

      const cy = height * 0.54
      const steps = 140
      const phaseShift = t * BASE_SPEED

      ctx.save()
      ctx.lineCap = "round"
      ctx.lineJoin = "round"

      for (let s = STRAND_COUNT - 1; s >= 0; s--) {
        const ratio = s / (STRAND_COUNT - 1) // 0 (lead) -> 1 (back)
        const amp = (0.35 - ratio * 0.14) * height
        const offsetPhase = s * 0.22
        const yOffset = (ratio - 0.5) * height * 0.08
        const alpha = 0.88 - ratio * 0.66
        const lineWidth = 1.85 - ratio * 1.0

        // Crisp electric blue -> luminous ice blue on the lead strand
        const r = Math.round(135 - ratio * 85)
        const g = Math.round(192 - ratio * 98)
        const b = 255

        const grad = ctx.createLinearGradient(0, 0, width, 0)
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`)
        grad.addColorStop(0.18, `rgba(${r}, ${g}, ${b}, ${(alpha * 0.85).toFixed(3)})`)
        grad.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`)
        grad.addColorStop(0.82, `rgba(${r}, ${g}, ${b}, ${(alpha * 0.85).toFixed(3)})`)
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`)

        ctx.beginPath()
        for (let i = 0; i <= steps; i++) {
          const u = i / steps
          const x = u * width
          const env = Math.pow(Math.sin(u * Math.PI), 1.35)
          const y =
            cy +
            yOffset * env +
            Math.sin(u * Math.PI * 2 * BASE_FREQ - phaseShift - offsetPhase) *
              amp *
              env

          if (i === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }

        if (s === 0) {
          ctx.shadowColor = "rgba(96, 165, 255, 0.55)"
          ctx.shadowBlur = 10
        } else {
          ctx.shadowBlur = 0
        }

        ctx.strokeStyle = grad
        ctx.lineWidth = lineWidth
        ctx.stroke()
      }

      ctx.restore()
    }

    resize()

    const ro = new ResizeObserver(() => {
      resize()
      if (reducedMotion) draw(1.2)
    })
    ro.observe(canvas)

    const start = performance.now()
    const loop = (now: number) => {
      rafId = 0
      if (!visible || document.hidden) return
      draw((now - start) / 1000)
      rafId = window.requestAnimationFrame(loop)
    }

    const startLoop = () => {
      if (reducedMotion || rafId || !visible || document.hidden) return
      rafId = window.requestAnimationFrame(loop)
    }

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
    }

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false
        if (visible) startLoop()
        else stopLoop()
      },
      { threshold: 0.05 }
    )
    io.observe(canvas)

    const onVisibility = () => {
      if (document.hidden) stopLoop()
      else startLoop()
    }
    document.addEventListener("visibilitychange", onVisibility)

    if (reducedMotion) {
      draw(1.2)
    }

    return () => {
      stopLoop()
      ro.disconnect()
      io.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
    />
  )
}

"use client"

import * as React from "react"

import { COHORT_SUMMARY } from "@/lib/site-data"
import { ActionButton } from "@/components/site/action-button"

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)"

function subscribeReducedMotion(onStoreChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY)
  mq.addEventListener("change", onStoreChange)
  return () => mq.removeEventListener("change", onStoreChange)
}

function useReducedMotion() {
  return React.useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false
  )
}

export function HomeCtaSection() {
  const reduced = useReducedMotion()
  const sectionRef = React.useRef<HTMLElement>(null)
  const targetRef = React.useRef({ px: 0, py: 0, scroll: 0 })
  const currentRef = React.useRef({ px: 0, py: 0, scroll: 0 })

  React.useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    if (reduced) {
      el.style.setProperty("--px", "0")
      el.style.setProperty("--py", "0")
      el.style.setProperty("--scroll", "0")
      return
    }

    let rafId = 0
    let active = true

    const updateScroll = () => {
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 1
      const center = rect.top + rect.height * 0.5
      const normalized = (center - vh * 0.5) / (vh * 0.7)
      targetRef.current.scroll = Math.max(-1, Math.min(1, normalized))
    }

    const tick = () => {
      if (!active) return
      const cur = currentRef.current
      const tgt = targetRef.current
      cur.px += (tgt.px - cur.px) * 0.08
      cur.py += (tgt.py - cur.py) * 0.08
      cur.scroll += (tgt.scroll - cur.scroll) * 0.1

      el.style.setProperty("--px", cur.px.toFixed(4))
      el.style.setProperty("--py", cur.py.toFixed(4))
      el.style.setProperty("--scroll", cur.scroll.toFixed(4))

      rafId = window.requestAnimationFrame(tick)
    }

    updateScroll()
    window.addEventListener("scroll", updateScroll, { passive: true })
    window.addEventListener("resize", updateScroll, { passive: true })
    rafId = window.requestAnimationFrame(tick)

    return () => {
      active = false
      window.cancelAnimationFrame(rafId)
      window.removeEventListener("scroll", updateScroll)
      window.removeEventListener("resize", updateScroll)
    }
  }, [reduced])

  const handlePointerMove = React.useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (reduced || e.pointerType === "touch") return
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
      targetRef.current.px = Math.max(-1, Math.min(1, nx))
      targetRef.current.py = Math.max(-1, Math.min(1, ny))
    },
    [reduced]
  )

  const handlePointerLeave = React.useCallback(() => {
    targetRef.current.px = 0
    targetRef.current.py = 0
  }, [])

  return (
    <section
      ref={sectionRef}
      id="get-started"
      aria-labelledby="home-cta-title"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative isolate flex min-h-[580px] w-full flex-col overflow-hidden bg-[#0F3AA8] text-white sm:min-h-[660px] lg:min-h-[calc(100svh-var(--nav-h-compact))]"
      style={
        {
          "--px": 0,
          "--py": 0,
          "--scroll": 0,
        } as React.CSSProperties
      }
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-white/15"
      />

      {/* 3-Layer Radiant Crystal Ribbon & Neural Constellation Parallax Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      >
        {/* Layer 0: Luminous Royal-Cobalt Sky Gradient */}
        <img
          src="/assets/home/cta-arch-bg.webp"
          alt=""
          draggable={false}
          className="absolute inset-0 size-full object-cover will-change-transform"
          style={{
            transform:
              "translate3d(calc(var(--px) * -8px), calc(var(--py) * -5px + var(--scroll) * -14px), 0) scale(1.08)",
          }}
        />

        {/* Layer 1: Sweeping Translucent Crystal Optical Wave & Neural Constellation */}
        <img
          src="/assets/home/cta-arch-mid.webp"
          alt=""
          draggable={false}
          className="absolute inset-0 size-full object-cover object-bottom will-change-transform"
          style={{
            transform:
              "translate3d(calc(var(--px) * 10px), calc(var(--py) * 6px + var(--scroll) * 10px), 0) scale(1.07)",
          }}
        />

        {/* Layer 2: Closest Foreground Frosted-Glass Ribbon Arcs */}
        <img
          src="/assets/home/cta-arch-fg.webp"
          alt=""
          draggable={false}
          className="absolute inset-0 size-full object-cover object-bottom will-change-transform"
          style={{
            transform:
              "translate3d(calc(var(--px) * 20px), calc(var(--py) * 10px + var(--scroll) * 24px), 0) scale(1.09)",
          }}
        />

        {/* Subtle top clarity wash for crisp white headline readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B2D8A]/45 via-transparent to-[#071D5C]/25" />
      </div>

      {/* Centered content framed inside rails */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1710px] flex-1 flex-col px-[var(--rail)]">
        <div className="flex flex-1 flex-col items-center justify-start gap-7 px-[var(--pad)] pt-16 pb-28 text-center sm:pt-24">
          <div className="flex flex-col items-center gap-4">
            <span className="inline-flex items-center rounded-[4px] border border-white/25 bg-white/15 px-3 py-1 font-mono text-xs font-medium tracking-[0.02em] text-white backdrop-blur-md">
              LS ACE 아카데미 · 1기 모집
            </span>
            <h2
              id="home-cta-title"
              className="type-h1 max-w-[680px] text-white drop-shadow-[0_6px_24px_rgba(6,24,78,0.35)]"
            >
              제조업 AI 전환을 이끌 실무 여정,
              <br className="hidden sm:inline" /> 1기 과정으로 시작하세요
            </h2>
            <p className="type-lead max-w-[560px] text-[#E6F0FF]">
              {COHORT_SUMMARY.campuses} · {COHORT_SUMMARY.period}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <ActionButton label="커리큘럼 보기" href="/curriculum" />
            <ActionButton
              label="과정안내 보기"
              href="/program"
              variant="secondary"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

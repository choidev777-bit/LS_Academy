"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"

import { CAMPUS_SCENES } from "@/lib/site-data"
import { cn } from "@/lib/utils"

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

const SLANT = 5 // +/- 5% horizontal slant from top to bottom (10% total diagonal angle)

export function CampusParallaxSection() {
  const reduced = useReducedMotion()
  const stageRef = React.useRef<HTMLDivElement>(null)
  const seamRef = React.useRef<SVGLineElement>(null)

  const [hoveredSide, setHoveredSide] = React.useState<"left" | "right" | null>(
    null
  )

  const targetRef = React.useRef({
    px: 0,
    py: 0,
    scroll: 0,
    split: 50,
  })
  const currentRef = React.useRef({
    px: 0,
    py: 0,
    scroll: 0,
    split: 50,
  })

  React.useEffect(() => {
    targetRef.current.split =
      hoveredSide === "left" ? 62 : hoveredSide === "right" ? 38 : 50
  }, [hoveredSide])

  React.useEffect(() => {
    const el = stageRef.current
    if (!el) return

    const applySplit = (splitCenter: number) => {
      const topX = splitCenter + SLANT
      const bottomX = splitCenter - SLANT
      el.style.setProperty("--split-top", `${topX.toFixed(3)}%`)
      el.style.setProperty("--split-bottom", `${bottomX.toFixed(3)}%`)
      if (seamRef.current) {
        seamRef.current.setAttribute("x1", topX.toFixed(3))
        seamRef.current.setAttribute("x2", bottomX.toFixed(3))
      }
    }

    if (reduced) {
      el.style.setProperty("--px", "0")
      el.style.setProperty("--py", "0")
      el.style.setProperty("--scroll", "0")
      applySplit(50)
      return
    }

    let rafId = 0
    let active = true

    const updateScroll = () => {
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 1
      const center = rect.top + rect.height * 0.5
      const normalized = (center - vh * 0.5) / (vh * 0.65)
      targetRef.current.scroll = Math.max(-1, Math.min(1, normalized))
    }

    const tick = () => {
      if (!active) return
      const cur = currentRef.current
      const tgt = targetRef.current
      cur.px += (tgt.px - cur.px) * 0.09
      cur.py += (tgt.py - cur.py) * 0.09
      cur.scroll += (tgt.scroll - cur.scroll) * 0.11
      cur.split += (tgt.split - cur.split) * 0.1

      el.style.setProperty("--px", cur.px.toFixed(4))
      el.style.setProperty("--py", cur.py.toFixed(4))
      el.style.setProperty("--scroll", cur.scroll.toFixed(4))
      applySplit(cur.split)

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
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "touch") return
      const el = stageRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const rx = (e.clientX - rect.left) / rect.width
      const ry = (e.clientY - rect.top) / rect.height

      if (!reduced) {
        targetRef.current.px = Math.max(-1, Math.min(1, rx * 2 - 1))
        targetRef.current.py = Math.max(-1, Math.min(1, ry * 2 - 1))
      }

      // Determine which side of the current diagonal line the cursor is on
      const curSplit = currentRef.current.split
      const diagX = (curSplit + SLANT - ry * SLANT * 2) / 100
      setHoveredSide(rx < diagX ? "left" : "right")
    },
    [reduced]
  )

  const handlePointerLeave = React.useCallback(() => {
    targetRef.current.px = 0
    targetRef.current.py = 0
    setHoveredSide(null)
  }, [])

  const seongsu = CAMPUS_SCENES[0]
  const miraewon = CAMPUS_SCENES[1]

  return (
    <section
      id="campus-journey"
      aria-labelledby="campus-journey-heading"
      className="relative w-full overflow-hidden border-t border-border bg-[#050A17] text-white"
    >
      {/* Desktop Full-Bleed Diagonal Split Parallax Stage */}
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative hidden w-full overflow-hidden select-none lg:block lg:h-[calc(100svh-var(--nav-h-compact))] lg:min-h-[620px]"
        style={
          {
            "--px": 0,
            "--py": 0,
            "--scroll": 0,
            "--split-top": "55%",
            "--split-bottom": "45%",
          } as React.CSSProperties
        }
      >
        {/* LEFT DIAGONAL PANEL — REAL SEONGSU CAMPUS (3-LAYER PARALLAX) */}
        <div
          role="img"
          aria-label={seongsu.alt}
          className={cn(
            "absolute inset-0 transition-[filter] duration-500",
            hoveredSide === "right" ? "brightness-[0.76]" : "brightness-100"
          )}
          style={{
            clipPath:
              "polygon(0% 0%, var(--split-top) 0%, var(--split-bottom) 100%, 0% 100%)",
          }}
        >
          {/* Layer 0: Bright white Seongsu classroom & back rows */}
          <img
            src={seongsu.layers.bg}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none absolute inset-0 size-full object-cover object-[38%_center] will-change-transform"
            style={{
              transform:
                "translate3d(calc(var(--px) * -9px), calc(var(--py) * -5px + var(--scroll) * -14px), 0) scale(1.09)",
            }}
          />
          {/* Layer 1: Single intact foreground workstation & trainee (zero cutout seams) */}
          <img
            src={seongsu.layers.fg}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none absolute inset-0 z-10 size-full object-cover object-[38%_center] will-change-transform"
            style={{
              transform:
                "translate3d(calc(var(--px) * 11px), calc(var(--py) * 5px + var(--scroll) * 8px), 0) scale(1.07)",
            }}
          />
          {/* Scrim for crisp white typography readability */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-t from-[#040B1C]/90 via-[#040B1C]/25 to-[#040B1C]/55"
          />
        </div>

        {/* RIGHT DIAGONAL PANEL — REAL ANSEONG LS MIRAEWON (3-LAYER PARALLAX) */}
        <div
          role="img"
          aria-label={miraewon.alt}
          className={cn(
            "absolute inset-0 transition-[filter] duration-500",
            hoveredSide === "left" ? "brightness-[0.76]" : "brightness-100"
          )}
          style={{
            clipPath:
              "polygon(var(--split-top) 0%, 100% 0%, 100% 100%, var(--split-bottom) 100%)",
          }}
        >
          {/* Layer 0: Clear Azure Morning Sky */}
          <img
            src={miraewon.layers.bg}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none absolute inset-0 size-full object-cover object-[42%_center] will-change-transform"
            style={{
              transform:
                "translate3d(calc(var(--px) * -9px), calc(var(--py) * -5px + var(--scroll) * -16px), 0) scale(1.09)",
            }}
          />
          {/* Layer 1: Real Green Mountain Ridge + Real LS Miraewon Buildings */}
          <img
            src={miraewon.layers.mid}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none absolute inset-0 z-10 size-full object-cover object-[42%_center] will-change-transform"
            style={{
              transform:
                "translate3d(calc(var(--px) * 7px), calc(var(--py) * 4px + var(--scroll) * 0px), 0) scale(1.07)",
            }}
          />
          {/* Layer 2: Closest Foreground Pines & Blooming Azaleas */}
          <img
            src={miraewon.layers.fg}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none absolute inset-0 z-20 size-full object-cover object-[42%_center] will-change-transform"
            style={{
              transform:
                "translate3d(calc(var(--px) * 12px), calc(var(--py) * 6px + var(--scroll) * 5px), 0) scale(1.095)",
            }}
          />
          {/* Scrim for crisp white typography readability */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-t from-[#040B1C]/90 via-[#040B1C]/20 to-[#040B1C]/50"
          />
        </div>

        {/* Razor-Sharp Diagonal Luminous Seam Line synced 1:1 with clip-path */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-30 size-full"
        >
          <line
            ref={seamRef}
            x1="55"
            y1="0"
            x2="45"
            y2="100"
            stroke="rgba(255, 255, 255, 0.7)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* TOP CENTER EDITORIAL HEADER OVERLAY */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-40 mx-auto flex max-w-[1710px] flex-col items-center px-[var(--edge)] pt-9 text-center xl:pt-11">
          <span className="inline-flex items-center rounded-[4px] border border-white/25 bg-[#050C1F]/55 px-3 py-1 font-mono text-xs font-medium text-[#CFE1FF] backdrop-blur-md">
            교육 장소 · 560시간 연계 운영
          </span>
          <h2
            id="campus-journey-heading"
            className="mt-3 font-display text-[clamp(26px,2.8vw,42px)] leading-[1.15] font-semibold tracking-[-0.025em] text-white drop-shadow-[0_4px_20px_rgba(3,10,28,0.65)]"
          >
            서울 성수에서 쌓고, 안성 LS미래원에서 완성합니다
          </h2>
        </div>

        {/* BOTTOM LEFT & RIGHT CAMPUS INFO OVERLAYS */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 mx-auto grid max-w-[1710px] grid-cols-2 items-end gap-8 px-[var(--edge)] pb-10 xl:pb-12">
          {/* Left: Seongsu Campus Info */}
          <div
            className={cn(
              "flex max-w-[460px] flex-col items-start gap-2.5 text-left transition-all duration-500",
              hoveredSide === "right" ? "opacity-65" : "opacity-100"
            )}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-[4px] border border-white/25 bg-[#2C4CFD]/85 px-2.5 py-0.5 font-mono text-xs font-medium text-white tabular-nums">
                {seongsu.hours}
              </span>
              <span className="font-mono text-xs text-[#CFE1FF]">
                {seongsu.title}
              </span>
            </div>
            <h3 className="font-display text-[clamp(30px,3.2vw,48px)] leading-[1.08] font-bold tracking-[-0.03em] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
              {seongsu.displayWord}
            </h3>
            <p className="font-mono text-xs text-[#9FC7FF]">{seongsu.venue}</p>
            <p className="type-body-sm text-white/85">{seongsu.summary}</p>
          </div>

          {/* Right: LS Miraewon Info */}
          <div
            className={cn(
              "ml-auto flex max-w-[460px] flex-col items-end gap-2.5 text-right transition-all duration-500",
              hoveredSide === "left" ? "opacity-65" : "opacity-100"
            )}
          >
            <div className="flex flex-wrap items-center justify-end gap-2">
              <span className="font-mono text-xs text-[#CFE1FF]">
                {miraewon.title}
              </span>
              <span className="rounded-[4px] border border-white/25 bg-[#2C4CFD]/85 px-2.5 py-0.5 font-mono text-xs font-medium text-white tabular-nums">
                {miraewon.hours}
              </span>
            </div>
            <h3 className="font-display text-[clamp(30px,3.2vw,48px)] leading-[1.08] font-bold tracking-[-0.03em] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
              {miraewon.displayWord}
            </h3>
            <p className="font-mono text-xs text-[#9FC7FF]">{miraewon.venue}</p>
            <p className="type-body-sm text-white/85">{miraewon.summary}</p>
          </div>
        </div>

        {/* Bottom Center CTA Pill */}
        <div className="absolute bottom-10 left-1/2 z-40 -translate-x-1/2 xl:bottom-12">
          <Link
            href="/program"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-[#050C1F]/70 px-4 py-2 font-sans text-xs font-medium text-white backdrop-blur-md transition-colors hover:border-white/60 hover:bg-[#2C4CFD]"
          >
            교육 장소·일정 보기
            <ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Mobile / Tablet Stacked Full-Bleed Fallback (< 1024px) */}
      <div className="flex flex-col lg:hidden">
        <div className="border-b border-white/10 bg-[#050A17] px-[var(--edge)] py-10">
          <span className="inline-flex items-center rounded-[4px] border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-xs text-[#CFE1FF]">
            교육 장소 · 560시간 연계 운영
          </span>
          <h2 className="mt-3 font-display text-2xl leading-snug font-semibold tracking-[-0.02em] text-white sm:text-3xl">
            서울 성수에서 쌓고, 안성 LS미래원에서 완성합니다
          </h2>
        </div>

        {[seongsu, miraewon].map((scene) => (
          <article
            key={scene.id}
            className="relative flex min-h-[380px] flex-col justify-end overflow-hidden border-b border-white/10 sm:min-h-[440px]"
          >
            <img
              src={scene.layers.bg}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 size-full object-cover"
            />
            {scene.layers.mid && (
              <img
                src={scene.layers.mid}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 size-full object-cover"
              />
            )}
            <img
              src={scene.layers.fg}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 size-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#040B1C]/92 via-[#040B1C]/40 to-[#040B1C]/20"
            />
            <div className="relative z-10 flex flex-col gap-2 px-[var(--edge)] py-7">
              <div className="flex items-center gap-2">
                <span className="rounded-[4px] bg-[#2C4CFD] px-2 py-0.5 font-mono text-xs font-medium text-white tabular-nums">
                  {scene.hours}
                </span>
                <span className="font-mono text-xs text-[#CFE1FF]">
                  {scene.title}
                </span>
              </div>
              <h3 className="font-display text-3xl font-bold tracking-[-0.025em] text-white">
                {scene.displayWord}
              </h3>
              <p className="font-mono text-xs text-[#9FC7FF]">{scene.venue}</p>
              <p className="type-body-sm text-white/85">{scene.summary}</p>
            </div>
          </article>
        ))}

        <div className="flex justify-center bg-[#050A17] px-[var(--edge)] py-6">
          <Link
            href="/program"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-medium text-white"
          >
            교육 장소·일정 자세히 보기
            <ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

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
  const sectionRef = React.useRef<HTMLElement>(null)
  const stageRef = React.useRef<HTMLDivElement>(null)
  const seamRef = React.useRef<SVGLineElement>(null)

  // Defer mounting the 5 large (~1.63 MB) campus layer images until the user scrolls near this section,
  // since Chromium's native loading="lazy" distance threshold (~1250-2500px) still fetches them during initial Hero load.
  const [loadImages, setLoadImages] = React.useState(false)

  const [hoveredSide, setHoveredSide] = React.useState<"left" | "right" | null>(
    null
  )

  React.useEffect(() => {
    const section = sectionRef.current
    if (!section || loadImages) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setLoadImages(true)
          io.disconnect()
        }
      },
      { rootMargin: "350px 0px" }
    )
    io.observe(section)
    return () => io.disconnect()
  }, [loadImages])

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

  const wakeRef = React.useRef<() => void>(() => {})

  React.useEffect(() => {
    targetRef.current.split =
      hoveredSide === "left" ? 62 : hoveredSide === "right" ? 41 : 50
    wakeRef.current()
  }, [hoveredSide])

  React.useEffect(() => {
    const el = stageRef.current
    if (!el) return

    const applySplit = (splitCenter: number) => {
      const topX = splitCenter + SLANT
      const bottomX = splitCenter - SLANT
      // Pan Seongsu layers smoothly left as the diagonal shifts left so no trainee's face is clipped
      const seongsuPan = Math.min(0, splitCenter - 50) * 0.85
      el.style.setProperty("--split-top", `${topX.toFixed(3)}%`)
      el.style.setProperty("--split-bottom", `${bottomX.toFixed(3)}%`)
      el.style.setProperty("--seongsu-pan", `${seongsuPan.toFixed(3)}%`)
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
      wakeRef.current = () => {}
      return
    }

    let rafId = 0
    let disposed = false
    let visible = false

    const scheduleTick = () => {
      if (disposed || !visible || rafId || document.hidden) return
      rafId = window.requestAnimationFrame(tick)
    }

    wakeRef.current = scheduleTick

    const updateScroll = () => {
      if (!visible) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 1
      const center = rect.top + rect.height * 0.5
      const normalized = (center - vh * 0.5) / (vh * 0.65)
      targetRef.current.scroll = Math.max(-1, Math.min(1, normalized))
      scheduleTick()
    }

    const tick = () => {
      rafId = 0
      if (disposed || !visible || document.hidden) return
      const cur = currentRef.current
      const tgt = targetRef.current
      cur.px += (tgt.px - cur.px) * 0.09
      cur.py += (tgt.py - cur.py) * 0.09
      cur.scroll += (tgt.scroll - cur.scroll) * 0.11
      cur.split += (tgt.split - cur.split) * 0.1

      const settled =
        Math.abs(tgt.px - cur.px) < 0.0005 &&
        Math.abs(tgt.py - cur.py) < 0.0005 &&
        Math.abs(tgt.scroll - cur.scroll) < 0.0005 &&
        Math.abs(tgt.split - cur.split) < 0.005

      if (settled) {
        cur.px = tgt.px
        cur.py = tgt.py
        cur.scroll = tgt.scroll
        cur.split = tgt.split
      }

      el.style.setProperty("--px", cur.px.toFixed(4))
      el.style.setProperty("--py", cur.py.toFixed(4))
      el.style.setProperty("--scroll", cur.scroll.toFixed(4))
      applySplit(cur.split)

      if (!settled) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false
        if (visible) {
          updateScroll()
        } else if (rafId) {
          window.cancelAnimationFrame(rafId)
          rafId = 0
        }
      },
      { rootMargin: "250px 0px" }
    )
    io.observe(el)

    const onVisibility = () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      } else if (visible) {
        scheduleTick()
      }
    }

    window.addEventListener("scroll", updateScroll, { passive: true })
    window.addEventListener("resize", updateScroll, { passive: true })
    document.addEventListener("visibilitychange", onVisibility)

    return () => {
      disposed = true
      wakeRef.current = () => {}
      if (rafId) window.cancelAnimationFrame(rafId)
      io.disconnect()
      window.removeEventListener("scroll", updateScroll)
      window.removeEventListener("resize", updateScroll)
      document.removeEventListener("visibilitychange", onVisibility)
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
        wakeRef.current()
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
    wakeRef.current()
  }, [])

  const seongsu = CAMPUS_SCENES[0]
  const miraewon = CAMPUS_SCENES[1]

  return (
    <section
      ref={sectionRef}
      id="campus-journey"
      aria-label="교육 장소 안내"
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
            "--seongsu-pan": "0%",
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
          {loadImages && (
            <img
              src={seongsu.layers.bg}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              draggable={false}
              className="pointer-events-none absolute inset-0 size-full object-cover object-[38%_center] will-change-transform"
              style={{
                transform:
                  "translate3d(calc(var(--px) * -9px + var(--seongsu-pan)), calc(var(--py) * -5px + var(--scroll) * -14px), 0) scale(1.09)",
              }}
            />
          )}
          {/* Layer 1: Single intact foreground workstation & trainee (zero cutout seams) */}
          {loadImages && (
            <img
              src={seongsu.layers.fg}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              draggable={false}
              className="pointer-events-none absolute inset-0 z-10 size-full object-cover object-[38%_center] will-change-transform"
              style={{
                transform:
                  "translate3d(calc(var(--px) * 11px + var(--seongsu-pan)), calc(var(--py) * 5px + var(--scroll) * 8px), 0) scale(1.07)",
              }}
            />
          )}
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
          {loadImages && (
            <img
              src={miraewon.layers.bg}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              draggable={false}
              className="pointer-events-none absolute inset-0 size-full object-cover object-[42%_center] will-change-transform"
              style={{
                transform:
                  "translate3d(calc(var(--px) * -9px), calc(var(--py) * -5px + var(--scroll) * -16px), 0) scale(1.09)",
              }}
            />
          )}
          {/* Layer 1: Real Green Mountain Ridge + Real LS Miraewon Buildings */}
          {loadImages && (
            <img
              src={miraewon.layers.mid}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              draggable={false}
              className="pointer-events-none absolute inset-0 z-10 size-full object-cover object-[42%_center] will-change-transform"
              style={{
                transform:
                  "translate3d(calc(var(--px) * 7px), calc(var(--py) * 4px + var(--scroll) * 0px), 0) scale(1.07)",
              }}
            />
          )}
          {/* Layer 2: Closest Foreground Pines & Blooming Azaleas */}
          {loadImages && (
            <img
              src={miraewon.layers.fg}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              draggable={false}
              className="pointer-events-none absolute inset-0 z-20 size-full object-cover object-[42%_center] will-change-transform"
              style={{
                transform:
                  "translate3d(calc(var(--px) * 12px), calc(var(--py) * 6px + var(--scroll) * 5px), 0) scale(1.095)",
              }}
            />
          )}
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
        <div className="pointer-events-none absolute inset-x-0 top-0 z-40 mx-auto flex max-w-[1710px] flex-col items-center px-[var(--edge)] pt-14 text-center xl:pt-16">
          <h2
            id="campus-journey-heading"
            className="font-sans text-[clamp(34px,3.6vw,54px)] leading-[1.15] font-semibold tracking-[-0.025em] text-white drop-shadow-[0_4px_20px_rgba(3,10,28,0.65)]"
          >
            AI 전문 교육부터 LS 현업 프로젝트까지
          </h2>
        </div>

        {/* BOTTOM LEFT & RIGHT CAMPUS INFO OVERLAYS */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 mx-auto grid max-w-[1710px] grid-cols-2 items-end gap-8 px-[var(--edge)] pb-16 xl:pb-20">
          {/* Left: Seongsu Campus Info */}
          <div
            className={cn(
              "flex max-w-[600px] flex-col items-start gap-3 text-left transition-all duration-500",
              hoveredSide === "right" ? "opacity-65" : "opacity-100"
            )}
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-[4px] border border-white/25 bg-[#2C4CFD]/85 px-3 py-1 font-sans text-base font-semibold text-white tabular-nums">
                {seongsu.hours}
              </span>
              <span className="font-sans text-lg font-medium text-[#CFE1FF]">
                {seongsu.title}
              </span>
            </div>
            <h3 className="font-sans text-[clamp(34px,3.8vw,58px)] leading-[1.08] font-bold tracking-[-0.03em] break-keep text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
              {seongsu.displayWord}
            </h3>
            <p className="font-sans text-lg font-medium text-[#9FC7FF]">
              {seongsu.venue}
            </p>
            <p className="type-body whitespace-pre-line text-white/90">
              {seongsu.summary}
            </p>
          </div>

          {/* Right: LS Miraewon Info */}
          <div
            className={cn(
              "ml-auto flex max-w-[600px] flex-col items-end gap-3 text-right transition-all duration-500",
              hoveredSide === "left" ? "opacity-65" : "opacity-100"
            )}
          >
            <div className="flex flex-wrap items-center justify-end gap-2.5">
              <span className="font-sans text-lg font-medium text-[#CFE1FF]">
                {miraewon.title}
              </span>
              <span className="rounded-[4px] border border-white/25 bg-[#2C4CFD]/85 px-3 py-1 font-sans text-base font-semibold text-white tabular-nums">
                {miraewon.hours}
              </span>
            </div>
            <h3 className="font-sans text-[clamp(34px,3.8vw,58px)] leading-[1.08] font-bold tracking-[-0.03em] break-keep text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
              {miraewon.displayWord}
            </h3>
            <p className="font-sans text-lg font-medium text-[#9FC7FF]">
              {miraewon.venue}
            </p>
            <p className="type-body whitespace-pre-line text-white/90">
              {miraewon.summary}
            </p>
          </div>
        </div>

        {/* Bottom Center CTA Pill */}
        <div className="absolute bottom-14 left-1/2 z-40 -translate-x-1/2 xl:bottom-16">
          <Link
            href="/program"
            className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#050C1F]/70 px-6 py-3 font-sans text-[17px] font-medium text-white backdrop-blur-md transition-colors hover:border-white/60 hover:bg-[#2C4CFD]"
          >
            교육 장소·일정 보기
            <ArrowUpRightIcon className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Mobile / Tablet Stacked Full-Bleed Fallback (< 1024px) */}
      <div className="flex flex-col lg:hidden">
        <div className="border-b border-white/10 bg-[#050A17] px-[var(--edge)] py-8 sm:py-10">
          <h2 className="font-sans text-[24px] leading-snug font-semibold tracking-[-0.02em] break-keep text-white sm:text-4xl">
            AI{"\u00A0"}전문{"\u00A0"}교육부터
            <br className="sm:hidden" /> LS{"\u00A0"}현업{"\u00A0"}프로젝트까지
          </h2>
        </div>

        {[seongsu, miraewon].map((scene) => {
          const objectPos =
            scene.id === "seongsu"
              ? "object-[38%_center]"
              : "object-[42%_center]"
          return (
            <article
              key={scene.id}
              className="relative flex min-h-[360px] flex-col justify-end overflow-hidden border-b border-white/10 sm:min-h-[440px]"
            >
              {loadImages && (
                <img
                  src={scene.layers.bg}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className={cn("absolute inset-0 size-full object-cover", objectPos)}
                />
              )}
              {loadImages && scene.layers.mid && (
                <img
                  src={scene.layers.mid}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className={cn("absolute inset-0 size-full object-cover", objectPos)}
                />
              )}
              {loadImages && (
                <img
                  src={scene.layers.fg}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className={cn("absolute inset-0 size-full object-cover", objectPos)}
                />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#040B1C]/92 via-[#040B1C]/45 to-[#040B1C]/20"
              />
              <div className="relative z-10 flex flex-col gap-2 px-[var(--edge)] pt-7 pb-8 sm:gap-2.5 sm:pb-10">
                <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                  <span className="rounded-[4px] bg-[#2C4CFD] px-2.5 py-0.5 font-sans text-[13.5px] font-semibold whitespace-nowrap text-white tabular-nums sm:px-3 sm:text-[14.5px]">
                    {scene.hours}
                  </span>
                  <span className="font-sans text-[14.5px] font-medium text-[#CFE1FF] sm:text-[15.5px]">
                    {scene.title}
                  </span>
                </div>
                <h3 className="font-sans text-[30px] leading-tight font-bold tracking-[-0.025em] break-keep text-white sm:text-[38px]">
                  {scene.displayWord}
                </h3>
                <p className="font-sans text-[14.5px] font-medium text-[#9FC7FF] sm:text-[15.5px]">
                  {scene.venue}
                </p>
                {scene.id === "seongsu" ? (
                  <div className="type-body flex flex-col gap-1.5 text-white/90">
                    {scene.summary.split("\n").map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                ) : (
                  <p className="type-body text-white/90 sm:whitespace-pre-line">
                    {scene.summary}
                  </p>
                )}
              </div>
            </article>
          )
        })}

        <div className="flex justify-center bg-[#050A17] px-[var(--edge)] py-6">
          <Link
            href="/program"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-[15px] font-medium text-white transition-colors hover:border-white/50 hover:bg-white/15"
          >
            교육 장소·일정 자세히 보기
            <ArrowUpRightIcon className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

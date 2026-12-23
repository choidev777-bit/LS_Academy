"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface SnapSection {
  id: string
  label: string
  showDot: boolean
}

const SNAP_SECTIONS: readonly SnapSection[] = [
  { id: "home-hero", label: "홈", showDot: true },
  { id: "ls-role", label: "LS의 역할", showDot: true },
  { id: "campus-journey", label: "교육 장소", showDot: true },
  { id: "core-subjects", label: "커리큘럼 로드맵", showDot: true },
  { id: "site-footer", label: "안내", showDot: false },
] as const

const COMPACT_NAV_OFFSET = 64
const ANIMATION_MS = 680
const COOLDOWN_MS = 220

function easeOutQuart(t: number) {
  return 1 - Math.pow(1 - t, 4)
}

export function HomeSnapScroll() {
  const [activeId, setActiveId] = React.useState<string>("home-hero")
  const animRafRef = React.useRef<number | null>(null)
  const lockedUntilRef = React.useRef<number>(0)

  const getTargetY = React.useCallback((id: string) => {
    if (id === "home-hero") return 0
    const el = document.getElementById(id)
    if (!el) return 0
    const rawTop = el.getBoundingClientRect().top + window.scrollY
    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    )
    const offset = id === "site-footer" ? 0 : COMPACT_NAV_OFFSET
    return Math.max(0, Math.min(maxScroll, rawTop - offset))
  }, [])

  const smoothScrollTo = React.useCallback(
    (id: string) => {
      const targetY = getTargetY(id)
      const startY = window.scrollY

      if (Math.abs(targetY - startY) < 4) return

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        window.scrollTo({ top: targetY, behavior: "instant" })
        setActiveId(id)
        return
      }

      if (animRafRef.current !== null) {
        window.cancelAnimationFrame(animRafRef.current)
      }

      const startTime = performance.now()
      lockedUntilRef.current = startTime + ANIMATION_MS + COOLDOWN_MS
      setActiveId(id)

      const step = (now: number) => {
        const elapsed = now - startTime
        const progress = Math.min(1, elapsed / ANIMATION_MS)
        const nextY = startY + (targetY - startY) * easeOutQuart(progress)
        window.scrollTo({ top: nextY, behavior: "instant" })

        if (progress < 1) {
          animRafRef.current = window.requestAnimationFrame(step)
        } else {
          animRafRef.current = null
        }
      }

      animRafRef.current = window.requestAnimationFrame(step)
    },
    [getTargetY]
  )

  React.useEffect(() => {
    const desktopMq = window.matchMedia(
      "(min-width: 1024px) and (hover: hover) and (pointer: fine)"
    )
    const isMobileDevice = () =>
      /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      !desktopMq.matches ||
      window.innerWidth < 1024

    // Never attach snap-scroll listeners on mobile/tablet devices
    if (isMobileDevice()) {
      return
    }

    const computeActive = () => {
      // Lock active dot through the entire glide + post-landing cooldown so async scroll events never flicker it back
      if (
        animRafRef.current !== null ||
        performance.now() < lockedUntilRef.current
      ) {
        return
      }

      const vh = window.innerHeight || 1
      const pivot = vh * 0.35
      let current = SNAP_SECTIONS[0].id

      for (const sec of SNAP_SECTIONS) {
        const el = document.getElementById(sec.id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= pivot) {
          current = sec.id
        }
      }
      setActiveId(current)
    }

    computeActive()
    window.addEventListener("scroll", computeActive, { passive: true })
    window.addEventListener("resize", computeActive, { passive: true })

    const handleWheel = (e: WheelEvent) => {
      // Desktop-only: completely disabled on mobile/tablet, coarse pointers, reduced motion, zoom gestures, or open dialogs
      if (
        isMobileDevice() ||
        e.ctrlKey ||
        e.metaKey ||
        Math.abs(e.deltaY) < 4 ||
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return
      }

      if (
        document.querySelector('[role="dialog"][data-open], [data-state="open"][role="dialog"]')
      ) {
        return
      }

      const now = performance.now()
      if (now < lockedUntilRef.current) {
        e.preventDefault()
        return
      }

      const elements = SNAP_SECTIONS.map((s) => ({
        ...s,
        el: document.getElementById(s.id),
      })).filter(
        (item): item is SnapSection & { el: HTMLElement } => item.el !== null
      )

      if (elements.length < 2) return

      const vh = window.innerHeight
      const direction = e.deltaY > 0 ? 1 : -1

      // Find which section currently occupies the viewport focus band
      let currentIdx = 0
      for (let i = 0; i < elements.length; i++) {
        const rect = elements[i].el.getBoundingClientRect()
        if (rect.top <= vh * 0.42) {
          currentIdx = i
        }
      }

      const currentRect = elements[currentIdx].el.getBoundingClientRect()
      const isTallSection = currentRect.height > vh + 80

      // Inside tall sections (e.g. TrainingMethodSection), allow natural inner scrolling until reaching the edge
      if (isTallSection) {
        if (direction > 0 && currentRect.bottom > vh + 28) {
          return
        }
        if (direction < 0 && currentRect.top < COMPACT_NAV_OFFSET - 28) {
          return
        }
      }

      const nextIdx = currentIdx + direction
      if (nextIdx < 0 || nextIdx >= elements.length) {
        return
      }

      e.preventDefault()
      smoothScrollTo(elements[nextIdx].id)
    }

    const cancelOnKeyOrPointer = () => {
      if (animRafRef.current !== null) {
        window.cancelAnimationFrame(animRafRef.current)
        animRafRef.current = null
        lockedUntilRef.current = 0
      }
    }

    window.addEventListener("wheel", handleWheel, { passive: false })
    window.addEventListener("touchstart", cancelOnKeyOrPointer, { passive: true })

    return () => {
      if (animRafRef.current !== null) {
        window.cancelAnimationFrame(animRafRef.current)
      }
      window.removeEventListener("scroll", computeActive)
      window.removeEventListener("resize", computeActive)
      window.removeEventListener("wheel", handleWheel)
      window.removeEventListener("touchstart", cancelOnKeyOrPointer)
    }
  }, [smoothScrollTo])

  const dotSections = SNAP_SECTIONS.filter((s) => s.showDot)

  return (
    <nav
      aria-label="홈 섹션 이동"
      className="fixed top-1/2 right-2.5 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex 2xl:right-4"
    >
      {dotSections.map((sec) => {
        const isActive =
          activeId === sec.id ||
          (activeId === "site-footer" && sec.id === "core-subjects")
        return (
          <button
            key={sec.id}
            type="button"
            onClick={() => smoothScrollTo(sec.id)}
            aria-label={`${sec.label} 섹션으로 이동`}
            aria-current={isActive ? "true" : undefined}
            className="group relative flex items-center justify-end py-1 outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span
              className={cn(
                "pointer-events-none mr-2.5 rounded-[4px] border border-border bg-card/90 px-2 py-0.5 text-[11px] font-medium whitespace-nowrap text-foreground opacity-0 backdrop-blur-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100",
                "translate-x-1"
              )}
            >
              {sec.label}
            </span>
            <span
              aria-hidden="true"
              className={cn(
                "block w-1.5 rounded-full transition-all duration-300",
                isActive
                  ? "h-6 bg-primary shadow-[0_0_10px_rgba(44,76,253,0.65)]"
                  : "h-1.5 bg-muted-foreground/45 group-hover:h-3 group-hover:bg-foreground/75"
              )}
            />
          </button>
        )
      })}
    </nav>
  )
}

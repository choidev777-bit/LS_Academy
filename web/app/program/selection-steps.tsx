"use client"

import * as React from "react"
import { ArrowDown, ArrowRight } from "lucide-react"

import { SELECTION_STEPS, type SelectionStep } from "@/lib/site-data"
import { cn } from "@/lib/utils"

const MAX_TIMEOUT_MS = 2_147_483_647

const STEP_START_TIMESTAMPS = SELECTION_STEPS.map((step) =>
  step.startDate ? Date.parse(`${step.startDate}T00:00:00+09:00`) : null
).filter((ms): ms is number => ms !== null && !Number.isNaN(ms))

function getTodayKst(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date())
}

function getActiveStepIndex(
  steps: readonly SelectionStep[],
  todayKst: string
): number {
  let activeIndex = -1
  for (let i = 0; i < steps.length; i++) {
    const { startDate } = steps[i]
    if (startDate && todayKst >= startDate) {
      activeIndex = i
    }
  }
  return activeIndex === -1 ? 0 : activeIndex
}

function subscribeStepChange(onChange: () => void) {
  let timer: number | undefined

  const scheduleNext = () => {
    const now = Date.now()
    const nextBoundary = STEP_START_TIMESTAMPS.find((ms) => ms > now)
    if (nextBoundary === undefined) return

    const delay = Math.min(Math.max(100, nextBoundary - now), MAX_TIMEOUT_MS)
    timer = window.setTimeout(() => {
      onChange()
      scheduleNext()
    }, delay)
  }

  scheduleNext()
  return () => {
    if (timer !== undefined) window.clearTimeout(timer)
  }
}

export function SelectionSteps() {
  const activeIndex = React.useSyncExternalStore(
    subscribeStepChange,
    () => getActiveStepIndex(SELECTION_STEPS, getTodayKst()),
    () => 0
  )

  return (
    <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6 xl:grid-cols-6 xl:gap-5">
      {SELECTION_STEPS.map((step, index) => {
        const isLast = index === SELECTION_STEPS.length - 1
        const isActive = index === activeIndex
        const isCompleted = index < activeIndex
        const showSmRightArrow = !isLast && index % 2 === 0
        const showLgRightArrow = !isLast && index % 3 !== 2
        const arrowToneClass =
          isActive || isCompleted
            ? "border-primary/65 text-primary shadow-[0_0_16px_rgba(44,76,253,0.45)] dark:border-[#5B85FF]/70 dark:text-[#9FC7FF]"
            : "border-brand-soft/45 text-brand-soft shadow-[0_0_14px_rgba(44,76,253,0.35)]"
        return (
          <li
            key={step.code}
            aria-current={isActive ? "step" : undefined}
            className={cn(
              "relative flex min-h-[88px] flex-col justify-center gap-1.5 rounded-xl border px-5 py-4 transition-colors sm:min-h-[136px] sm:justify-between sm:gap-0 sm:p-7 xl:min-h-[164px] xl:px-5 xl:py-7",
              isActive
                ? "border-primary/70 bg-gradient-to-br from-[#E2ECFF] via-[#EDF4FF] to-[#F7FAFF] shadow-[0_10px_28px_-14px_rgba(44,76,253,0.35)] dark:border-[#5B85FF]/75 dark:bg-gradient-to-br dark:from-[#1642B8]/70 dark:via-[#0D2362]/85 dark:to-[#09122B] dark:shadow-[0_0_32px_-12px_rgba(44,76,253,0.6)]"
                : isCompleted
                  ? "border-primary/35 bg-primary/[0.06] dark:border-[#4D7BFF]/35 dark:bg-[#0B1C4A]/35"
                  : "border-border bg-card"
            )}
          >
            {isActive && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
              >
                <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent dark:via-[#87B0FF]" />
                <div className="absolute -top-12 -right-12 size-36 rounded-full bg-primary/15 blur-2xl dark:bg-[#2C4CFD]/35" />
              </div>
            )}

            <span
              className={cn(
                "relative font-sans text-[13px] font-bold tracking-[0.06em] uppercase tabular-nums sm:text-[15px]",
                isActive
                  ? "text-primary dark:text-[#DCEBFF]"
                  : isCompleted
                    ? "text-primary/85 dark:text-[#9FC7FF]"
                    : "text-primary/70 dark:text-[#87A8FF]/75"
              )}
            >
              STEP {step.code}
            </span>
            <h3
              className={cn(
                "relative font-sans text-xl leading-snug font-bold tracking-[-0.03em] break-keep sm:mt-4 sm:text-2xl xl:text-[20px] xl:whitespace-nowrap 2xl:text-[24px]",
                isActive
                  ? "text-foreground dark:text-white"
                  : "text-foreground/90"
              )}
            >
              {step.title}
            </h3>

            {/* Desktop 1-row arrow (xl: 6 cols) */}
            {!isLast && (
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute top-1/2 left-[calc(100%+10px)] z-10 hidden size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border bg-background xl:flex",
                  arrowToneClass
                )}
              >
                <ArrowRight className="size-4" strokeWidth={2.5} />
              </span>
            )}

            {/* Tablet/laptop 3x2 arrow (lg only) */}
            {showLgRightArrow && (
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute top-1/2 left-[calc(100%+12px)] z-10 hidden size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border bg-background lg:flex xl:hidden",
                  arrowToneClass
                )}
              >
                <ArrowRight className="size-4" strokeWidth={2.5} />
              </span>
            )}

            {/* Small tablet 2x3 arrow (sm~md only) */}
            {showSmRightArrow && (
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute top-1/2 left-[calc(100%+10px)] z-10 hidden size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border bg-background sm:flex lg:hidden",
                  arrowToneClass
                )}
              >
                <ArrowRight className="size-4" strokeWidth={2.5} />
              </span>
            )}

            {/* Mobile vertical arrow (< sm) */}
            {!isLast && (
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute top-[calc(100%+8px)] left-1/2 z-10 flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border bg-background sm:hidden",
                  arrowToneClass
                )}
              >
                <ArrowDown className="size-4" strokeWidth={2.5} />
              </span>
            )}
          </li>
        )
      })}
    </ol>
  )
}

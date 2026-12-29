"use client"

import * as React from "react"
import { ArrowDown, ArrowRight } from "lucide-react"

import { SELECTION_STEPS, type SelectionStep } from "@/lib/site-data"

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

function subscribeNoop() {
  return () => {}
}

export function SelectionSteps() {
  const activeIndex = React.useSyncExternalStore(
    subscribeNoop,
    () => getActiveStepIndex(SELECTION_STEPS, getTodayKst()),
    () => 0
  )

  return (
    <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6 xl:grid-cols-6 xl:gap-5">
      {SELECTION_STEPS.map((step, index) => {
        const isLast = index === SELECTION_STEPS.length - 1
        const isActive = index === activeIndex
        const showSmRightArrow = !isLast && index % 2 === 0
        const showLgRightArrow = !isLast && index % 3 !== 2
        return (
          <li
            key={step.code}
            aria-current={isActive ? "step" : undefined}
            className={`relative flex min-h-[88px] flex-col justify-center gap-1.5 rounded-xl border px-5 py-4 transition-colors sm:min-h-[136px] sm:justify-between sm:gap-0 sm:p-7 xl:min-h-[164px] xl:px-5 xl:py-7 ${
              isActive
                ? "border-primary/60 bg-gradient-to-b from-primary/20 to-card shadow-[0_0_28px_-12px_rgba(44,76,253,0.65)]"
                : "border-border bg-card"
            }`}
          >
            <span
              className={`font-sans text-[13px] font-bold tracking-[0.06em] uppercase tabular-nums sm:text-[15px] ${
                isActive
                  ? "text-primary dark:text-[#CFE4FF]"
                  : "text-primary/75 dark:text-[#9FC7FF]"
              }`}
            >
              STEP {step.code}
            </span>
            <h3 className="font-sans text-xl leading-snug font-bold tracking-[-0.03em] break-keep text-foreground sm:mt-4 sm:text-2xl xl:text-[20px] xl:whitespace-nowrap 2xl:text-[24px]">
              {step.title}
            </h3>

            {/* Desktop 1-row arrow (xl: 6 cols) */}
            {!isLast && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-[calc(100%+10px)] z-10 hidden size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-brand-soft/45 bg-background text-brand-soft shadow-[0_0_14px_rgba(44,76,253,0.35)] xl:flex"
              >
                <ArrowRight className="size-4" strokeWidth={2.5} />
              </span>
            )}

            {/* Tablet/laptop 3x2 arrow (lg only) */}
            {showLgRightArrow && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-[calc(100%+12px)] z-10 hidden size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-brand-soft/45 bg-background text-brand-soft shadow-[0_0_14px_rgba(44,76,253,0.35)] lg:flex xl:hidden"
              >
                <ArrowRight className="size-4" strokeWidth={2.5} />
              </span>
            )}

            {/* Small tablet 2x3 arrow (sm~md only) */}
            {showSmRightArrow && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-[calc(100%+10px)] z-10 hidden size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-brand-soft/45 bg-background text-brand-soft shadow-[0_0_14px_rgba(44,76,253,0.35)] sm:flex lg:hidden"
              >
                <ArrowRight className="size-4" strokeWidth={2.5} />
              </span>
            )}

            {/* Mobile vertical arrow (< sm) */}
            {!isLast && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-[calc(100%+8px)] left-1/2 z-10 flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-brand-soft/45 bg-background text-brand-soft shadow-[0_0_14px_rgba(44,76,253,0.35)] sm:hidden"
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

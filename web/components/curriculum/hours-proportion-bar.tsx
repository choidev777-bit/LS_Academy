"use client"

import * as React from "react"

import {
  CURRICULUM_BREAKDOWN,
  type CurriculumBreakdownItem,
} from "@/lib/site-data"
import { cn } from "@/lib/utils"

export function HoursProportionBar() {
  const [activeId, setActiveId] =
    React.useState<CurriculumBreakdownItem["id"]>("regular")

  const active =
    CURRICULUM_BREAKDOWN.find((item) => item.id === activeId) ??
    CURRICULUM_BREAKDOWN[0]

  return (
    <div className="flex flex-col gap-3">
      <div
        role="group"
        aria-label="총 560시간 훈련 편성 비율"
        className="flex h-11 w-full overflow-hidden rounded-[5px] border border-input bg-card"
      >
        {CURRICULUM_BREAKDOWN.map((seg, idx) => {
          const isActive = seg.id === active.id
          return (
            <button
              key={seg.id}
              type="button"
              onClick={() => setActiveId(seg.id)}
              onMouseEnter={() => setActiveId(seg.id)}
              onFocus={() => setActiveId(seg.id)}
              aria-pressed={isActive}
              aria-label={`${seg.label} ${seg.hours}시간`}
              style={{
                width: `${seg.widthPercent}%`,
                minWidth: seg.widthPercent < 5 ? "32px" : undefined,
              }}
              className={cn(
                "relative flex items-center justify-between px-2.5 text-left text-xs font-medium transition-opacity outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset sm:px-3.5",
                idx > 0 && "border-l border-white/20",
                seg.barClass,
                seg.textClass,
                isActive ? "opacity-100" : "opacity-80 hover:opacity-100"
              )}
            >
              {seg.widthPercent >= 15 ? (
                <>
                  <span className="truncate">{seg.label}</span>
                  <span className="hidden font-sans tabular-nums sm:inline">
                    {seg.hours}시간
                  </span>
                </>
              ) : (
                <span className="mx-auto font-sans text-[11px] tabular-nums">
                  {seg.hours}
                </span>
              )}
            </button>
          )
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 text-xs">
        <span className="font-medium text-ink-secondary tabular-nums">
          {active.detail}
        </span>
        <span className="font-sans text-subtle-foreground tabular-nums">
          정규 364 · 프로젝트 176 · 취업 코칭 16
        </span>
      </div>
    </div>
  )
}

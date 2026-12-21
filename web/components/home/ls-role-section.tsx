"use client"

import * as React from "react"
import { CheckIcon } from "lucide-react"

import {
  PARTICIPATING_ORGS,
  TRAINING_FEED_EVENTS,
  TRAINING_PIPELINE_STEPS,
} from "@/lib/site-data"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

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

function TrainingPipelineCard() {
  const reduced = useReducedMotion()
  const [tick, setTick] = React.useState(0)

  React.useEffect(() => {
    if (reduced) return
    const timer = window.setInterval(() => {
      setTick((prev) => (prev + 1) % (TRAINING_PIPELINE_STEPS.length + 1))
    }, 1500)
    return () => window.clearInterval(timer)
  }, [reduced])

  const activeIdx = reduced ? TRAINING_PIPELINE_STEPS.length : tick

  return (
    <div
      aria-label="LS ACE 아카데미 교육 운영 파이프라인"
      className="flex w-full flex-col rounded-2xl border border-input bg-muted/90 p-0.5 text-foreground backdrop-blur-md sm:w-[330px]"
    >
      <div className="flex items-center justify-between gap-3 px-3.5 py-2.5">
        <span className="truncate font-heading text-sm font-semibold">
          Training Pipeline
        </span>
        <span className="shrink-0 font-mono text-[11px] text-subtle-foreground tabular-nums">
          TOTAL 560H
        </span>
      </div>
      <div className="rounded-[14px] border border-input bg-card p-3.5">
        <ol className="flex flex-col gap-3">
          {TRAINING_PIPELINE_STEPS.map((step, idx) => {
            const done = idx < activeIdx
            const current = idx === activeIdx
            return (
              <li key={step.label} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border transition-colors",
                    done
                      ? "border-primary bg-primary text-primary-foreground"
                      : current
                        ? "border-brand-soft bg-primary/15"
                        : "border-input bg-muted"
                  )}
                >
                  {done ? (
                    <CheckIcon className="size-2.5" />
                  ) : current ? (
                    <span className="size-1.5 rounded-full bg-primary" />
                  ) : null}
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "truncate text-xs font-medium",
                        done || current
                          ? "text-foreground"
                          : "text-muted-foreground"
                      )}
                    >
                      {step.label}
                    </span>
                    {current && (
                      <span className="shrink-0 font-mono text-[10px] uppercase text-brand-soft">
                        active
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-[11px] text-subtle-foreground tabular-nums">
                    {step.meta}
                  </span>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}

function TrainingFeedCard() {
  const reduced = useReducedMotion()
  const [cursor, setCursor] = React.useState(0)

  React.useEffect(() => {
    if (reduced) return
    const timer = window.setInterval(() => {
      setCursor((prev) => (prev + 1) % TRAINING_FEED_EVENTS.length)
    }, 2400)
    return () => window.clearInterval(timer)
  }, [reduced])

  const visibleRows = Array.from({ length: 4 }, (_, offset) => {
    const idx =
      (cursor - offset + TRAINING_FEED_EVENTS.length) %
      TRAINING_FEED_EVENTS.length
    return {
      key: `${idx}`,
      stage: `STEP 0${idx + 1}`,
      text: TRAINING_FEED_EVENTS[idx],
      opacity: 1 - offset * 0.2,
      isFresh: offset === 0,
    }
  })

  return (
    <div
      aria-label="제조 AI 실무 교육 주요 활동"
      className="flex w-full flex-col rounded-2xl border border-input bg-muted/90 p-0.5 text-foreground backdrop-blur-md sm:w-[340px]"
    >
      <div className="flex items-center justify-between gap-3 px-3.5 py-2.5">
        <span className="truncate font-heading text-sm font-semibold">
          Manufacturing AX Track
        </span>
        <span className="shrink-0 font-mono text-[11px] text-subtle-foreground">
          성수 · 안성
        </span>
      </div>
      <div className="rounded-[14px] border border-input bg-card p-3.5">
        <ul className="flex min-h-[96px] flex-col gap-2">
          {visibleRows.map((row) => (
            <li
              key={row.key}
              className={cn(
                "flex items-center gap-2.5 truncate text-xs transition-opacity duration-500",
                row.isFresh && "animate-feed-in"
              )}
              style={{ opacity: row.opacity }}
            >
              <span className="shrink-0 font-mono text-[11px] text-brand-soft">
                {row.stage}
              </span>
              <span className="truncate text-foreground">{row.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function LsRoleSection() {
  return (
    <section
      id="ls-role"
      aria-labelledby="ls-role-heading"
      className="relative bg-background px-[var(--edge)] py-20 text-foreground lg:py-28"
    >
      <div
        aria-hidden="true"
        className="ls-about-wash pointer-events-none absolute inset-x-0 top-0 h-56 sm:h-72 lg:h-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-border"
      />

      <div className="relative mx-auto grid max-w-[calc(1710px-2*var(--edge))] items-center gap-14 lg:grid-cols-2 lg:gap-12">
        {/* Left copy + 3-org hairline grid */}
        <div className="flex max-w-[640px] flex-col items-start gap-6">
          <Badge variant="brand">LS의 역할 · LEAD COMPANY</Badge>
          <h2 id="ls-role-heading" className="type-h2">
            제조 현장의 데이터와 직무 수요를 교육과정 설계에 반영했습니다
          </h2>
          <p className="type-lead text-ink-secondary">
            LS그룹은 전선·전력기기·에너지·산업 자동화·소재 등 제조 분야에서
            사업을 운영하고 있습니다. 설비·품질·에너지 데이터를 활용해 온 경험과
            계열사 현업부서의 직무 수요를 교육과정 설계에 반영했습니다.
          </p>

          <ul className="mt-2 grid w-full gap-px border border-border bg-border sm:grid-cols-3">
            {PARTICIPATING_ORGS.map((org) => (
              <li
                key={org.name}
                className="flex flex-col gap-2.5 bg-background p-4 sm:p-5"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.04em] text-brand-soft">
                  {org.role}
                </span>
                <span className="font-heading text-base font-medium text-foreground">
                  {org.name}
                </span>
                <span className="type-body-sm text-muted-foreground">
                  {org.description}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right visual showcase (Globe + Pipeline + Manufacturing AX Feed) */}
        <div className="relative mx-auto flex w-full max-w-[620px] flex-col gap-4">
          <div className="relative mx-auto flex aspect-square w-full max-w-[520px] items-center justify-center">
            <div
              aria-hidden="true"
              className="size-full bg-[url('/assets/globe.webp')] bg-contain bg-center bg-no-repeat opacity-90 dark:opacity-100"
            />
          </div>
          <div className="lg:absolute lg:top-[6%] lg:left-0">
            <TrainingPipelineCard />
          </div>
          <div className="lg:absolute lg:right-0 lg:bottom-[6%]">
            <TrainingFeedCard />
          </div>
        </div>
      </div>
    </section>
  )
}

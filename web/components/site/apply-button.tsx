"use client"

import * as React from "react"
import { Dialog } from "@base-ui/react/dialog"
import { CalendarClockIcon, CalendarX2Icon, XIcon } from "lucide-react"

import { RECRUITMENT_LINKS, RECRUITMENT_WINDOW } from "@/lib/site-data"
import { getActionButtonClasses } from "@/components/site/action-button"

type RecruitmentPhase = "before" | "open" | "after"

const START_MS = Date.parse(RECRUITMENT_WINDOW.startAt)
const END_MS = Date.parse(RECRUITMENT_WINDOW.endAt)
const MAX_TIMEOUT_MS = 2_147_483_647

function getRecruitmentPhase(nowMs = Date.now()): RecruitmentPhase {
  if (nowMs < START_MS) return "before"
  if (nowMs > END_MS) return "after"
  return "open"
}

function subscribeRecruitmentPhase(onChange: () => void) {
  let timer: number | undefined

  const scheduleNext = () => {
    const now = Date.now()
    const nextBoundary =
      now < START_MS ? START_MS : now <= END_MS ? END_MS + 1 : null
    if (nextBoundary === null) return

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

interface ApplyButtonProps {
  label?: string
  variant?: "primary" | "secondary"
  compact?: boolean
  className?: string
}

export function ApplyButton({
  label = "지원하기",
  variant = "primary",
  compact = false,
  className,
}: ApplyButtonProps) {
  const phase = React.useSyncExternalStore(
    subscribeRecruitmentPhase,
    () => getRecruitmentPhase(),
    () => "before" as RecruitmentPhase
  )
  const [noticePhase, setNoticePhase] = React.useState<
    "before" | "after" | null
  >(null)

  const classes = getActionButtonClasses({ variant, compact, className })

  const handleButtonClick = () => {
    const current = getRecruitmentPhase()
    if (current === "open") {
      window.open(
        RECRUITMENT_LINKS.applicationUrl,
        "_blank",
        "noopener,noreferrer"
      )
      return
    }
    setNoticePhase(current)
  }

  const handleAnchorClick: React.MouseEventHandler<HTMLAnchorElement> = (e) => {
    const current = getRecruitmentPhase()
    if (current !== "open") {
      e.preventDefault()
      setNoticePhase(current)
    }
  }

  const isBefore = noticePhase === "before"

  return (
    <>
      {phase === "open" ? (
        <a
          href={RECRUITMENT_LINKS.applicationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          onClick={handleAnchorClick}
        >
          {label}
        </a>
      ) : (
        <button
          type="button"
          className={classes}
          onClick={handleButtonClick}
        >
          {label}
        </button>
      )}

      <Dialog.Root
        open={noticePhase !== null}
        onOpenChange={(open) => {
          if (!open) setNoticePhase(null)
        }}
      >
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0" />
          <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 w-[min(92vw,440px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-[#5E86FF]/45 bg-gradient-to-b from-[#0E1E4A] via-[#09122B] to-[#070D1F] p-6 text-white shadow-[0_24px_64px_-16px_rgba(4,10,28,0.85),0_0_40px_-16px_rgba(44,76,253,0.45)] transition duration-200 outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 sm:p-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#7AA6FF]/85 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 size-48 rounded-full bg-[#2C4CFD]/25 blur-3xl"
            />

            <Dialog.Close
              aria-label="닫기"
              className="absolute top-4 right-4 inline-flex size-9 cursor-pointer items-center justify-center rounded-lg text-white/65 transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-[#7AA6FF] focus-visible:outline-none"
            >
              <XIcon className="size-4.5" aria-hidden="true" />
            </Dialog.Close>

            <div className="relative flex flex-col items-start gap-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#5E86FF]/45 bg-[#122458]/90 text-[#9FC7FF] shadow-[0_0_24px_-6px_rgba(44,76,253,0.65)]">
                  {isBefore ? (
                    <CalendarClockIcon className="size-5.5" aria-hidden="true" />
                  ) : (
                    <CalendarX2Icon className="size-5.5" aria-hidden="true" />
                  )}
                </span>
                <span className="inline-flex items-center rounded-full border border-[#5E86FF]/40 bg-[#2C4CFD]/18 px-3 py-1 font-sans text-[13px] font-semibold text-[#B5D2FF]">
                  1기 모집 안내
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <Dialog.Title className="font-sans text-[21px] leading-snug font-bold tracking-[-0.025em] break-keep text-white sm:text-[23px]">
                  {isBefore
                    ? "1기 지원 접수가 아직 시작되지 않았습니다"
                    : "LS ACE Academy 1기 모집이 마감되었습니다"}
                </Dialog.Title>
                <Dialog.Description className="font-sans text-[15px] leading-relaxed break-keep text-[#CFE1FF]/85 sm:text-[16px]">
                  {isBefore ? (
                    <>
                      2026년 12월 30일(수) 00시부터{" "}
                      지원하실{"\u00A0"}수{"\u00A0"}있습니다.
                    </>
                  ) : (
                    <>
                      1기 모집 기간이 종료되었습니다.
                      <br />
                      많은 관심과 지원에 감사드립니다.
                    </>
                  )}
                </Dialog.Description>
              </div>

              <div className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-[13.5px] sm:text-[14.5px]">
                <span className="block font-medium text-[#9FC7FF]">
                  1기 모집 기간
                </span>
                <span className="mt-0.5 block font-sans font-semibold tracking-[-0.01em] text-white tabular-nums">
                  {RECRUITMENT_WINDOW.displayPeriod}
                </span>
              </div>

              <Dialog.Close className="mt-1 inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-primary font-sans text-[15.5px] font-semibold text-white shadow-[0_8px_24px_-8px_rgba(44,76,253,0.7)] transition-colors hover:bg-[#3A59FF] focus-visible:ring-2 focus-visible:ring-[#7AA6FF] focus-visible:outline-none">
                확인
              </Dialog.Close>
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  )
}

"use client"

import * as React from "react"
import Link from "next/link"
import {
  ArrowRightIcon,
  AwardIcon,
  BookOpenIcon,
  LayersIcon,
  MapPinIcon,
  MessageSquareTextIcon,
  PresentationIcon,
  UsersIcon,
} from "lucide-react"

import { CORE_SUBJECTS, ROADMAP_PROJECTS } from "@/lib/site-data"

const COACHING_SUMMARY =
  "1·2차 프로젝트 사이에 자소서·이력서·모의면접과\n현직자 멘토링으로 실전 취업 역량을 다집니다"

const SUPPORT_TRACK = [
  { icon: PresentationIcon, label: "현직자 강의" },
  { icon: UsersIcon, label: "현직자 프로젝트 멘토링" },
  { icon: AwardIcon, label: "프로젝트 현직자 평가" },
] as const

interface RoadmapRowProps {
  badge: React.ReactNode
  title: string
  summary: string
}

function RoadmapRow({ badge, title, summary }: RoadmapRowProps) {
  return (
    <li className="relative">
      <div
        tabIndex={0}
        className="group flex w-full items-start gap-4 py-1.5 pr-3 pl-[11px] text-left transition-colors outline-none hover:bg-muted/40 focus-visible:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring sm:items-center"
      >
        <span
          aria-hidden="true"
          className="relative z-10 mt-2 size-[9px] shrink-0 rounded-full border-2 border-[#7B9BFF] bg-background transition-colors group-hover:border-[#2C4CFD] group-focus-visible:border-[#2C4CFD] sm:mt-0 dark:border-[#6F8BFF]"
        />
        <span className="ml-2 mt-0.5 flex w-8 shrink-0 items-center font-mono text-[14px] font-semibold text-[#2C4CFD] tabular-nums sm:mt-0 sm:text-[15px] dark:text-[#87A8FF]">
          {badge}
        </span>
        <div className="grid flex-1 grid-cols-1 items-center gap-x-6 gap-y-1.5 sm:grid-cols-[295px_1fr] xl:grid-cols-[310px_1fr]">
          <span className="font-sans text-[18px] font-semibold tracking-[-0.015em] break-keep text-foreground transition-colors group-hover:text-[#2C4CFD] group-focus-visible:text-[#2C4CFD] sm:text-[20px] dark:group-hover:text-[#7BA0FF] dark:group-focus-visible:text-[#7BA0FF]">
            {title}
          </span>
          <p className="text-[15px] leading-[1.36] break-keep text-muted-foreground transition-all duration-200 sm:translate-x-1 sm:whitespace-pre-line sm:text-[16px] sm:opacity-0 sm:group-hover:translate-x-0 sm:group-hover:opacity-100 sm:group-focus-visible:translate-x-0 sm:group-focus-visible:opacity-100">
            {summary}
          </p>
        </div>
      </div>
    </li>
  )
}

export function CurriculumRoadmap() {
  return (
    <div className="flex flex-col gap-8 px-[var(--pad)] py-10 lg:gap-6 lg:py-6">
      {/* Two-Column Editorial + Timeline Layout */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-10">
        {/* Left Column: Title + CTA */}
        <div className="flex flex-col items-start gap-6 lg:col-span-4">
          <div className="flex items-center gap-2 text-[17px] font-semibold tracking-tight text-muted-foreground">
            <span
              aria-hidden="true"
              className="font-mono font-bold tracking-[-0.15em] text-[#2C4CFD] dark:text-[#6F8BFF]"
            >
              {"///"}
            </span>
            <span>커리큘럼 로드맵</span>
          </div>

          <h2
            id="core-subjects-heading"
            className="font-sans text-[38px] leading-[1.2] font-bold tracking-[-0.03em] break-keep text-foreground sm:text-[44px] xl:text-[48px]"
          >
            <span className="xl:whitespace-nowrap">제조 데이터 분석부터</span>
            <br />
            <span className="text-[#2C4CFD] dark:text-[#6F8BFF]">
              AI 서비스
            </span>
            <br />
            배포·운영까지
          </h2>

          <Link
            href="/curriculum"
            className="inline-flex items-center gap-2.5 rounded-lg bg-[#2C4CFD] px-6 py-3.5 font-sans text-[17px] font-semibold text-white shadow-[0_8px_20px_rgba(44,76,253,0.24)] transition-all duration-200 hover:bg-[#1F3FE0] hover:shadow-[0_10px_24px_rgba(44,76,253,0.34)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <span>전체 커리큘럼 보기</span>
            <ArrowRightIcon className="size-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Right Column: Vertical Timeline */}
        <div className="relative flex flex-col gap-6 lg:col-span-8 lg:gap-5">
          {/* Continuous vertical timeline line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-5 bottom-5 left-[15px] w-px bg-border"
          />

          {/* Phase 1: 정규교과 */}
          <div className="relative flex flex-col">
            <div className="flex items-center justify-between gap-4 pb-2">
              <div className="flex items-center gap-3.5">
                <span className="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full bg-[#2C4CFD] text-white shadow-[0_4px_12px_rgba(44,76,253,0.28)]">
                  <BookOpenIcon className="size-4" aria-hidden="true" />
                </span>
                <h3 className="font-sans text-2xl font-bold tracking-[-0.02em] text-foreground">
                  정규교과
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 text-base font-medium text-muted-foreground">
                <MapPinIcon className="size-4 shrink-0" aria-hidden="true" />
                서울 성수 캠퍼스
              </span>
            </div>

            <ol className="flex flex-col divide-y divide-border/60">
              {CORE_SUBJECTS.map((subject) => (
                <RoadmapRow
                  key={subject.code}
                  badge={subject.code}
                  title={subject.title}
                  summary={subject.summary}
                />
              ))}
            </ol>
          </div>

          {/* Phase 2: 팀 프로젝트 · 취업 코칭 */}
          <div className="relative flex flex-col">
            <div className="flex items-center justify-between gap-4 pb-2">
              <div className="flex items-center gap-3.5">
                <span className="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full bg-[#2C4CFD] text-white shadow-[0_4px_12px_rgba(44,76,253,0.28)]">
                  <LayersIcon className="size-4" aria-hidden="true" />
                </span>
                <h3 className="font-sans text-2xl font-bold tracking-[-0.02em] text-foreground">
                  팀 프로젝트 · 취업 코칭
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 text-base font-medium text-muted-foreground">
                <MapPinIcon className="size-4 shrink-0" aria-hidden="true" />
                LS미래원
              </span>
            </div>

            <ol className="flex flex-col divide-y divide-border/60">
              <RoadmapRow
                badge="P1"
                title={ROADMAP_PROJECTS[0].title}
                summary={ROADMAP_PROJECTS[0].summary}
              />
              <RoadmapRow
                badge={
                  <MessageSquareTextIcon
                    className="size-4 text-muted-foreground"
                    aria-hidden="true"
                  />
                }
                title="코칭 및 멘토링"
                summary={COACHING_SUMMARY}
              />
              <RoadmapRow
                badge="P2"
                title={ROADMAP_PROJECTS[1].title}
                summary={ROADMAP_PROJECTS[1].summary}
              />
            </ol>
          </div>
        </div>
      </div>

      {/* Bottom Support Track */}
      <div className="grid grid-cols-1 divide-y divide-border overflow-hidden rounded-xl border border-border/80 bg-[#F4F7FC] sm:grid-cols-3 sm:divide-x sm:divide-y-0 dark:border-white/10 dark:bg-[#131826]">
        {SUPPORT_TRACK.map((item) => {
          const Icon = item.icon
          return (
            <div
              key={item.label}
              className="flex items-center justify-center gap-2.5 px-4 py-3.5 text-center"
            >
              <Icon
                className="size-5 shrink-0 text-[#2C4CFD] dark:text-[#7BA0FF]"
                aria-hidden="true"
              />
              <span className="font-sans text-[17px] font-semibold tracking-[-0.01em] text-foreground/90 sm:text-[18.5px]">
                {item.label}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

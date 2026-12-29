"use client"

import * as React from "react"
import Link from "next/link"
import {
  ArrowRightIcon,
  BookOpenIcon,
  ClipboardCheckIcon,
  LayersIcon,
  MapPinIcon,
  PresentationIcon,
  UsersIcon,
} from "lucide-react"

import { CORE_SUBJECTS, ROADMAP_PROJECTS } from "@/lib/site-data"

const COACHING_SUMMARY =
  "자기소개서·면접 코칭과 현직자\u00A0멘토링으로\n직무\u00A0이해도를 높이고 취업\u00A0경쟁력을 강화합니다"

const SUPPORT_TRACK = [
  { icon: PresentationIcon, label: "현직자 강의" },
  { icon: UsersIcon, label: "현직자 프로젝트 멘토링" },
  { icon: ClipboardCheckIcon, label: "현직자 프로젝트 평가" },
] as const

interface RoadmapRowProps {
  badge: React.ReactNode
  title: string
  location?: string
  summary: string
}

function RoadmapRow({ badge, title, location, summary }: RoadmapRowProps) {
  return (
    <li className="relative">
      <div
        tabIndex={0}
        className="group flex w-full items-start gap-2 py-2.5 pr-1 pl-[11px] text-left transition-colors outline-none hover:bg-muted/40 focus-visible:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring sm:gap-4 sm:py-2 sm:pr-3 lg:items-center lg:py-1.5"
      >
        <span
          aria-hidden="true"
          className="relative z-10 mt-2 size-[9px] shrink-0 rounded-full border-2 border-[#7B9BFF] bg-background transition-colors group-hover:border-[#2C4CFD] group-focus-visible:border-[#2C4CFD] lg:mt-0 dark:border-[#6F8BFF]"
        />
        <span className="mt-0.5 ml-0.5 flex w-[46px] shrink-0 items-center font-sans text-[13px] font-semibold text-[#2C4CFD] tabular-nums sm:ml-2 sm:w-[62px] sm:text-[15px] lg:mt-0 dark:text-[#87A8FF]">
          {badge}
        </span>
        <div className="grid min-w-0 flex-1 grid-cols-1 items-center gap-x-6 gap-y-1 lg:grid-cols-[310px_1fr] xl:grid-cols-[345px_1fr]">
          <div className="flex flex-col gap-0.5">
            <span className="font-sans text-[15.5px] leading-snug font-semibold tracking-[-0.02em] break-keep text-foreground transition-colors group-hover:text-[#2C4CFD] group-focus-visible:text-[#2C4CFD] sm:text-[20px] dark:group-hover:text-[#7BA0FF] dark:group-focus-visible:text-[#7BA0FF]">
              {title}
            </span>
            {location && (
              <span className="inline-flex items-center gap-1 text-[12.5px] font-medium text-muted-foreground sm:text-[13.5px]">
                <MapPinIcon className="size-3.5 shrink-0" aria-hidden="true" />
                {location}
              </span>
            )}
          </div>
          <p className="text-[14px] leading-[1.52] break-keep text-muted-foreground transition-all duration-200 sm:text-[15.5px] lg:text-[16px] lg:leading-[1.36] lg:whitespace-pre-line [@media(hover:hover)_and_(pointer:fine)]:lg:translate-x-1 [@media(hover:hover)_and_(pointer:fine)]:lg:opacity-0 [@media(hover:hover)_and_(pointer:fine)]:lg:group-hover:translate-x-0 [@media(hover:hover)_and_(pointer:fine)]:lg:group-hover:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:lg:group-focus-visible:translate-x-0 [@media(hover:hover)_and_(pointer:fine)]:lg:group-focus-visible:opacity-100">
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
      <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:items-start lg:gap-10">
        {/* Left Column: Title + CTA */}
        <div className="flex flex-col items-start gap-5 sm:gap-6 lg:col-span-4">
          <div className="flex items-center gap-2 text-[15px] font-semibold tracking-tight text-muted-foreground sm:text-[17px]">
            <span
              aria-hidden="true"
              className="font-sans font-bold tracking-[-0.15em] text-[#2C4CFD] dark:text-[#6F8BFF]"
            >
              {"///"}
            </span>
            <span>LS ACE Academy 커리큘럼</span>
          </div>

          <h2
            id="core-subjects-heading"
            className="font-sans text-[28px] leading-[1.22] font-bold tracking-[-0.03em] break-keep text-foreground sm:text-[44px] sm:leading-[1.2] lg:text-[clamp(30px,2.7vw,48px)]"
          >
            <span className="xl:whitespace-nowrap">데이터 분석부터</span>
            <br />
            <span className="xl:whitespace-nowrap">
              <span className="text-[#2C4CFD] dark:text-[#6F8BFF]">
                AI Agent
              </span>{" "}
              개발과
            </span>
            <br />
            <span className="xl:whitespace-nowrap">서비스 배포·운영까지</span>
          </h2>

          <Link
            href="/curriculum"
            className="inline-flex items-center gap-2.5 rounded-lg bg-[#2C4CFD] px-5 py-3 font-sans text-[15.5px] font-semibold text-white shadow-[0_8px_20px_rgba(44,76,253,0.24)] transition-all duration-200 hover:bg-[#1F3FE0] hover:shadow-[0_10px_24px_rgba(44,76,253,0.34)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:px-6 sm:py-3.5 sm:text-[17px]"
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
            <div className="flex flex-col gap-1.5 pb-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:pb-2">
              <div className="flex items-center gap-3 sm:gap-3.5">
                <span className="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full bg-[#2C4CFD] text-white shadow-[0_4px_12px_rgba(44,76,253,0.28)]">
                  <BookOpenIcon className="size-4" aria-hidden="true" />
                </span>
                <h3 className="font-sans text-xl font-bold tracking-[-0.02em] break-keep text-foreground sm:text-2xl">
                  정규교과
                </h3>
              </div>
              <span className="inline-flex items-start gap-1.5 pl-[44px] text-sm font-medium break-keep text-muted-foreground sm:items-center sm:pl-0 sm:text-base">
                <MapPinIcon
                  className="mt-0.5 size-4 shrink-0 sm:mt-0"
                  aria-hidden="true"
                />
                <span className="flex flex-wrap items-center gap-x-1.5">
                  <span className="whitespace-nowrap">서울 성수 캠퍼스</span>
                  <span aria-hidden="true" className="hidden sm:inline">
                    ·
                  </span>
                  <span className="whitespace-nowrap">
                    스페이스에이드 성수지점
                  </span>
                </span>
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
            <div className="flex flex-col gap-1.5 pb-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:pb-2">
              <div className="flex items-center gap-3 sm:gap-3.5">
                <span className="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full bg-[#2C4CFD] text-white shadow-[0_4px_12px_rgba(44,76,253,0.28)]">
                  <LayersIcon className="size-4" aria-hidden="true" />
                </span>
                <h3 className="font-sans text-xl font-bold tracking-[-0.02em] break-keep text-foreground sm:text-2xl">
                  팀{"\u00A0"}프로젝트 · 취업{"\u00A0"}코칭
                </h3>
              </div>
              <span className="inline-flex items-start gap-1.5 pl-[44px] text-sm font-medium break-keep text-muted-foreground sm:items-center sm:pl-0 sm:text-base">
                <MapPinIcon
                  className="mt-0.5 size-4 shrink-0 sm:mt-0"
                  aria-hidden="true"
                />
                <span className="flex flex-wrap items-center gap-x-1.5">
                  <span className="whitespace-nowrap">경기 안성 캠퍼스</span>
                  <span aria-hidden="true" className="hidden sm:inline">
                    ·
                  </span>
                  <span className="whitespace-nowrap">
                    LS미래원(LS그룹 연수원)
                  </span>
                </span>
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
                  <span className="text-[10px] font-bold tracking-[0.01em] sm:text-[12.5px]">
                    CAREER
                  </span>
                }
                title={"맞춤형 취업\u00A0코칭"}
                location="서울 성수 캠퍼스"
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
      <div className="grid grid-cols-1 divide-y divide-border overflow-hidden rounded-xl border border-border/80 bg-[#F4F7FC] md:grid-cols-3 md:divide-x md:divide-y-0 dark:border-white/10 dark:bg-[#131826]">
        {SUPPORT_TRACK.map((item) => {
          const Icon = item.icon
          return (
            <div
              key={item.label}
              className="flex items-center justify-center gap-2 px-3 py-3.5 text-center lg:gap-2.5 lg:px-4"
            >
              <Icon
                className="size-4.5 shrink-0 text-[#2C4CFD] lg:size-5 dark:text-[#7BA0FF]"
                aria-hidden="true"
              />
              <span className="font-sans text-[15.5px] font-semibold tracking-[-0.01em] whitespace-nowrap text-foreground/90 md:text-[15px] lg:text-[18.5px]">
                {item.label}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

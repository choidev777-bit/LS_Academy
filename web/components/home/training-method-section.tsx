import Link from "next/link"
import { ArrowUpRightIcon, InfoIcon } from "lucide-react"

import { CORE_SUBJECTS, TRAINING_METHODS } from "@/lib/site-data"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

const HOUR_SEGMENTS = [
  { label: "정규교과", hours: 364, pct: 65, barClass: "bg-chart-1" },
  { label: "팀 프로젝트", hours: 176, pct: 31.4, barClass: "bg-chart-2" },
  { label: "코칭·멘토링", hours: 16, pct: 2.9, barClass: "bg-chart-5" },
  { label: "발대·수료식", hours: 4, pct: 0.7, barClass: "bg-chart-3" },
] as const

export function TrainingMethodSection() {
  return (
    <section
      id="training-method"
      aria-labelledby="training-method-heading"
      className="border-t border-border bg-background text-foreground"
    >
      <div className="mx-auto max-w-[1710px] px-[var(--rail)]">
        {/* Top Platform Bento Header + 560h Composition */}
        <div className="grid grid-cols-1 gap-px bg-border lg:grid-cols-3">
          <div className="flex min-w-0 flex-col justify-between gap-10 bg-background px-[var(--pad)] py-12 lg:col-span-2 lg:py-16">
            <Badge variant="brand">교육 방식 · HOW WE TRAIN</Badge>
            <div className="flex flex-col gap-5">
              <h2 id="training-method-heading" className="type-h2 max-w-[780px]">
                기초 선수교육부터 팀 프로젝트,
                <br className="hidden sm:inline" /> LS 현직자 피드백까지 이어지는
                실무 훈련
              </h2>
              <p className="type-lead max-w-[620px] text-ink-secondary">
                정규교과에서 구축한 데이터 파이프라인과 AI 모델, 서비스 화면을
                두 차례의 팀 프로젝트에 직접 적용하고 현업 관점으로 검증합니다.
              </p>
            </div>
          </div>

          {/* 560h Program Composition Summary Card */}
          <div className="flex min-w-0 flex-col justify-between gap-6 bg-background px-[var(--pad)] py-12 lg:py-16">
            <div className="flex items-center justify-between gap-3">
              <span className="type-mono-tag text-brand-soft">
                TOTAL CURRICULUM
              </span>
              <Badge variant="secondary" className="font-mono tabular-nums">
                1기 · 40명
              </Badge>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-baseline gap-2">
                <span className="font-heading text-5xl font-medium tracking-[-0.03em] tabular-nums">
                  560
                </span>
                <span className="font-mono text-sm text-muted-foreground">
                  HOURS · 전일제 오프라인
                </span>
              </div>
              <p className="type-body-sm text-muted-foreground">
                서울 성수 캠퍼스(380시간)와 경기 안성 LS미래원(180시간)으로
                연계 운영 예정
              </p>
            </div>

            {/* Segmented proportion bar */}
            <div className="flex flex-col gap-3">
              <div
                aria-label="총 560시간 편성 비율"
                className="flex h-2.5 w-full gap-0.5 overflow-hidden rounded-xs bg-muted"
              >
                {HOUR_SEGMENTS.map((seg) => (
                  <div
                    key={seg.label}
                    className={seg.barClass}
                    style={{ width: `${seg.pct}%` }}
                  />
                ))}
              </div>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                {HOUR_SEGMENTS.map((seg) => (
                  <li
                    key={seg.label}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="flex items-center gap-1.5 text-muted-foreground">
                      <span
                        aria-hidden="true"
                        className={`size-2 shrink-0 rounded-full ${seg.barClass}`}
                      />
                      <span>{seg.label}</span>
                    </span>
                    <span className="font-mono font-medium text-foreground tabular-nums">
                      {seg.hours}h
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 3 Training Methods (FeatureCard Bento Cells) */}
          {TRAINING_METHODS.map((method) => (
            <article
              key={method.index}
              className="group relative isolate flex min-w-0 flex-col justify-between gap-6 overflow-hidden bg-background px-[var(--pad)] py-9 sm:py-11"
            >
              <div
                aria-hidden="true"
                className="ls-feature-dots pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div className="flex flex-col gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.04em] text-brand-soft">
                  {method.index}
                </span>
                <h3 className="type-h3">{method.title}</h3>
                <p className="type-body-sm text-muted-foreground">
                  {method.description}
                </p>
              </div>
              <div className="border-t border-border pt-3.5">
                <span className="font-mono text-xs text-subtle-foreground tabular-nums">
                  {method.meta}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Core Subjects (1.4 주요 과목 — 6개) */}
        <div className="border-t border-border">
          <div className="flex flex-col justify-between gap-4 px-[var(--pad)] pt-14 pb-8 sm:flex-row sm:items-end">
            <div className="flex flex-col gap-3">
              <Badge variant="brand">주요 과목 · CORE SUBJECTS</Badge>
              <h2 className="type-h2">
                제조 데이터 분석부터 AI 서비스 배포·운영까지
              </h2>
            </div>
            <Link
              href="/curriculum"
              className="inline-flex w-fit items-center gap-1.5 font-mono text-xs uppercase tracking-[0.05em] text-brand-soft transition-colors hover:text-foreground"
            >
              전체 커리큘럼 상세 보기
              <ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-px border-t border-border bg-border md:grid-cols-2 xl:grid-cols-3">
            {CORE_SUBJECTS.map((subject) => (
              <article
                key={subject.code}
                className="group relative isolate flex min-w-0 flex-col justify-between gap-5 overflow-hidden bg-background px-[var(--pad)] py-8 transition-colors hover:bg-card"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-brand-soft">
                      {subject.code} · {subject.track}
                    </span>
                    <Badge
                      variant="outline"
                      className="font-mono tabular-nums"
                    >
                      {subject.hours}
                    </Badge>
                  </div>
                  <h3 className="font-heading text-lg font-medium leading-snug tracking-[-0.015em] text-foreground sm:text-xl">
                    {subject.title}
                  </h3>
                  <p className="type-body-sm text-muted-foreground">
                    {subject.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Transparent Pre-launch Confirmation Note (docs 1.4) */}
          <div className="border-t border-border px-[var(--pad)] py-6">
            <Alert variant="notice">
              <InfoIcon />
              <AlertTitle>운영 안내 및 게시 전 확인 사항</AlertTitle>
              <AlertDescription>
                정규교과는 <strong>서울 성수 캠퍼스</strong>에서, 프로젝트는{" "}
                <strong>LS미래원(경기 안성)</strong>에서 진행됩니다. 선수교육의
                세부 일정과 운영 방식, 확정 교·강사 및 현직자 멘토 배정은 승인된
                일정·명단을 기준으로 공개합니다.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    </section>
  )
}

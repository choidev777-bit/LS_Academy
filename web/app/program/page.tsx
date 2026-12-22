import type { Metadata } from "next"
import { ArrowUpRight, CalendarDays, Users, Clock3 } from "lucide-react"
import {
  COHORT_SUMMARY,
  CURRENT_RECRUITMENT_STATUS,
  PROGRAM_SPECS,
  RECRUITMENT_LINKS,
  RECRUITMENT_STATES,
  SELECTION_STEPS,
} from "@/lib/site-data"
import { Button } from "@/components/ui/button"
import { ActionButton } from "@/components/site/action-button"
import { SectionDivider } from "@/components/site/section-divider"
import { Hero, Section } from "@/components/academy/layout"
import styles from "@/components/academy/academy.module.css"
import { Campuses } from "./campuses"

export const metadata: Metadata = {
  title: "과정안내",
  description:
    "LS ACE 아카데미 1기 모집 일정, 교육 장소(서울 성수 캠퍼스·LS미래원), 선발 절차 안내",
}

const stepDetails = [
  "지원 동기와 훈련 참여 계획을 작성해 제출합니다.",
  "지원 동기와 참여 의지, 관련 전공이나 프로젝트 경험을 검토합니다.",
  "서류 합격자는 온라인으로 30분간 논리·수리와 Python·데이터 기초 역량을 확인합니다.",
  "블라인드 면접으로 학습 의지와 취업 목표, 과정 적합도를 확인합니다.",
  "합산 점수에 따라 선발합니다. 합격 확인 방법은 모집 공고에서 안내합니다.",
  "개강 전 2주간 Python 기초 문법, 기초 통계와 제조업 용어를 배울 예정입니다.",
] as const

const facts = [
  { icon: CalendarDays, label: "교육 기간", value: COHORT_SUMMARY.period },
  { icon: Users, label: "모집 정원", value: COHORT_SUMMARY.capacity },
  { icon: Clock3, label: "수업 시간", value: "평일 09:00~18:00" },
] as const

const TOP_FACT_LABELS = new Set([
  "교육 과정명",
  "기수 · 정원",
  "교육 기간",
  "수업 시간 · 방식",
])

export default function ProgramPage() {
  const status = CURRENT_RECRUITMENT_STATUS
  const state = RECRUITMENT_STATES[status]
  const url =
    status === "open"
      ? RECRUITMENT_LINKS.applicationUrl
      : status === "result"
        ? RECRUITMENT_LINKS.resultNoticeUrl
        : ""
  const overviewSpecs = PROGRAM_SPECS.filter(
    (item) => !TOP_FACT_LABELS.has(item.label)
  )

  return (
    <>
      <Hero
        label="과정안내"
        title={
          <>
            LS ACE 아카데미
            <br />
            1기 모집
          </>
        }
        visual={<Campuses />}
      >
        {url && <ActionButton label={state.ctaLabel} href={url} external />}
      </Hero>

      <div className={styles.frame}>
        <dl className="grid divide-y divide-border border-y border-border bg-card px-[var(--pad)] sm:grid-cols-[1.5fr_1fr_1.2fr] sm:divide-x sm:divide-y-0 sm:px-0">
          {facts.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex flex-wrap items-center justify-between gap-2 py-5 sm:block sm:px-[var(--pad)] sm:py-9"
            >
              <dt className="flex items-center gap-2 text-sm text-ink-secondary">
                <Icon size={17} aria-hidden />
                {label}
              </dt>
              <dd className="font-heading text-lg font-semibold tracking-tight tabular-nums sm:mt-3 lg:text-[clamp(21px,2.05vw,34px)]">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <Section id="overview" kicker="01" title="교육 환경과 운영 방식">
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className="mb-2 text-lg font-semibold">K-디지털 트레이닝</p>
            <p className="type-body text-muted-foreground tabular-nums">
              전일제 오프라인 교육 · 총 {COHORT_SUMMARY.totalHours}
            </p>
          </div>
          <dl className="divide-y divide-border border-y border-border">
            {overviewSpecs.map((item) => (
              <div
                key={item.label}
                className="grid gap-2 py-5 sm:grid-cols-[150px_1fr]"
              >
                <dt className="font-medium text-foreground">{item.label}</dt>
                <dd className="leading-relaxed text-muted-foreground">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <SectionDivider />

      <Section id="selection" kicker="02" title="지원 대상과 선발 절차">
        <p className="mb-10 max-w-2xl leading-relaxed text-muted-foreground">
          <strong className="font-semibold text-foreground">
            전공과 관계없이 지원할 수 있습니다.
          </strong>{" "}
          최종 선발 과정에서 국민내일배움카드 사용 가능 여부를 확인합니다. 세부
          지원 자격과 제출 서류는 1기 공식 모집 공고를 확인해 주세요.
        </p>

        <ol className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {SELECTION_STEPS.map((step, i) => (
            <li
              key={step.code}
              className="flex flex-col gap-2.5 bg-card p-6 sm:p-7"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-brand-soft tabular-nums">
                  {step.code}
                </span>
                {step.meta && (
                  <span className="font-mono text-xs text-subtle-foreground">
                    {step.meta}
                  </span>
                )}
              </div>
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                {step.title}
              </h3>
              <p className="type-body-sm text-muted-foreground">
                {stepDetails[i]}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border border-border bg-card p-6">
          <div>
            <h3 className="mb-1 font-semibold">모집·지원 문의</h3>
            <p className="type-body text-muted-foreground">
              {RECRUITMENT_LINKS.inquiryUrl
                ? "지원 자격, 국민내일배움카드, 선발 절차를 문의하세요."
                : "문의 채널은 공식 모집 공고에서 확인해 주세요."}
            </p>
          </div>
          {RECRUITMENT_LINKS.inquiryUrl && (
            <Button
              variant="outline"
              nativeButton={false}
              render={
                <a
                  href={RECRUITMENT_LINKS.inquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              모집·지원 문의
              <ArrowUpRight data-icon="inline-end" aria-hidden />
            </Button>
          )}
        </div>
      </Section>

      <SectionDivider tone="footer" />
    </>
  )
}

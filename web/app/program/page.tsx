import type { Metadata } from "next"
import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  MapPin,
  Users,
} from "lucide-react"
import {
  COHORT_SUMMARY,
  CURRENT_RECRUITMENT_STATUS,
  PROGRAM_CAMPUSES,
  PROGRAM_ELIGIBILITY_ITEMS,
  PROGRAM_OPERATION_ITEMS,
  RECRUITMENT_LINKS,
  RECRUITMENT_STATES,
  SELECTION_STEPS,
} from "@/lib/site-data"
import { ActionButton } from "@/components/site/action-button"
import { Hero, Section } from "@/components/academy/layout"
import styles from "@/components/academy/academy.module.css"
import { Campuses } from "./campuses"

export const metadata: Metadata = {
  title: "과정안내",
  description:
    "LS ACE Academy 1기 모집 일정 · 교육 장소(서울 성수 캠퍼스·LS미래원) · 모집 절차 안내",
}

const facts = [
  { icon: CalendarDays, label: "교육 기간", value: COHORT_SUMMARY.period },
  { icon: Users, label: "모집 정원", value: COHORT_SUMMARY.capacity },
  { icon: Clock3, label: "수업 시간", value: "평일 09:00~18:00" },
] as const

export default function ProgramPage() {
  const status = CURRENT_RECRUITMENT_STATUS
  const state = RECRUITMENT_STATES[status]
  const url =
    status === "open"
      ? RECRUITMENT_LINKS.applicationUrl
      : status === "result"
        ? RECRUITMENT_LINKS.resultNoticeUrl
        : ""

  return (
    <>
      <Hero
        label="과정안내"
        title={
          <>
            LS ACE Academy
            <br />
            1기 모집
          </>
        }
        visual={<Campuses />}
      >
        {url && <ActionButton label={state.ctaLabel} href={url} external />}
      </Hero>

      <div className={styles.frame}>
        <dl className="grid divide-y divide-border border-y border-border bg-card px-[var(--pad)] lg:grid-cols-[1.6fr_0.85fr_1.2fr] lg:divide-x lg:divide-y-0 lg:px-0">
          {facts.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex flex-col gap-1.5 py-4 sm:py-5 lg:block lg:px-[var(--pad)] lg:py-9"
            >
              <dt className="flex items-center gap-2 text-[15px] text-ink-secondary sm:text-[17px] lg:text-[19px]">
                <Icon size={18} className="shrink-0 sm:size-5" aria-hidden />
                {label}
              </dt>
              <dd className="font-heading text-[20px] font-semibold tracking-tight whitespace-nowrap tabular-nums sm:text-2xl lg:mt-3 lg:text-[clamp(24px,2.2vw,42px)]">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <Section id="places" kicker="01" title="교육 장소">
        <div className="grid gap-5 lg:grid-cols-2">
          {PROGRAM_CAMPUSES.map((campus) => {
            const isMiraewon = campus.id === "miraewon"
            return (
              <article
                key={campus.id}
                className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border p-5 sm:p-8 lg:p-10 ${
                  isMiraewon
                    ? "border-[#4D7BFF]/55 bg-gradient-to-br from-[#0F3388]/70 via-[#091A45]/90 to-card shadow-[0_0_42px_-16px_rgba(44,76,253,0.55)]"
                    : "border-border bg-card"
                }`}
              >
                {/* Luminous top edge hairline + ambient cobalt glow */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${
                    isMiraewon ? "via-[#7AA6FF]" : "via-primary/75"
                  } to-transparent`}
                />
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-24 -right-24 size-72 rounded-full blur-3xl ${
                    isMiraewon ? "bg-[#2C4CFD]/30" : "bg-primary/14"
                  }`}
                />

                {/* Top Header: Campus Name & Address (left) + Role Pill (right) */}
                <div className="relative flex flex-wrap items-start justify-between gap-3 sm:gap-4">
                  <div className="flex flex-col gap-2 sm:gap-2.5">
                    <h3 className="font-sans text-[28px] leading-[1.15] font-bold tracking-[-0.035em] text-foreground sm:text-[36px] lg:text-[42px]">
                      {campus.name}
                    </h3>
                    <p
                      className={`inline-flex items-start gap-1.5 text-[15px] leading-snug sm:text-[17px] lg:text-[18px] ${
                        isMiraewon ? "text-[#C8DCFF]" : "text-muted-foreground"
                      }`}
                    >
                      <MapPin
                        className="mt-0.5 size-4 shrink-0 text-[#87A8FF] sm:mt-1 sm:size-4.5"
                        aria-hidden="true"
                      />
                      <span>{campus.venue}</span>
                    </p>
                  </div>

                  <span
                    className={`inline-flex shrink-0 items-center rounded-full border px-3.5 py-1 text-[13.5px] font-semibold tracking-[-0.01em] sm:px-4 sm:py-1.5 sm:text-[15px] ${
                      isMiraewon
                        ? "border-[#7AA6FF]/60 bg-[#2C4CFD] text-white shadow-[0_4px_16px_rgba(44,76,253,0.45)]"
                        : "border-primary/45 bg-primary/18 text-[#B5D2FF]"
                    }`}
                  >
                    {campus.category}
                  </span>
                </div>

                {/* Bottom 2-Column Recessed Stat Tiles */}
                <dl className="relative mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:gap-3">
                  {campus.rows.map((row) => (
                    <div
                      key={row.label}
                      className={`flex flex-col gap-1 rounded-xl border px-3.5 py-3.5 sm:gap-1.5 sm:px-5 sm:py-4 lg:px-6 lg:py-5 ${
                        isMiraewon
                          ? "border-[#5E86FF]/35 bg-[#050E24]/70"
                          : "border-border/80 bg-background/65"
                      }`}
                    >
                      <dt
                        className={`text-[13.5px] font-medium whitespace-nowrap sm:text-base lg:text-[17px] ${
                          isMiraewon
                            ? "text-[#BDD4FF]"
                            : "text-muted-foreground"
                        }`}
                      >
                        {row.label}
                      </dt>
                      <dd className="font-heading text-[21px] font-bold tracking-[-0.025em] whitespace-nowrap text-foreground tabular-nums sm:text-[26px] lg:text-[32px]">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            )
          })}
        </div>
      </Section>

      <Section id="overview" kicker="02" title="운영 방식">
        <ul className="grid gap-px border border-border bg-border md:grid-cols-3">
          {PROGRAM_OPERATION_ITEMS.map((item) => (
            <li
              key={item.title}
              className="flex flex-col gap-2.5 bg-card p-5 sm:gap-3 sm:p-8 lg:p-10"
            >
              <h3 className="text-xl font-semibold tracking-[-0.025em] text-foreground sm:text-2xl lg:text-[28px]">
                {item.title}
              </h3>
              <p className="type-body text-muted-foreground sm:whitespace-pre-line lg:text-[20px]">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="selection" kicker="03" title="교육생 모집 안내">
        <p className="mb-8 max-w-4xl text-[16px] leading-relaxed break-keep text-ink-secondary sm:mb-10 sm:text-[22px]">
          제조 AI 분야 취업 희망자
          <br />
          전공과 관계없이 지원 가능
        </p>

        {/* 지원 대상 */}
        <div className="mb-10 flex flex-col gap-4 sm:mb-12 sm:gap-5">
          <h3 className="text-[20px] font-bold tracking-[-0.025em] text-foreground sm:text-[26px]">
            지원 대상
          </h3>
          <ul className="grid gap-px border border-border bg-border md:grid-cols-3">
            {PROGRAM_ELIGIBILITY_ITEMS.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 bg-card p-5 sm:items-center sm:gap-3.5 sm:p-6 lg:p-7"
              >
                <CheckCircle2
                  className="mt-0.5 size-5 shrink-0 text-[#87A8FF] sm:mt-0 sm:size-5.5"
                  aria-hidden="true"
                />
                <span className="text-[16px] leading-snug font-medium break-keep text-foreground sm:text-[18px] lg:text-[19px]">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* 모집 절차 */}
        <div className="flex flex-col gap-4 sm:gap-5">
          <h3 className="text-[20px] font-bold tracking-[-0.025em] text-foreground sm:text-[26px]">
            모집 절차
          </h3>
          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6 xl:grid-cols-6 xl:gap-5">
          {SELECTION_STEPS.map((step, index) => {
            const isLast = index === SELECTION_STEPS.length - 1
            const showSmRightArrow = !isLast && index % 2 === 0
            const showLgRightArrow = !isLast && index % 3 !== 2
            return (
              <li
                key={step.code}
                className={`relative flex min-h-[88px] flex-col justify-center gap-1.5 rounded-xl border px-5 py-4 sm:min-h-[136px] sm:justify-between sm:gap-0 sm:p-7 xl:min-h-[164px] xl:px-5 xl:py-7 ${
                  isLast
                    ? "border-primary/60 bg-gradient-to-b from-primary/20 to-card shadow-[0_0_28px_-12px_rgba(44,76,253,0.65)]"
                    : "border-border bg-card"
                }`}
              >
                <span
                  className={`font-sans text-[13px] font-bold tracking-[0.06em] uppercase tabular-nums sm:text-[15px] ${
                    isLast ? "text-[#CFE4FF]" : "text-[#9FC7FF]"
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
        </div>
      </Section>
    </>
  )
}

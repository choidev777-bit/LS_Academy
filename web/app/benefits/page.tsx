import * as React from "react"
import { pageMetadata } from "@/lib/seo"
import {
  BookOpen,
  Coffee,
  FileText,
  Handshake,
  MessagesSquare,
  Mic,
  MirrorRound,
} from "lucide-react"
import {
  BENEFIT_FEATURED_RECRUITMENT,
  BENEFIT_HIGHLIGHTS,
  BENEFITS_PROGRAMS,
  CAREER_PREP_ITEMS,
  POST_GRAD_SUPPORT_ITEMS,
} from "@/lib/site-data"
import { Hero, Photo, Section } from "@/components/academy/layout"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item"

export const metadata = pageMetadata(
  "/benefits",
  "교육 혜택·장학금·취업 지원",
  "LS ACE Academy의 장학금과 LS미래원 숙식 지원, LS그룹 현직자 멘토링, 우수 훈련생 대상 채용 서류 전형 가산점 혜택을 확인하세요."
)

const BENEFIT_ICONS = [BookOpen, Coffee, Mic] as const
const CAREER_ICONS = [FileText, MessagesSquare, MirrorRound, Handshake] as const

const mentoringStages = [
  {
    code: "01",
    title: "프로젝트 기획",
    text: "현업\u00A0요구사항과 업무\u00A0프로세스를 분석하고\n멘토와 함께 문제\u00A0정의 및 해결\u00A0방향을 설정합니다",
  },
  {
    code: "02",
    title: "중간 점검 및 고도화",
    text: "AI\u00A0서비스의 구현\u00A0과정과 기술적\u00A0문제를 점검하고\n멘토의 피드백을 반영해 서비스\u00A0완성도를 높입니다",
  },
  {
    code: "03",
    title: "최종 발표 및 평가",
    text: "완성한 AI\u00A0서비스를 직접 발표하고 시연하며\n현직자로부터 완성도와 업무\u00A0개선\u00A0효과를 평가받습니다",
  },
] as const

export default function BenefitsPage() {
  const mentoring = BENEFITS_PROGRAMS[3]
  return (
    <>
      <Hero
        label="교육혜택"
        title={
          <>
            실무 역량 강화부터
            <br />
            취업 지원까지
          </>
        }
        description={
          <>
            LS그룹{"\u00A0"}현직자의 강의와 멘토링으로
            실무{"\u00A0"}역량을{"\u00A0"}높이고
            <br className="hidden sm:block" /> 장학·채용 혜택과
            면접{"\u00A0"}특강으로 취업{"\u00A0"}경쟁력을{"\u00A0"}키웁니다
          </>
        }
        visual={<Photo name="mentor" />}
      />

      {/* 01 · 핵심 교육 혜택 */}
      <Section id="highlights" kicker="01" title="교육 혜택">
        <div className="flex flex-col gap-4 sm:gap-5">
          {/* 상단 강조 카드: 서류 전형 가산점 */}
          <article className="relative overflow-hidden rounded-2xl border border-primary/45 bg-gradient-to-br from-primary/14 via-card to-card p-6 shadow-[0_0_40px_-18px_rgba(44,76,253,0.45)] sm:p-8 lg:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/85 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-primary/18 blur-3xl"
            />

            <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
              <div className="flex flex-col gap-3 sm:gap-4">
                <span className="inline-flex w-fit items-center rounded-full border border-primary/45 bg-primary/15 px-3.5 py-1 text-[13.5px] font-semibold text-primary sm:text-[15px] dark:text-[#B5D2FF]">
                  {BENEFIT_FEATURED_RECRUITMENT.category}
                </span>
                <h3 className="font-sans text-[26px] leading-tight font-bold tracking-[-0.03em] break-keep text-foreground sm:text-[34px] lg:text-[38px]">
                  {BENEFIT_FEATURED_RECRUITMENT.title}
                </h3>
                <p className="text-[16px] leading-relaxed font-medium break-keep text-ink-secondary sm:text-[19px] lg:text-[21px]">
                  {BENEFIT_FEATURED_RECRUITMENT.subtitle}
                </p>
              </div>

              <ul
                aria-label="서류전형 가산점 적용 LS그룹 계열사"
                className="flex flex-wrap gap-2 sm:gap-2.5 lg:max-w-[540px] lg:justify-end"
              >
                {BENEFIT_FEATURED_RECRUITMENT.companies.map((company) => (
                  <li
                    key={company}
                    className="inline-flex items-center rounded-lg border border-primary/35 bg-background/75 px-3.5 py-2 font-sans text-[15px] font-semibold tracking-[-0.015em] text-foreground sm:px-4 sm:py-2.5 sm:text-[17px] dark:border-[#5E86FF]/40 dark:bg-[#0B1736]/80 dark:text-[#E6F0FF]"
                  >
                    {company}
                  </li>
                ))}
              </ul>
            </div>

            <p className="relative mt-5 border-t border-border/70 pt-4 text-[13.5px] leading-relaxed break-keep text-muted-foreground sm:mt-6 sm:pt-5 sm:text-[15px]">
              {BENEFIT_FEATURED_RECRUITMENT.note}
            </p>
          </article>

          {/* 하단 3칸 교육 혜택 카드 */}
          <ul className="grid gap-4 md:grid-cols-3 md:gap-5">
            {BENEFIT_HIGHLIGHTS.map((item) => (
              <li
                key={item.title}
                className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-5 sm:p-7 lg:p-8"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9FC7FF]/55 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 size-44 rounded-full bg-[#9FC7FF]/8 blur-3xl"
                />
                <div className="relative flex flex-col gap-3 sm:gap-4">
                  <span className="inline-flex w-fit items-center rounded-full border border-primary/35 bg-primary/12 px-3 py-0.5 text-[13.5px] font-semibold text-primary sm:px-3.5 sm:py-1 sm:text-[14.5px] dark:text-[#9FC7FF]">
                    {item.category}
                  </span>
                  <h3 className="font-sans text-[24px] leading-tight font-bold tracking-[-0.03em] break-keep text-foreground sm:text-[28px] xl:text-[32px]">
                    {item.title}
                  </h3>
                </div>
                <p className="relative mt-3.5 text-[15px] leading-[1.6] break-keep whitespace-pre-line text-muted-foreground sm:mt-5 sm:text-[17.5px] xl:text-[18.5px]">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 02 · LS그룹 현직자와 함께하는 교육 + 팀 프로젝트 멘토링 */}
      <Section
        id="programs"
        kicker="02"
        title={"LS그룹\u00A0현직자와 함께하는\u00A0교육"}
      >
        <ItemGroup className="gap-0 border-y border-border">
          {BENEFITS_PROGRAMS.slice(0, 3).map((item, idx) => {
            const Icon = BENEFIT_ICONS[idx]
            return (
              <React.Fragment key={item.code}>
                <Item className="flex-nowrap items-start gap-3.5 rounded-none px-0 py-5 sm:items-center sm:gap-5 sm:px-4 sm:py-7">
                  <ItemMedia
                    variant="icon"
                    className="size-10 rounded-lg border border-[#5E86FF]/45 bg-[#122048]/85 text-[#DCEBFF] sm:size-12 sm:rounded-xl"
                  >
                    <Icon className="size-5 sm:size-6" />
                  </ItemMedia>
                  <ItemContent className="min-w-0 gap-1 sm:gap-1.5">
                    <ItemTitle className="line-clamp-none flex-wrap text-[18px] font-bold tracking-tight break-keep text-foreground sm:text-2xl">
                      <span className="mr-2 font-sans text-xs font-bold text-[#87A8FF] tabular-nums sm:hidden">
                        {item.code}
                      </span>
                      <span>{item.title}</span>
                    </ItemTitle>
                    <ItemDescription className="line-clamp-none text-[14.5px] leading-relaxed break-keep text-muted-foreground sm:text-[18.5px] sm:whitespace-pre-line">
                      {item.description}
                    </ItemDescription>
                  </ItemContent>
                  <ItemActions className="hidden sm:flex">
                    <span className="font-sans text-base font-bold text-[#87A8FF] tabular-nums">
                      {item.code}
                    </span>
                  </ItemActions>
                </Item>
                {idx < 2 && <ItemSeparator className="my-0" />}
              </React.Fragment>
            )
          })}
        </ItemGroup>

        {/* 팀 프로젝트 멘토링 하위 블록 */}
        <div className="mt-10 pt-2 sm:mt-12">
          <div className="mb-5 flex flex-col gap-2 sm:mb-6">
            <h3 className="text-[22px] font-bold tracking-[-0.025em] text-foreground sm:text-[32px]">
              {mentoring.title}
            </h3>
            <p className="type-lead break-keep text-muted-foreground sm:whitespace-pre-line">
              {mentoring.description}
            </p>
          </div>
          <ol className="grid gap-px border border-border bg-border lg:grid-cols-3">
            {mentoringStages.map((stage) => (
              <li
                key={stage.code}
                className="flex flex-col gap-2.5 bg-card p-5 sm:gap-3 sm:p-8"
              >
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <span className="inline-flex items-center rounded-md border border-[#5E86FF]/45 bg-[#122048]/85 px-2.5 py-0.5 font-sans text-[13.5px] font-bold tracking-[0.04em] text-[#DCEBFF] tabular-nums sm:text-[15px]">
                    {stage.code}
                  </span>
                  <h4 className="text-[19px] font-semibold tracking-tight text-foreground sm:text-2xl">
                    {stage.title}
                  </h4>
                </div>
                <p className="type-body text-muted-foreground sm:whitespace-pre-line">
                  {stage.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* 03 · 수료 후에도 이어지는 취업 지원 */}
      <Section
        id="post-grad"
        kicker="03"
        title={"수료\u00A0후에도 이어지는 취업\u00A0지원"}
      >
        <div className="grid gap-5 md:grid-cols-2">
          {POST_GRAD_SUPPORT_ITEMS.map((item, index) => (
            <article
              key={item.title}
              className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-5 sm:p-9 lg:p-10"
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${
                  index === 0 ? "via-primary/80" : "via-[#9FC7FF]/65"
                } to-transparent`}
              />
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -top-24 -right-24 size-56 rounded-full blur-3xl ${
                  index === 0 ? "bg-primary/15" : "bg-[#9FC7FF]/10"
                }`}
              />
              <div className="relative flex flex-col gap-3 sm:gap-4">
                <span className="inline-flex w-fit items-center rounded-full border border-primary/35 bg-primary/12 px-3 py-0.5 text-[13.5px] font-semibold text-[#9FC7FF] sm:px-3.5 sm:py-1 sm:text-[15px]">
                  {item.category}
                </span>
                <h3 className="font-sans text-[22px] leading-snug font-bold tracking-[-0.03em] break-keep text-foreground sm:text-[34px]">
                  {item.title}
                </h3>
              </div>
              <p className="type-body relative mt-3.5 text-muted-foreground sm:mt-5 sm:whitespace-pre-line sm:text-[20px]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </Section>

      {/* 04 · 취업 멘토링 프로그램 (4단계 · @shadcn/item 리스트) */}
      <Section
        id="career-prep"
        kicker="04"
        title={"취업\u00A0멘토링 프로그램"}
      >
        <p className="mb-7 max-w-4xl text-[16px] leading-relaxed break-keep text-ink-secondary sm:mb-10 sm:text-[22px]">
          지원{"\u00A0"}서류 작성부터 실전{"\u00A0"}면접까지
          <br />
          취업{"\u00A0"}경쟁력 강화를 위한 단계별{"\u00A0"}맞춤형{"\u00A0"}코칭
        </p>
        <ItemGroup className="gap-0 border-y border-border">
          {CAREER_PREP_ITEMS.map((item, idx) => {
            const Icon = CAREER_ICONS[idx]
            return (
              <React.Fragment key={item.code}>
                <Item className="flex-nowrap items-start gap-3.5 rounded-none px-0 py-5 sm:items-center sm:gap-5 sm:px-4 sm:py-7">
                  <ItemMedia
                    variant="icon"
                    className="size-10 rounded-lg border border-[#5E86FF]/45 bg-[#122048]/85 text-[#DCEBFF] sm:size-12 sm:rounded-xl"
                  >
                    <Icon className="size-5 sm:size-6" />
                  </ItemMedia>
                  <ItemContent className="min-w-0 gap-1 sm:gap-1.5">
                    <ItemTitle className="line-clamp-none flex-wrap text-[18px] font-bold tracking-tight break-keep text-foreground sm:text-2xl">
                      <span className="mr-2 font-sans text-xs font-bold text-[#87A8FF] tabular-nums sm:hidden">
                        {item.code}
                      </span>
                      <span>{item.title}</span>
                    </ItemTitle>
                    <ItemDescription className="line-clamp-none text-[14.5px] leading-relaxed break-keep text-muted-foreground sm:text-[18.5px] sm:whitespace-pre-line">
                      {item.description}
                    </ItemDescription>
                  </ItemContent>
                  <ItemActions className="hidden sm:flex">
                    <span className="font-sans text-base font-bold text-[#87A8FF] tabular-nums">
                      {item.code}
                    </span>
                  </ItemActions>
                </Item>
                {idx < CAREER_PREP_ITEMS.length - 1 && (
                  <ItemSeparator className="my-0" />
                )}
              </React.Fragment>
            )
          })}
        </ItemGroup>
      </Section>
    </>
  )
}

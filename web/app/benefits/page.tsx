import * as React from "react"
import type { Metadata } from "next"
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

export const metadata: Metadata = {
  title: "교육혜택",
  description:
    "LS ACE Academy 서류 가산점·장학금·LS미래원 숙식·LS 현직자 교육·공채 면접 특강 및 취업 멘토링 안내",
}

const BENEFIT_ICONS = [BookOpen, Coffee, Mic] as const
const CAREER_ICONS = [FileText, MessagesSquare, MirrorRound, Handshake] as const

const mentoringStages = [
  {
    code: "01",
    title: "기획",
    text: "현장 사용자가 반복하는 업무를 분석해\n해결할 문제와 목표를 현직자와 함께 정의합니다",
  },
  {
    code: "02",
    title: "중간 점검",
    text: "구현 중인 기능을 점검하고\n현장 데이터의 제약과 서비스 사용성을 검토합니다",
  },
  {
    code: "03",
    title: "현직자 평가",
    text: "최종 결과물을 시연하고\n모델 성능과 업무 개선 효과를 평가받습니다",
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
            교육부터 취업까지
            <br />
            LS와 함께합니다
          </>
        }
        description={
          <>
            장학·채용 혜택과 LS 현직자 교육부터
            <br />
            공채 면접 특강과 취업 멘토링까지 함께 지원합니다
          </>
        }
        visual={<Photo name="mentor" />}
      />

      {/* 01 · 핵심 교육 혜택 */}
      <Section id="highlights" kicker="01" title="교육 혜택">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFIT_HIGHLIGHTS.map((item, index) => (
            <li
              key={item.title}
              className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-7 sm:p-8"
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${
                  index === 0 ? "via-primary/80" : "via-[#9FC7FF]/55"
                } to-transparent`}
              />
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -top-20 -right-20 size-44 rounded-full blur-3xl ${
                  index === 0 ? "bg-primary/15" : "bg-[#9FC7FF]/8"
                }`}
              />
              <div className="relative flex flex-col gap-4">
                <span className="inline-flex w-fit items-center rounded-full border border-primary/35 bg-primary/12 px-3.5 py-1 text-[14.5px] font-semibold text-[#9FC7FF]">
                  {item.category}
                </span>
                <h3 className="font-sans text-[30px] leading-tight font-bold tracking-[-0.03em] break-keep text-foreground sm:text-[34px] xl:text-[36px]">
                  {item.title}
                </h3>
              </div>
              <p className="type-body relative mt-5 whitespace-pre-line text-muted-foreground">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      {/* 02 · LS 현직자와 함께하는 교육 + 팀 프로젝트 멘토링 */}
      <Section id="programs" kicker="02" title="LS 현직자와 함께하는 교육">
        <ItemGroup className="gap-0 border-y border-border">
          {BENEFITS_PROGRAMS.slice(0, 3).map((item, idx) => {
            const Icon = BENEFIT_ICONS[idx]
            return (
              <React.Fragment key={item.code}>
                <Item className="gap-5 rounded-none px-2 py-6 sm:px-4 sm:py-7">
                  <ItemMedia
                    variant="icon"
                    className="size-12 rounded-xl border border-[#5E86FF]/45 bg-[#122048]/85 text-[#DCEBFF]"
                  >
                    <Icon className="size-6" />
                  </ItemMedia>
                  <ItemContent className="gap-1.5">
                    <ItemTitle className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                      {item.title}
                    </ItemTitle>
                    <ItemDescription className="line-clamp-none text-[17px] leading-relaxed text-muted-foreground sm:text-[18.5px]">
                      {item.description.replace(/\n/g, " ")}
                    </ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <span className="font-mono text-base font-bold text-[#87A8FF] tabular-nums">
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
        <div className="mt-12 pt-2">
          <div className="mb-6 flex flex-col gap-2">
            <h3 className="text-[26px] font-bold tracking-[-0.025em] text-foreground sm:text-[32px]">
              {mentoring.title}
            </h3>
            <p className="type-lead text-muted-foreground">
              {mentoring.description}
            </p>
          </div>
          <ol className="grid gap-px border border-border bg-border lg:grid-cols-3">
            {mentoringStages.map((stage) => (
              <li
                key={stage.code}
                className="flex flex-col gap-3 bg-card p-7 sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center rounded-md border border-[#5E86FF]/45 bg-[#122048]/85 px-2.5 py-0.5 font-mono text-[15px] font-bold tracking-[0.04em] text-[#DCEBFF] tabular-nums">
                    {stage.code}
                  </span>
                  <h4 className="text-[22px] font-semibold tracking-tight text-foreground sm:text-2xl">
                    {stage.title}
                  </h4>
                </div>
                <p className="type-body whitespace-pre-line text-muted-foreground">
                  {stage.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* 03 · 수료 후 취업 지원 */}
      <Section id="post-grad" kicker="03" title="수료 후 취업 지원">
        <div className="grid gap-5 md:grid-cols-2">
          {POST_GRAD_SUPPORT_ITEMS.map((item, index) => (
            <article
              key={item.title}
              className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-7 sm:p-9 lg:p-10"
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
              <div className="relative flex flex-col gap-4">
                <span className="inline-flex w-fit items-center rounded-full border border-primary/35 bg-primary/12 px-3.5 py-1 text-[15px] font-semibold text-[#9FC7FF]">
                  {item.category}
                </span>
                <h3 className="font-sans text-[26px] leading-snug font-bold tracking-[-0.03em] break-keep text-foreground sm:text-[34px]">
                  {item.title}
                </h3>
              </div>
              <p className="type-body relative mt-5 whitespace-pre-line text-muted-foreground sm:text-[20px]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </Section>

      {/* 04 · 취업 멘토링 프로그램 (4단계 · @shadcn/item 리스트) */}
      <Section id="career-prep" kicker="04" title="취업 멘토링 프로그램">
        <ItemGroup className="gap-0 border-y border-border">
          {CAREER_PREP_ITEMS.map((item, idx) => {
            const Icon = CAREER_ICONS[idx]
            return (
              <React.Fragment key={item.code}>
                <Item className="gap-5 rounded-none px-2 py-6 sm:px-4 sm:py-7">
                  <ItemMedia
                    variant="icon"
                    className="size-12 rounded-xl border border-[#5E86FF]/45 bg-[#122048]/85 text-[#DCEBFF]"
                  >
                    <Icon className="size-6" />
                  </ItemMedia>
                  <ItemContent className="gap-1.5">
                    <ItemTitle className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                      {item.title}
                    </ItemTitle>
                    <ItemDescription className="line-clamp-none text-[17px] leading-relaxed text-muted-foreground sm:text-[18.5px]">
                      {item.description.replace(/\n/g, " ")}
                    </ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <span className="font-mono text-base font-bold text-[#87A8FF] tabular-nums">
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

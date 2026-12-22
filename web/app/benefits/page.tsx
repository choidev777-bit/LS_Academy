import type { Metadata } from "next"
import { BENEFITS_PROGRAMS } from "@/lib/site-data"
import { SectionDivider } from "@/components/site/section-divider"
import { Hero, Photo, Section } from "@/components/academy/layout"

export const metadata: Metadata = {
  title: "교육혜택",
  description:
    "LS 현직자 참여 강의, 원데이 커피챗, 현직자 특강 및 팀 프로젝트 멘토링 안내",
}

const mentoringStages = [
  {
    code: "01",
    title: "기획",
    text: "현장 사용자가 반복하는 업무를 분석해 해결할 문제와 목표를 현직자와 함께 정의합니다.",
  },
  {
    code: "02",
    title: "중간 점검",
    text: "구현 중인 기능을 점검하고, 현장 데이터의 제약과 서비스 사용성을 검토합니다.",
  },
  {
    code: "03",
    title: "결과 발표",
    text: "최종 결과물을 시연하고 모델 성능과 업무 개선 효과에 대한 현직자 피드백을 받습니다.",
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
            LS 현직자와 함께
            <br />
            배우는 제조 AI
          </>
        }
        description={
          <>
            수업에서 제조 현장의 사례를 듣고, 커피챗에서 직무를 묻고,
            프로젝트에서 직접 만든 서비스에 피드백을 받습니다.
          </>
        }
        visual={<Photo name="mentor" />}
      />
      <SectionDivider />
      <Section
        id="programs"
        kicker="01"
        title="LS 현직자를 만나는 세 가지 자리"
      >
        <div className="grid gap-px border border-border bg-border md:grid-cols-3">
          {BENEFITS_PROGRAMS.slice(0, 3).map((item) => (
            <article
              key={item.code}
              className="flex flex-col gap-3 bg-card p-7 sm:p-8"
            >
              <span className="font-mono text-xs font-semibold text-brand-soft tabular-nums">
                {item.code}
              </span>
              <h3 className="text-xl font-semibold tracking-tight text-foreground">
                {item.title}
              </h3>
              <p className="type-body text-muted-foreground">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </Section>
      <SectionDivider />
      <Section id="mentoring" kicker="02" title={mentoring.title}>
        <p className="mb-8 max-w-2xl type-lead text-muted-foreground">
          {mentoring.description}
        </p>
        <ol className="grid gap-px border border-border bg-border lg:grid-cols-3">
          {mentoringStages.map((stage) => (
            <li
              key={stage.code}
              className="flex flex-col gap-3 bg-card p-7 sm:p-8"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-semibold text-brand-soft tabular-nums">
                  {stage.code}
                </span>
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  {stage.title}
                </h3>
              </div>
              <p className="type-body text-muted-foreground">{stage.text}</p>
            </li>
          ))}
        </ol>
      </Section>
      <SectionDivider tone="footer" />
    </>
  )
}

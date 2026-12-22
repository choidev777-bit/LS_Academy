import type { Metadata } from "next"
import { UserRound } from "lucide-react"
import { CAREER_COACHING_ITEMS, CAREER_LINKAGE_ITEMS } from "@/lib/site-data"
import { SectionDivider } from "@/components/site/section-divider"
import { Hero, Photo, Section } from "@/components/academy/layout"

export const metadata: Metadata = {
  title: "취업지원",
  description:
    "LS ACE 아카데미 자기소개서·면접·포트폴리오 코칭, 채용 정보 안내 및 수료 후 6개월 상담",
}

const coachingDetails = [
  [
    "팀의 목표와 본인이 맡은 역할을 명확히 구분해 정리",
    "지원 직무에 맞춰 사용 기술과 문제 해결 과정을 연결",
  ],
  [
    "인성·직무 질문 대비 모의면접 및 답변 피드백",
    "면접 이미지 컨설팅 및 실전 면접 준비 지원",
  ],
  [
    "팀 프로젝트의 문제 정의부터 구현·검증 과정까지 구조화",
    "직무 역량을 보여줄 수 있는 포트폴리오 구성 점검",
  ],
] as const

export default function CareerPage() {
  return (
    <>
      <Hero
        label="취업지원"
        title={
          <>
            프로젝트 경험을
            <br />
            직무 역량으로
          </>
        }
        description={
          <>
            지원 서류부터 모의면접, 포트폴리오까지.
            <br />
            내가 해결한 문제와 그 성과를 설명하는 연습을 합니다.
          </>
        }
        visual={<Photo name="interview" />}
      />
      <SectionDivider />
      <Section
        id="coaching"
        kicker="01"
        title="하나의 프로젝트, 세 가지 취업 준비"
      >
        <div className="grid gap-px border border-border bg-border lg:grid-cols-3 lg:gap-y-0">
          {CAREER_COACHING_ITEMS.map((item, i) => (
            <article
              key={item.code}
              className="flex flex-col gap-4 bg-card p-7 sm:p-8 lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:gap-y-4"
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
              <ul className="mt-1 flex flex-col gap-2 border-t border-border pt-4">
                {coachingDetails[i].map((detail) => (
                  <li
                    key={detail}
                    className="type-body-sm flex items-start gap-2.5 text-muted-foreground"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1 shrink-0 rounded-full bg-brand-soft/80"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>
      <SectionDivider />
      <Section
        id="follow-up"
        kicker="02"
        title="수료 후에도 이어지는 취업 상담"
      >
        <div className="grid gap-px border border-border bg-border lg:grid-cols-2">
          <div className="flex min-h-56 flex-col justify-center bg-brand-deep p-[var(--pad)] text-white">
            <span className="text-base font-medium text-white/85">수료 후</span>
            <strong className="mt-1 text-5xl font-semibold tracking-tight sm:text-6xl">
              6개월
            </strong>
            <p className="mt-4 flex items-center gap-2 text-sm text-white/90 sm:text-base">
              <UserRound size={17} aria-hidden />
              1:1 취업 상담과 채용 정보 안내
            </p>
          </div>
          <div className="flex flex-col justify-center gap-3 bg-card p-[var(--pad)]">
            <span className="font-sans text-xs font-medium text-brand-soft">
              {CAREER_LINKAGE_ITEMS[0].label}
            </span>
            <h3 className="type-h3">{CAREER_LINKAGE_ITEMS[0].title}</h3>
            <p className="type-body text-muted-foreground">
              {CAREER_LINKAGE_ITEMS[0].description}
            </p>
          </div>
        </div>
      </Section>
      <SectionDivider tone="footer" />
    </>
  )
}

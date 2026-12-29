import {
  MapPin,
  Factory,
  Database,
  ChartSpline,
  Bot,
  PanelsTopLeft,
  Server,
} from "lucide-react"
import {
  COMPANY_INFO,
  CURRICULUM_REGULAR_SUBJECTS,
  CURRICULUM_TEAM_PROJECTS,
  COHORT_SUMMARY,
} from "@/lib/site-data"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Hero, Section } from "@/components/academy/layout"
import { DataStack } from "@/components/academy/data-stack"
import { JsonLd } from "@/components/seo/json-ld"
import { pageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo"
import styles from "@/components/academy/academy.module.css"

export const metadata = pageMetadata(
  "/curriculum",
  "제조 데이터 분석과 AI 에이전트 교육 커리큘럼",
  `LS ACE Academy의 ${COHORT_SUMMARY.totalHours} 제조 AI 교육 과정입니다. 6개 정규 과목과 두 차례의 팀 프로젝트에서 제조 데이터 분석, AI 에이전트 개발, 서비스 배포를 실습합니다.`
)

const subjects = [
  { hours: 4, icon: Factory },
  { hours: 80, icon: Database },
  { hours: 88, icon: ChartSpline },
  { hours: 88, icon: Bot },
  { hours: 80, icon: Server },
  { hours: 24, icon: PanelsTopLeft },
]
const hours = [
  { label: "발대식", hours: 2, hue: "bg-foreground" },
  { label: "정규교과", hours: 364, hue: "bg-primary" },
  { label: "1차 프로젝트", hours: 88, hue: "bg-chart-3" },
  { label: "취업 코칭", hours: 16, hue: "bg-[#00D294]" },
  { label: "2차 프로젝트", hours: 88, hue: "bg-[#6F9BFF]" },
  { label: "수료식", hours: 2, hue: "bg-foreground" },
] as const

export default function CurriculumPage() {
  return (
    <>
      <JsonLd
        data={{
          "@type": "Course",
          name: SITE_NAME,
          url: `${SITE_URL}/curriculum`,
          description: metadata.description,
          provider: { "@type": "Organization", name: COMPANY_INFO.name },
        }}
      />
      <Hero
        label="커리큘럼"
        title={
          <>
            제조{"\u00A0"}데이터 분석부터
            <br />
            AI{"\u00A0"}서비스 구현까지
          </>
        }
        description={
          <>
            제조 데이터를 분석하고 AI 에이전트를 개발해
            <br className="hidden sm:block" /> LS 현장의 문제를 해결합니다
          </>
        }
        visual={<DataStack />}
      />
      <div className={styles.frame}>
        <div className="grid gap-6 border-y border-border bg-card px-[var(--pad)] py-6 sm:gap-7 sm:py-8 lg:grid-cols-[1fr_3fr] lg:items-center lg:py-10">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 lg:flex-col lg:items-start lg:gap-1">
            <p className="text-base text-muted-foreground sm:text-lg">
              총 훈련 시간
            </p>
            <strong className="font-heading text-4xl font-semibold tracking-tight whitespace-nowrap tabular-nums sm:text-5xl lg:text-[60px]">
              {COHORT_SUMMARY.totalHours}
            </strong>
          </div>
          <div>
            <div
              aria-hidden
              className="mb-5 flex h-3.5 gap-1 overflow-hidden rounded-xs"
            >
              {hours.map((item) => (
                <div
                  key={item.label}
                  className={`min-w-[6px] rounded-[2px] ${item.hue}`}
                  style={{ flex: item.hours }}
                />
              ))}
            </div>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3 sm:gap-y-5 lg:grid-cols-6">
              {hours.map((item) => (
                <div key={item.label}>
                  <dt className="flex items-center gap-2 text-[14.5px] whitespace-nowrap text-muted-foreground sm:text-[15.5px] xl:text-[16.5px]">
                    <span className={`size-2.5 shrink-0 rounded-full ${item.hue}`} />
                    {item.label}
                  </dt>
                  <dd className="mt-1 pl-4 text-[20px] font-semibold tracking-tight whitespace-nowrap tabular-nums sm:text-2xl xl:text-[25px]">
                    {item.hours}시간
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
      <Section id="subjects" kicker="01" title="정규교과">
        <div className="grid gap-6 sm:gap-7 lg:grid-cols-[1fr_2.3fr]">
          <div className="flex flex-col gap-1.5 sm:gap-2">
            <div className="flex items-start gap-2">
              <MapPin
                size={18}
                className="mt-1 shrink-0 text-ink-secondary sm:size-5"
                aria-hidden
              />
              <div className="flex flex-col gap-0.5">
                <p className="text-[16px] font-medium text-ink-secondary sm:text-[19px]">
                  서울 성수 캠퍼스
                </p>
                <p className="text-[14.5px] text-muted-foreground sm:text-[16.5px]">
                  스페이스에이드 성수지점
                </p>
              </div>
            </div>
            <p className="mt-1 text-[16px] text-muted-foreground sm:mt-1.5 sm:text-[19px]">
              6개 과목 · 364시간
            </p>
          </div>
          <Accordion
            defaultValue={["01"]}
            keepMounted
            multiple
            className="border-y border-border"
          >
            {CURRICULUM_REGULAR_SUBJECTS.map((subject, i) => {
              const { icon: Icon, hours } = subjects[i]
              return (
                <AccordionItem key={subject.code} value={subject.code}>
                  <AccordionTrigger className="items-start gap-2.5 py-4 sm:items-center sm:gap-5 sm:py-6">
                    <span className="mt-0.5 inline-flex h-7 w-9 shrink-0 items-center justify-center rounded-md border border-[#5E86FF]/45 bg-[#122048]/85 font-sans text-[13px] font-bold text-[#DCEBFF] tabular-nums sm:mt-0 sm:h-8 sm:w-10 sm:text-[15px]">
                      {subject.code}
                    </span>
                    <Icon
                      aria-hidden
                      className="hidden size-6 shrink-0 text-ink-secondary sm:block"
                    />
                    <span className="min-w-0 flex-1 text-[16px] leading-snug font-semibold tracking-tight break-keep sm:text-[25px]">
                      {subject.title}
                    </span>
                    <span className="mt-0.5 shrink-0 text-[14px] font-normal whitespace-nowrap text-muted-foreground tabular-nums sm:mt-0 sm:text-[17px]">
                      {hours}시간
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 sm:pb-8 sm:pl-20">
                    <p className="type-body sm:whitespace-pre-line">
                      {subject.summary}
                    </p>
                    <ul className="flex list-disc flex-col gap-2 pl-4 text-[14.5px] leading-relaxed text-muted-foreground marker:text-brand-soft sm:text-[17.5px]">
                      {subject.topics.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              )
            })}
          </Accordion>
        </div>
      </Section>
      <Section id="projects" kicker="02" title={"두 번의 팀\u00A0프로젝트"}>
        <div className="mb-6 flex flex-col gap-1.5 sm:mb-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2.5 sm:gap-y-1">
          <div className="flex items-start gap-2 text-[16px] text-ink-secondary sm:items-center sm:text-[19px]">
            <MapPin
              size={18}
              className="mt-1 shrink-0 sm:mt-0 sm:size-5"
              aria-hidden
            />
            <div className="flex flex-col gap-0.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2">
              <span className="font-medium whitespace-nowrap sm:font-normal">
                경기 안성 캠퍼스
              </span>
              <span aria-hidden className="hidden text-muted-foreground sm:inline">
                ·
              </span>
              <span className="text-[14.5px] whitespace-nowrap text-muted-foreground sm:text-[19px] sm:text-ink-secondary">
                LS미래원(LS그룹 연수원)
              </span>
            </div>
          </div>
          <span aria-hidden className="hidden text-muted-foreground sm:inline sm:text-[19px]">
            ·
          </span>
          <p className="text-[16px] text-muted-foreground sm:text-[19px]">
            총 176시간
          </p>
        </div>

        {/* Mobile & Tablet Stacked Cards (< 1024px) */}
        <ol className="grid gap-4 lg:hidden">
          {CURRICULUM_TEAM_PROJECTS.map((item) => (
            <li
              key={item.order}
              className="flex flex-col gap-3.5 rounded-xl border border-border bg-card p-5 sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-7 items-center rounded-md border border-[#5E86FF]/45 bg-[#122048]/85 px-2.5 font-sans text-sm font-bold text-[#DCEBFF]">
                    {item.order}
                  </span>
                  <span className="font-sans text-base font-semibold text-foreground tabular-nums sm:text-lg">
                    88시간
                  </span>
                </div>
                <span className="inline-flex items-center rounded-full border border-primary/35 bg-primary/12 px-3 py-0.5 text-sm font-semibold text-[#9FC7FF]">
                  {item.track}
                </span>
              </div>
              <h3 className="text-[19px] leading-snug font-bold tracking-tight break-keep text-foreground sm:text-2xl">
                {item.title}
              </h3>
              <p className="type-body text-foreground/90 sm:whitespace-pre-line">
                {item.summary}
              </p>
            </li>
          ))}
        </ol>

        {/* Desktop Table (>= 1024px) */}
        <div className="hidden lg:block">
          <Table className="border-y border-border">
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="py-5 pr-5 text-[17px] font-semibold text-[#87A8FF] xl:text-[18px]">
                  구분
                </TableHead>
                <TableHead className="py-5 pr-6 text-[17px] font-semibold text-[#87A8FF] xl:text-[18px]">
                  시간
                </TableHead>
                <TableHead className="py-5 pr-6 text-[17px] font-semibold text-[#87A8FF] xl:text-[18px]">
                  프로젝트명
                </TableHead>
                <TableHead className="py-5 pr-6 text-[17px] font-semibold text-[#87A8FF] xl:text-[18px]">
                  주제 영역
                </TableHead>
                <TableHead className="py-5 text-[17px] font-semibold text-[#87A8FF] xl:text-[18px]">
                  핵심 목표
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {CURRICULUM_TEAM_PROJECTS.map((item) => (
                <TableRow key={item.order}>
                  <TableCell className="py-8 pr-5 font-sans text-xl font-bold text-[#DCEBFF] xl:text-[22px]">
                    {item.order}
                  </TableCell>
                  <TableCell className="py-8 pr-6 font-sans text-xl font-semibold text-foreground tabular-nums xl:text-[22px]">
                    88시간
                  </TableCell>
                  <TableCell className="py-8 pr-6 text-xl font-bold whitespace-normal break-keep text-foreground xl:text-[23px] 2xl:whitespace-nowrap">
                    {item.title}
                  </TableCell>
                  <TableCell className="py-8 pr-6 text-lg font-semibold whitespace-normal break-keep text-ink-secondary xl:text-[21px] 2xl:whitespace-nowrap">
                    {item.track}
                  </TableCell>
                  <TableCell className="py-8 text-lg leading-[1.6] font-medium whitespace-normal break-keep text-foreground/95 xl:whitespace-pre-line xl:text-[22px]">
                    {item.summary}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Section>
    </>
  )
}

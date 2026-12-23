import type { Metadata } from "next"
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
  CURRICULUM_REGULAR_SUBJECTS,
  CURRICULUM_TEAM_PROJECTS,
  CURRICULUM_BREAKDOWN,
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
import styles from "@/components/academy/academy.module.css"

export const metadata: Metadata = {
  title: "커리큘럼",
  description:
    "LS ACE Academy 제조 AI 정규교과 6개 과목 및 1·2차 팀 프로젝트 안내",
}

const subjects = [
  { hours: 4, icon: Factory },
  { hours: 80, icon: Database },
  { hours: 88, icon: ChartSpline },
  { hours: 88, icon: Bot },
  { hours: 24, icon: PanelsTopLeft },
  { hours: 80, icon: Server },
]
const hours = [...CURRICULUM_BREAKDOWN, { label: "발대식·수료식", hours: 4 }]
const hues = ["bg-primary", "bg-chart-3", "bg-chart-4", "bg-foreground"]

export default function CurriculumPage() {
  return (
    <>
      <Hero
        label="커리큘럼"
        title={
          <>
            제조 데이터 분석에서
            <br />
            AI 서비스 구현까지
          </>
        }
        description={
          <>
            6개 과목에서 익힌 기술로 LS 현장의 문제를 해결하는
            <br className="hidden xl:block" /> 두 차례의 팀 프로젝트에
            도전합니다
          </>
        }
        visual={<DataStack />}
      />
      <div className={styles.frame}>
        <div className="grid gap-7 border-y border-border bg-card px-[var(--pad)] py-8 lg:grid-cols-[1fr_3fr] lg:items-center lg:py-10">
          <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-1">
            <p className="text-lg text-muted-foreground">총 훈련 시간</p>
            <strong className="font-heading text-5xl font-semibold tracking-tight sm:text-[60px]">
              {COHORT_SUMMARY.totalHours}
            </strong>
          </div>
          <div>
            <div
              aria-hidden
              className="mb-5 flex h-3 gap-1 overflow-hidden rounded-xs"
            >
              {hours.map((item, i) => (
                <div
                  key={item.label}
                  className={hues[i]}
                  style={{ flex: item.hours }}
                />
              ))}
            </div>
            <dl className="grid grid-cols-2 gap-5 sm:grid-cols-4">
              {hours.map((item, i) => (
                <div key={item.label}>
                  <dt className="flex items-center gap-2 text-[17px] text-muted-foreground">
                    <span className={"size-2.5 rounded-full " + hues[i]} />
                    {item.label}
                  </dt>
                  <dd className="mt-1 pl-4 text-[26px] font-semibold tracking-tight">
                    {item.hours}시간
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
      <Section id="subjects" kicker="01" title="정규교과">
        <div className="grid gap-7 lg:grid-cols-[1fr_2.3fr]">
          <div>
            <p className="mb-3 flex items-center gap-2 text-[19px] text-ink-secondary">
              <MapPin size={20} aria-hidden />
              서울 성수 캠퍼스
            </p>
            <p className="text-[19px] text-muted-foreground">6개 과목 · 364시간</p>
          </div>
          <Accordion
            defaultValue={["01"]}
            multiple
            className="border-y border-border"
          >
            {CURRICULUM_REGULAR_SUBJECTS.map((subject, i) => {
              const { icon: Icon, hours } = subjects[i]
              return (
                <AccordionItem key={subject.code} value={subject.code}>
                  <AccordionTrigger className="items-center gap-3 py-5 sm:gap-5 sm:py-6">
                    <span className="inline-flex h-8 w-10 shrink-0 items-center justify-center rounded-md border border-[#5E86FF]/45 bg-[#122048]/85 font-mono text-[15px] font-bold text-[#DCEBFF] tabular-nums">
                      {subject.code}
                    </span>
                    <Icon
                      aria-hidden
                      className="hidden size-6 text-ink-secondary sm:block"
                    />
                    <span className="flex-1 text-xl font-semibold tracking-tight sm:text-[25px]">
                      {subject.title}
                    </span>
                    <span className="text-[17px] font-normal text-muted-foreground">
                      {hours}시간
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-8 sm:pl-20">
                    <p className="type-body whitespace-pre-line">
                      {subject.summary}
                    </p>
                    <ul className="flex list-disc flex-col gap-2 pl-4 text-[17.5px] leading-relaxed text-muted-foreground marker:text-brand-soft">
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
      <Section id="projects" kicker="02" title="두 번의 팀 프로젝트">
        <p className="mb-8 flex items-center gap-2 text-[19px] text-ink-secondary">
          <MapPin size={20} aria-hidden />
          LS미래원 (경기 안성) · 총 176시간
        </p>
        <Table className="border-y border-border">
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="py-5 pr-5 text-[17px] font-semibold text-[#87A8FF] sm:text-[18px]">
                구분
              </TableHead>
              <TableHead className="py-5 pr-6 text-[17px] font-semibold text-[#87A8FF] sm:text-[18px]">
                시간
              </TableHead>
              <TableHead className="py-5 pr-6 text-[17px] font-semibold text-[#87A8FF] sm:text-[18px]">
                프로젝트명
              </TableHead>
              <TableHead className="py-5 pr-6 text-[17px] font-semibold text-[#87A8FF] sm:text-[18px]">
                주제 영역
              </TableHead>
              <TableHead className="py-5 text-[17px] font-semibold text-[#87A8FF] sm:text-[18px]">
                핵심 목표
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {CURRICULUM_TEAM_PROJECTS.map((item) => (
              <TableRow key={item.order}>
                <TableCell className="py-8 pr-5 font-mono text-xl font-bold text-[#DCEBFF] sm:text-[22px]">
                  {item.order}
                </TableCell>
                <TableCell className="py-8 pr-6 font-mono text-xl font-semibold text-foreground tabular-nums sm:text-[22px]">
                  88시간
                </TableCell>
                <TableCell className="py-8 pr-6 text-xl font-bold text-foreground sm:text-[23px]">
                  {item.title}
                </TableCell>
                <TableCell className="py-8 pr-6 text-xl font-semibold text-ink-secondary sm:text-[21px]">
                  {item.track}
                </TableCell>
                <TableCell className="py-8 text-xl leading-[1.6] font-medium whitespace-pre-line text-foreground/95 sm:text-[22px]">
                  {item.summary}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Section>
    </>
  )
}

import { Badge } from "@/components/ui/badge"
import { ActionButton } from "@/components/site/action-button"
import { SectionDivider } from "@/components/site/section-divider"

interface PageStubProps {
  tag: string
  title: string
  description: string
  plannedStage: string
}

export function PageStub({
  tag,
  title,
  description,
  plannedStage,
}: PageStubProps) {
  return (
    <>
      <section className="relative bg-background pt-[calc(var(--nav-h)+5rem)] pb-24">
        <div className="mx-auto max-w-[1710px] px-[var(--rail)]">
          <div className="flex max-w-[720px] flex-col items-start gap-6 px-[var(--pad)]">
            <Badge variant="brand">{tag}</Badge>
            <h1 className="type-h1">{title}</h1>
            <p className="type-lead text-ink-secondary">{description}</p>
            <p className="type-body-sm rounded-md border border-border bg-card px-4 py-3 text-muted-foreground">
              {plannedStage}에서 상세 콘텐츠와 인터랙티브 UI를 구현할 예정입니다.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <ActionButton label="홈으로 돌아가기" href="/" />
            </div>
          </div>
        </div>
      </section>
      <SectionDivider tone="footer" />
    </>
  )
}

import { COHORT_SUMMARY } from "@/lib/site-data"
import { Badge } from "@/components/ui/badge"
import { ActionButton } from "@/components/site/action-button"

export function HomeCtaSection() {
  return (
    <section
      id="get-started"
      aria-labelledby="home-cta-title"
      className="relative isolate flex min-h-[560px] w-full flex-col overflow-hidden bg-background text-foreground sm:min-h-[640px]"
    >
      {/* Cobalt atmosphere gradient */}
      <div
        aria-hidden="true"
        className="ls-cta-gradient pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-border"
      />

      {/* Particle dome visual framed inside rails */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 z-[1] w-full max-w-[1710px] -translate-x-1/2"
      >
        <div className="ls-dome-visual absolute inset-x-[var(--rail)] bottom-0 h-[72%]" />
      </div>

      {/* Centered content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1710px] flex-1 flex-col px-[var(--rail)]">
        <div className="flex flex-1 flex-col items-center justify-start gap-7 px-[var(--pad)] pt-16 pb-24 text-center sm:pt-24">
          <div className="flex flex-col items-center gap-4">
            <Badge variant="brand">LS ACE ACADEMY · 1ST COHORT</Badge>
            <h2
              id="home-cta-title"
              className="type-h1 max-w-[680px] text-foreground"
            >
              제조업 AI 전환을 이끌 실무 여정,
              <br className="hidden sm:inline" /> 1기 과정으로 시작하세요
            </h2>
            <p className="type-lead max-w-[560px] text-ink-secondary">
              {COHORT_SUMMARY.campuses} · {COHORT_SUMMARY.period}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <ActionButton label="커리큘럼 보기" href="/curriculum" />
            <ActionButton
              label="과정안내 보기"
              href="/program"
              variant="secondary"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

import { PARTICIPATING_ORGS } from "@/lib/site-data"
import { LsaLogo } from "@/components/site/brand-mark"

export function LsRoleSection() {
  return (
    <section
      id="ls-role"
      aria-labelledby="ls-role-heading"
      className="relative bg-background text-foreground lg:flex lg:min-h-[calc(100svh-var(--nav-h-compact))] lg:flex-col lg:justify-center"
    >
      <div
        aria-hidden="true"
        className="ls-about-wash pointer-events-none absolute inset-x-0 top-0 h-56 sm:h-72 lg:h-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-border"
      />

      <div className="relative mx-auto w-full max-w-[1710px] px-[var(--rail)]">
        {/* Top split: Left editorial copy + Right pure iconic LSA mark */}
        <div className="grid gap-8 px-[var(--pad)] pt-12 pb-8 sm:gap-10 sm:pt-16 sm:pb-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-12 lg:pt-12 lg:pb-12">
          <div className="flex flex-col items-start gap-4 sm:gap-6">
            <h2
              id="ls-role-heading"
              className="font-heading text-[26px] leading-[1.22] font-semibold tracking-[-0.025em] break-keep text-foreground sm:text-[40px] sm:leading-[1.2] xl:text-[48px]"
            >
              제조 현장의 데이터와 직무 수요를
              <br className="hidden sm:block" /> 교육과정 설계에 반영했습니다
            </h2>
            <p className="font-sans text-[15.5px] leading-[1.68] tracking-[-0.015em] break-keep text-ink-secondary sm:text-[19px] sm:leading-[1.7] xl:text-[20px]">
              LS그룹은 전선·전력기기·에너지·산업 자동화·소재 등 제조 분야에서
              사업을 운영하고 있습니다
              <br className="hidden sm:block" />{" "}
              설비·품질·에너지 데이터 활용 경험과 계열사 현업부서의 직무 수요를
              교육과정에 반영했습니다
            </p>
          </div>

          <div className="flex items-center justify-center py-2 sm:py-4 lg:py-0 lg:pr-4">
            <LsaLogo className="h-16 w-auto sm:h-24 lg:h-28" />
          </div>
        </div>

        {/* Full-width 3-organization hairline grid */}
        <ul className="grid gap-px border-t border-border bg-border lg:grid-cols-3">
          {PARTICIPATING_ORGS.map((org) => (
            <li
              key={org.name}
              className="flex flex-col gap-2.5 bg-background px-[var(--pad)] py-6 sm:gap-3.5 sm:py-8 lg:py-10"
            >
              <span className="font-sans text-[14px] font-medium text-brand-soft sm:text-[15.5px]">
                {org.role}
              </span>
              <span className="font-heading text-xl font-medium break-keep text-foreground sm:text-[26px]">
                {org.name}
              </span>
              <span className="type-body-sm break-keep text-muted-foreground sm:whitespace-pre-line">
                {org.description}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

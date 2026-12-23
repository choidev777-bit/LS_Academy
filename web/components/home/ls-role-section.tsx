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
        <div className="grid gap-10 px-[var(--pad)] pt-16 pb-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pt-12 lg:pb-12">
          <div className="flex flex-col items-start gap-6 lg:col-span-7">
            <h2 id="ls-role-heading" className="type-h2 max-w-[780px]">
              제조 현장의 데이터와 직무 수요를 교육과정 설계에 반영했습니다
            </h2>
            <p className="type-lead max-w-[720px] text-ink-secondary">
              LS그룹은 전선·전력기기·에너지·산업 자동화·소재 등 제조 분야에서
              사업을 운영하고 있습니다
              <br />
              설비·품질·에너지 데이터를 활용해 온 경험과 계열사 현업부서의 직무
              수요를 교육과정 설계에 반영했습니다
            </p>
          </div>

          <div className="flex items-center justify-center py-4 lg:col-span-5 lg:py-0">
            <LsaLogo className="h-20 w-auto sm:h-24 lg:h-28" />
          </div>
        </div>

        {/* Full-width 3-organization hairline grid */}
        <ul className="grid gap-px border-t border-border bg-border sm:grid-cols-3">
          {PARTICIPATING_ORGS.map((org) => (
            <li
              key={org.name}
              className="flex flex-col gap-3.5 bg-background px-[var(--pad)] py-8 sm:py-10"
            >
              <span className="font-sans text-[15.5px] font-medium text-brand-soft">
                {org.role}
              </span>
              <span className="font-heading text-2xl font-medium text-foreground sm:text-[26px]">
                {org.name}
              </span>
              <span className="type-body-sm whitespace-pre-line text-muted-foreground">
                {org.description}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

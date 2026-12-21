import Link from "next/link"
import { ArrowUpIcon } from "lucide-react"

import { COHORT_SUMMARY, NAV_ITEMS, PARTICIPATING_ORGS } from "@/lib/site-data"
import { BrandMark } from "@/components/site/brand-mark"

export function SiteFooter() {
  return (
    <footer className="ls-footer-surface relative overflow-hidden border-t border-border text-foreground">
      <div className="mx-auto max-w-[1710px] px-[var(--rail)]">
        <div className="flex flex-col gap-12 px-[var(--pad)] pt-14 pb-8 lg:pt-16">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1.2fr)]">
            {/* Brand summary */}
            <div className="flex flex-col gap-4">
              <Link
                href="/"
                className="inline-flex w-fit items-center gap-2.5 outline-none"
              >
                <BrandMark className="size-7" />
                <span className="font-heading text-xl font-medium tracking-[-0.02em]">
                  LS ACE 아카데미
                </span>
              </Link>
              <p className="type-body-sm max-w-[380px] text-muted-foreground">
                ㈜LS가 주도하는 K-디지털 트레이닝 과정입니다. 제조 현장의 업무와
                데이터를 이해하고 AI 서비스로 연결하는 실무 인재를 양성합니다.
              </p>
              <p className="font-mono text-xs text-subtle-foreground tabular-nums">
                {COHORT_SUMMARY.cohort} 정원 {COHORT_SUMMARY.capacity} · 총{" "}
                {COHORT_SUMMARY.totalHours} · {COHORT_SUMMARY.startDate}
              </p>
            </div>

            {/* Site Links */}
            <div className="flex flex-col gap-4">
              <h2 className="type-mono-tag text-muted-foreground">
                ACADEMY MENU
              </h2>
              <ul className="flex flex-col gap-2.5">
                <li>
                  <Link
                    href="/"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    홈
                  </Link>
                </li>
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Participating Organizations & Operator Notice */}
            <div className="flex flex-col gap-4">
              <h2 className="type-mono-tag text-muted-foreground">
                PARTICIPATING ORGANIZATIONS
              </h2>
              <ul className="flex flex-col gap-2.5">
                {PARTICIPATING_ORGS.map((org) => (
                  <li
                    key={org.name}
                    className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-sm"
                  >
                    <span className="font-mono text-xs text-brand-soft">
                      {org.role}
                    </span>
                    <span className="font-medium text-foreground">
                      {org.name}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="type-caption max-w-[440px] pt-1 text-subtle-foreground">
                운영자 정보(게시 담당 법인명·주소·대표자명·사업자등록번호·문의
                전화 및 이메일)는 공식 모집 공고 확정 후 반영됩니다.
              </p>
            </div>
          </div>

          {/* Bottom status & back-to-top bar */}
          <div className="-mx-[var(--pad)] flex flex-col gap-4 border-t border-border px-[var(--pad)] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
              <span className="text-xs text-muted-foreground">
                © LS ACE 아카데미. 게시 전 최종 저작권 표기 확인 예정.
              </span>
              <Link
                href="/program"
                className="inline-flex h-7 items-center gap-2 rounded-full border border-border bg-card px-3 text-xs text-foreground transition-colors hover:bg-accent"
              >
                <span aria-hidden="true" className="relative flex size-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-status-open/50 motion-reduce:hidden" />
                  <span className="relative size-2 rounded-full bg-status-open" />
                </span>
                <span>1기 모집 안내 준비 중</span>
              </Link>
            </div>

            <a
              href="#top"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.06em] text-muted-foreground transition-colors hover:text-foreground"
            >
              Back to top
              <ArrowUpIcon className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Monumental container-query wordmark (hero-variant signature) */}
        <div
          aria-hidden="true"
          className="@container overflow-hidden border-t border-border"
        >
          <p
            className="ls-footer-wordmark select-none text-center font-heading font-medium text-transparent"
            style={{
              fontSize: "23.5cqw",
              lineHeight: 1.15,
              letterSpacing: "-0.035em",
              marginTop: "-0.16em",
              marginBottom: "-0.22em",
            }}
          >
            LS ACE
          </p>
        </div>
      </div>
    </footer>
  )
}

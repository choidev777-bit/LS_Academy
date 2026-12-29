import Link from "next/link"

import { COMPANY_INFO, NAV_ITEMS, PARTICIPATING_ORGS } from "@/lib/site-data"
import { LsLogo } from "@/components/site/brand-mark"

export function SiteFooter() {
  return (
    <footer
      id="site-footer"
      className="ls-footer-surface relative overflow-hidden border-t border-border text-foreground"
    >
      <div className="mx-auto max-w-[1710px] px-[var(--rail)]">
        <div className="px-[var(--pad)] pt-10 pb-[max(3rem,env(safe-area-inset-bottom))] sm:py-12 lg:py-14">
          <div className="grid gap-8 sm:gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-12">
            {/* Brand */}
            <div className="flex flex-col">
              <Link
                href="/"
                className="inline-flex w-fit items-center gap-2.5 outline-none"
              >
                <LsLogo className="h-6 w-auto" />
                <span className="flex items-baseline gap-1.5 font-sans text-[22px] leading-none tracking-[-0.025em] sm:text-[25px]">
                  <span className="font-extrabold text-foreground">ACE</span>
                  <span className="text-[20px] font-bold tracking-[-0.02em] text-foreground/95 sm:text-[23px]">
                    Academy
                  </span>
                </span>
              </Link>
            </div>

            {/* Site Links */}
            <div className="flex flex-col gap-3 sm:gap-4">
              <h2 className="font-sans text-[17px] font-semibold text-foreground sm:text-[19px]">
                메뉴
              </h2>
              <ul className="flex flex-col gap-1 sm:gap-2.5">
                <li>
                  <Link
                    href="/"
                    className="inline-block py-1 text-[16px] text-muted-foreground transition-colors hover:text-foreground sm:py-0 sm:text-[17px]"
                  >
                    홈
                  </Link>
                </li>
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block py-1 text-[16px] text-muted-foreground transition-colors hover:text-foreground sm:py-0 sm:text-[17px]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Participating Organizations */}
            <div className="flex flex-col gap-3 sm:gap-4">
              <h2 className="font-sans text-[17px] font-semibold text-foreground sm:text-[19px]">
                참여 기관
              </h2>
              <ul className="flex flex-col gap-3 sm:gap-2.5">
                {PARTICIPATING_ORGS.map((org) => (
                  <li
                    key={org.name}
                    className="flex flex-col gap-0.5 text-[15.5px] sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-2.5 sm:text-[17px]"
                  >
                    <span className="font-sans text-[13.5px] font-medium text-brand-soft sm:text-[15px]">
                      {org.role}
                    </span>
                    <span className="font-medium break-keep text-foreground">
                      {org.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Company Information */}
          <address className="mt-9 border-t border-border/80 pt-7 not-italic sm:mt-11 sm:pt-8">
            <p className="text-[14.5px] font-semibold text-foreground sm:text-[15.5px]">
              {COMPANY_INFO.name}
            </p>

            <div className="mt-2.5 flex flex-col gap-1.5 text-[13.5px] leading-relaxed text-muted-foreground sm:text-[14px]">
              <p className="flex flex-wrap items-baseline gap-x-2">
                <span className="font-medium text-subtle-foreground">주소</span>
                <span className="break-keep">{COMPANY_INFO.address}</span>
              </p>

              <div className="flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-1">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="whitespace-nowrap">
                    <span className="mr-1.5 font-medium text-subtle-foreground">
                      TEL
                    </span>
                    <a
                      href={`tel:${COMPANY_INFO.tel}`}
                      className="tabular-nums transition-colors hover:text-foreground"
                    >
                      {COMPANY_INFO.tel}
                    </a>
                  </span>
                  <span aria-hidden="true" className="h-3 w-px bg-border" />
                  <span className="whitespace-nowrap">
                    <span className="mr-1.5 font-medium text-subtle-foreground">
                      FAX
                    </span>
                    <span className="tabular-nums">{COMPANY_INFO.fax}</span>
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="hidden h-3 w-px bg-border sm:inline-block"
                />
                <span className="whitespace-nowrap">
                  <span className="mr-1.5 font-medium text-subtle-foreground">
                    사업자등록번호
                  </span>
                  <span className="tabular-nums">
                    {COMPANY_INFO.businessNumber}
                  </span>
                </span>
              </div>
            </div>
          </address>
        </div>
      </div>
    </footer>
  )
}

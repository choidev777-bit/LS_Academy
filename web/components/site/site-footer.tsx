import Link from "next/link"

import { NAV_ITEMS, PARTICIPATING_ORGS } from "@/lib/site-data"
import { LsaLogo } from "@/components/site/brand-mark"

export function SiteFooter() {
  return (
    <footer
      id="site-footer"
      className="ls-footer-surface relative overflow-hidden border-t border-border text-foreground"
    >
      <div className="mx-auto max-w-[1710px] px-[var(--rail)]">
        <div className="px-[var(--pad)] py-12 lg:py-14">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-12">
            {/* Brand */}
            <div className="flex flex-col">
              <Link
                href="/"
                className="inline-flex w-fit items-center gap-2.5 outline-none"
              >
                <LsaLogo className="h-6 w-auto" />
                <span className="flex items-baseline gap-1.5 font-sans text-[22px] leading-none tracking-[-0.025em] sm:text-[25px]">
                  <span className="font-extrabold text-foreground">ACE</span>
                  <span className="text-[20px] font-bold tracking-[-0.02em] text-foreground/95 sm:text-[23px]">
                    Academy
                  </span>
                </span>
              </Link>
            </div>

            {/* Site Links */}
            <div className="flex flex-col gap-4">
              <h2 className="font-sans text-[19px] font-semibold text-foreground">
                메뉴
              </h2>
              <ul className="flex flex-col gap-2.5">
                <li>
                  <Link
                    href="/"
                    className="text-[17px] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    홈
                  </Link>
                </li>
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[17px] text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Participating Organizations */}
            <div className="flex flex-col gap-4">
              <h2 className="font-sans text-[19px] font-semibold text-foreground">
                참여 기관
              </h2>
              <ul className="flex flex-col gap-2.5">
                {PARTICIPATING_ORGS.map((org) => (
                  <li
                    key={org.name}
                    className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 text-[17px]"
                  >
                    <span className="font-sans text-[15px] font-medium text-brand-soft">
                      {org.role}
                    </span>
                    <span className="font-medium text-foreground">
                      {org.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

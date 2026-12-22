"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
// import { useTheme } from "next-themes"
import { MenuIcon } from "lucide-react"
// import { MoonIcon, SunIcon } from "lucide-react"

import { NAV_ITEMS } from "@/lib/site-data"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { LsaLogo } from "@/components/site/brand-mark"

// const emptySubscribe = () => () => {}

function subscribeScroll(onStoreChange: () => void) {
  window.addEventListener("scroll", onStoreChange, { passive: true })
  return () => window.removeEventListener("scroll", onStoreChange)
}

function getIsCompact() {
  return window.scrollY > 24
}

export function SiteNav() {
  const pathname = usePathname()
  // 라이트 모드 잠금 (추후 재개 시 주석 해제)
  // const { resolvedTheme, setTheme } = useTheme()
  // const mounted = React.useSyncExternalStore(
  //   emptySubscribe,
  //   () => true,
  //   () => false
  // )
  const compact = React.useSyncExternalStore(
    subscribeScroll,
    getIsCompact,
    () => false
  )
  const [mobileOpen, setMobileOpen] = React.useState(false)

  // const isLight = mounted && resolvedTheme === "light"
  // const toggleTheme = () => setTheme(isLight ? "dark" : "light")

  return (
    <header
      aria-label="주요 내비게이션"
      className="site-nav"
      data-compact={compact ? "true" : undefined}
      data-open={mobileOpen ? "true" : undefined}
    >
      <Link
        href="/"
        className="nav-brand inline-flex items-center gap-2.5 justify-self-start outline-none"
        aria-label="LS ACE 아카데미 홈"
      >
        <LsaLogo className="h-[22px] w-auto sm:h-6" />
        <span className="flex items-baseline gap-1.5 font-heading text-lg font-medium tracking-[-0.02em] sm:text-xl">
          <span>ACE</span>
          <span className="text-sm font-normal text-muted-foreground sm:text-[15px]">
            아카데미
          </span>
        </span>
      </Link>

      <nav
        aria-label="페이지 이동"
        className="nav-links hidden items-center gap-1 lg:flex"
      >
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "rounded-md px-3.5 py-2 text-sm font-medium tracking-[-0.015em] whitespace-nowrap transition-colors",
                active
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="nav-tools col-start-3 flex items-center gap-2.5 justify-self-end">
        {/* 라이트 모드 잠금 (추후 재개 시 주석 해제)
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={toggleTheme}
          aria-label={isLight ? "다크 모드로 전환" : "라이트 모드로 전환"}
          title={isLight ? "다크 모드로 전환" : "라이트 모드로 전환"}
        >
          {isLight ? <MoonIcon /> : <SunIcon />}
        </Button>
        */}

        <div className="lg:hidden">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="메뉴 열기"
                />
              }
            >
              <MenuIcon />
            </SheetTrigger>
            <SheetContent side="right" className="w-[78vw] max-w-xs gap-0 p-0">
              <SheetHeader className="border-b border-border px-5 py-4">
                <SheetTitle className="flex items-center gap-2">
                  <LsaLogo className="h-5 w-auto" />
                  <span>ACE 아카데미</span>
                </SheetTitle>
                <SheetDescription className="sr-only">
                  LS ACE 아카데미 메뉴
                </SheetDescription>
              </SheetHeader>

              <nav
                aria-label="모바일 메뉴"
                className="flex flex-1 flex-col px-5 py-3"
              >
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "border-b border-border py-4 text-base font-medium transition-colors",
                    pathname === "/"
                      ? "text-primary"
                      : "text-foreground hover:text-primary"
                  )}
                >
                  홈
                </Link>
                {NAV_ITEMS.map((item) => {
                  const active = pathname === item.href
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "border-b border-border py-4 text-base font-medium transition-colors last:border-b-0",
                        active
                          ? "text-primary"
                          : "text-foreground hover:text-primary"
                      )}
                    >
                      {item.label}
                    </Link>
                  )
                })}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

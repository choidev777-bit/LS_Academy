"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import { MenuIcon, MoonIcon, SunIcon } from "lucide-react"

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
import { Separator } from "@/components/ui/separator"
import { ActionButton } from "@/components/site/action-button"
import { BrandMark } from "@/components/site/brand-mark"

const emptySubscribe = () => () => {}

function subscribeScroll(onStoreChange: () => void) {
  window.addEventListener("scroll", onStoreChange, { passive: true })
  return () => window.removeEventListener("scroll", onStoreChange)
}

function getIsCompact() {
  return window.scrollY > 24
}

export function SiteNav() {
  const pathname = usePathname()
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )
  const compact = React.useSyncExternalStore(
    subscribeScroll,
    getIsCompact,
    () => false
  )
  const [mobileOpen, setMobileOpen] = React.useState(false)

  const isLight = mounted && resolvedTheme === "light"
  const toggleTheme = () => setTheme(isLight ? "dark" : "light")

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
        <BrandMark className="size-7" />
        <span className="flex items-baseline gap-1.5 font-heading text-lg font-medium tracking-[-0.02em] sm:text-xl">
          <span>LS ACE</span>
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

        <div className="hidden items-center gap-2 xl:flex">
          <ActionButton
            label="커리큘럼"
            href="/curriculum"
            variant="secondary"
            compact
          />
          <ActionButton label="1기 과정안내" href="/program" compact />
        </div>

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
            <SheetContent side="right" className="w-[86vw] max-w-sm gap-0 p-0">
              <SheetHeader className="border-b border-border px-5 py-4">
                <SheetTitle className="flex items-center gap-2">
                  <BrandMark className="size-6" />
                  <span>LS ACE 아카데미</span>
                </SheetTitle>
                <SheetDescription>
                  ㈜LS 주도 K-디지털 트레이닝 1기 모집 안내
                </SheetDescription>
              </SheetHeader>

              <nav
                aria-label="모바일 메뉴"
                className="flex flex-1 flex-col px-5 py-4"
              >
                <div className="flex flex-col">
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center justify-between border-b border-border py-3.5 text-base font-medium transition-colors",
                      pathname === "/"
                        ? "text-primary"
                        : "text-foreground hover:text-primary"
                    )}
                  >
                    <span>홈</span>
                    <span className="font-mono text-xs text-muted-foreground">
                      00
                    </span>
                  </Link>
                  {NAV_ITEMS.map((item, idx) => {
                    const active = pathname === item.href
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex flex-col gap-0.5 border-b border-border py-3.5 transition-colors",
                          active
                            ? "text-primary"
                            : "text-foreground hover:text-primary"
                        )}
                      >
                        <span className="flex items-center justify-between text-base font-medium">
                          <span>{item.label}</span>
                          <span className="font-mono text-xs text-muted-foreground">
                            0{idx + 1}
                          </span>
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {item.summary}
                        </span>
                      </Link>
                    )
                  })}
                </div>

                <Separator className="my-5" />

                <div className="flex flex-col gap-2.5">
                  <ActionButton
                    label="1기 과정안내 보기"
                    href="/program"
                    className="w-full"
                    onClick={() => setMobileOpen(false)}
                  />
                  <ActionButton
                    label="커리큘럼 보기"
                    href="/curriculum"
                    variant="secondary"
                    className="w-full"
                    onClick={() => setMobileOpen(false)}
                  />
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

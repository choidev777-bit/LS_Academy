import * as React from "react"
import { cn } from "@/lib/utils"

interface SubpageHeaderProps {
  eyebrow: string
  title: React.ReactNode
  description?: string
  badge?: React.ReactNode
  aside?: React.ReactNode
  asideAlign?: "start" | "end"
  children?: React.ReactNode
}

export function SubpageHeader({
  eyebrow,
  title,
  description,
  badge,
  aside,
  asideAlign = "end",
  children,
}: SubpageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-background pt-[calc(var(--nav-h)+3.25rem)] pb-10 sm:pt-[calc(var(--nav-h)+4.25rem)] sm:pb-12">
      <div
        aria-hidden="true"
        className="ls-about-wash pointer-events-none absolute inset-x-0 top-0 h-56 opacity-45 sm:h-72 dark:opacity-35"
      />

      <div className="relative mx-auto max-w-[1710px] px-[var(--rail)]">
        <div className="px-[var(--pad)]">
          <div
            className={cn(
              "grid gap-8",
              aside && "lg:grid-cols-12 lg:gap-10",
              aside && (asideAlign === "start" ? "lg:items-start" : "lg:items-end")
            )}
          >
            <div
              className={cn(
                "flex flex-col items-start gap-3.5",
                aside ? "lg:col-span-7" : "max-w-[780px]"
              )}
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-sans text-xs font-medium text-brand-soft">
                  {eyebrow}
                </span>
                {badge}
              </div>

              <h1 className="type-h1 text-foreground">{title}</h1>

              {description && (
                <p className="type-lead max-w-[600px] pt-0.5 text-ink-secondary">
                  {description}
                </p>
              )}
            </div>

            {aside && <div className="lg:col-span-5">{aside}</div>}
          </div>

          {children && <div className="mt-9 sm:mt-10">{children}</div>}
        </div>
      </div>
    </section>
  )
}

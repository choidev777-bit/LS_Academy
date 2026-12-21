import { cn } from "@/lib/utils"

interface SectionDividerProps {
  tone?: "default" | "brand" | "footer"
  className?: string
}

export function SectionDivider({
  tone = "default",
  className,
}: SectionDividerProps) {
  const toneClass =
    tone === "brand"
      ? "ls-divider-brand"
      : tone === "footer"
        ? "ls-divider-footer"
        : "bg-background"

  return (
    <div
      aria-hidden="true"
      className={cn("relative transition-colors", toneClass, className)}
    >
      <div className="mx-auto max-w-[1710px] px-[var(--rail)]">
        <div className="flex h-[40px] flex-col justify-center px-[3px]">
          <div className="gutter h-[35px]" />
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-border" />
    </div>
  )
}

import * as React from "react"
import Link from "next/link"

import { cn } from "@/lib/utils"

interface ActionButtonProps {
  label: string
  href: string
  variant?: "primary" | "secondary"
  compact?: boolean
  external?: boolean
  className?: string
  onClick?: React.MouseEventHandler<HTMLAnchorElement>
}

export function getActionButtonClasses({
  variant = "primary",
  compact = false,
  className,
}: Pick<ActionButtonProps, "variant" | "compact" | "className">) {
  return cn(
    "inline-flex cursor-pointer items-center justify-center rounded-[6px] font-sans font-semibold tracking-[-0.015em] whitespace-nowrap transition-all duration-200 select-none outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98]",
    compact
      ? "h-11 px-5 text-base"
      : "h-12 min-w-0 px-5 text-[16px] sm:h-[54px] sm:min-w-[162px] sm:px-8 sm:text-[18px]",
    variant === "primary"
      ? "border border-white/20 bg-primary text-white shadow-[0_10px_28px_-8px_rgba(44,76,253,0.65),inset_0_1px_0_rgba(255,255,255,0.22)] hover:bg-[#3A59FF] hover:shadow-[0_12px_32px_-6px_rgba(44,76,253,0.75),inset_0_1px_0_rgba(255,255,255,0.28)]"
      : "border border-[#194CC1]/25 bg-white/85 text-[#101F41] backdrop-blur-md shadow-[0_4px_14px_rgba(16,31,65,0.06)] hover:border-[#194CC1]/50 hover:bg-white dark:border-white/25 dark:bg-white/[0.08] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] dark:hover:border-white/45 dark:hover:bg-white/[0.15]",
    className
  )
}

export function ActionButton({
  label,
  href,
  variant = "primary",
  compact = false,
  external = false,
  className,
  onClick,
}: ActionButtonProps) {
  const classes = getActionButtonClasses({ variant, compact, className })

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        onClick={onClick}
      >
        {label}
      </a>
    )
  }

  return (
    <Link href={href} className={classes} onClick={onClick}>
      {label}
    </Link>
  )
}

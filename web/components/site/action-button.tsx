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
  onClick?: () => void
}

const CHEVRON_STEPS = [3, 2, 1, 0] as const
const DOT_OFFSETS = [2, 1, 0, 1, 2] as const

export function ActionButton({
  label,
  href,
  variant = "primary",
  compact = false,
  external = false,
  className,
  onClick,
}: ActionButtonProps) {
  const classes = cn(
    "button05",
    variant === "secondary" && "button05--secondary",
    compact && "button05--compact",
    className
  )

  const inner = (
    <>
      <span className="button05_bg" aria-hidden="true" />
      <span className="button05_inner" data-text={label}>
        <span className="button05_text">{label}</span>
        <span className="button05_icon-wrap" aria-hidden="true">
          {CHEVRON_STEPS.map((step) => (
            <span
              key={step}
              className="button05_icon"
              style={{ "--index-parent": step } as React.CSSProperties}
            >
              {DOT_OFFSETS.map((offset, idx) => (
                <span
                  key={`${step}-${idx}`}
                  className="button05_dot"
                  style={{ "--index": offset } as React.CSSProperties}
                />
              ))}
            </span>
          ))}
        </span>
      </span>
    </>
  )

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        onClick={onClick}
      >
        {inner}
      </a>
    )
  }

  return (
    <Link href={href} className={classes} onClick={onClick}>
      {inner}
    </Link>
  )
}

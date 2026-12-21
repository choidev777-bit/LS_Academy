import * as React from "react"
import { cn } from "@/lib/utils"

interface BrandMarkProps {
  className?: string
}

/**
 * Geometric LS ACE Academy placeholder mark (cable-to-node symmetry).
 * Replace with the official approved LS ACE Academy SVG asset before launch.
 */
export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={cn("size-6 shrink-0", className)}
    >
      <rect
        x="1.5"
        y="1.5"
        width="25"
        height="25"
        rx="5"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />
      <path
        d="M7 18.5C9.5 18.5 11.2 15.8 13.8 14C16.2 12.3 18.1 9.5 21 9.5"
        stroke="#2C4CFD"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M7 9.5C9.5 9.5 11.2 12.2 13.8 14C16.2 15.7 18.1 18.5 21 18.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
      <circle cx="14" cy="14" r="2.2" fill="#6F8BFF" />
      <circle cx="21" cy="9.5" r="1.8" fill="#2C4CFD" />
      <circle cx="21" cy="18.5" r="1.5" fill="currentColor" fillOpacity="0.85" />
    </svg>
  )
}

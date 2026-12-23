import * as React from "react"
import { cn } from "@/lib/utils"

interface LsLogoProps {
  className?: string
  /** Force official full-color (#003875 + #ED164B) regardless of dark mode (e.g. on light surfaces) */
  forceColor?: boolean
}

/**
 * Official LS Group vector CI mark (94.7 x 42.619).
 * Dark mode: official reversed white wordmark + signature LS Red (#ED164B) arrow.
 * Light mode: official LS Blue (#003875) wordmark + signature LS Red (#ED164B) arrow.
 */
export function LsLogo({ className, forceColor = false }: LsLogoProps) {
  return (
    <svg
      viewBox="0 0 94.7 42.619"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-auto shrink-0", className)}
    >
      <path
        className={cn(
          forceColor
            ? "fill-[#003875]"
            : "fill-[#003875] transition-colors dark:fill-white"
        )}
        d="M55.556,27.301c2.486,0,3.867,0.352,3.904,2.016c0.016,0.914-0.605,1.977-1.279,2.498c-1.52,1.174-2.855,1.299-9.988,1.299H13.001L19.8,4.725H8.042c-0.785,0-1.08,0.225-1.314,1.158L0.282,32.492c-1.213,5.289,1.516,10.127,7.609,10.127c6.092,0,10.969,0,16.143,0c4.088,0,9.561-4.463,11.781-8.586c0.121-0.227,0.199-0.373,0.291-0.563l0,0c0,0,0.047-0.057,0.061,0.025c0,0.004,0.002,0.004,0.002,0.004c-0.354,1.482-1.59,6.721-1.793,7.574c-0.26,1.113,0.32,1.535,0.855,1.535c0,0,13.162,0,17.367,0c14.729,0,20.477-7.006,20.982-15.418c0.281-4.727-2.709-7.785-11.17-7.785c0,0-4.184,0-6.498,0c-2.311,0-4.678-0.76-4.678-2.635c0-1.879,2.57-3.51,6.061-3.51H73.11c0,0,1.383-5.537,1.656-6.695c0.342-1.457-0.096-1.879-1.16-1.879H54.058c-11.354,0-16.449,7.594-16.449,13.01c0,5.422,4.369,9.596,15.639,9.596L55.556,27.301z"
      />
      <path
        fill="#ED164B"
        d="M63.237,0H94.7L78.517,8.313c0,0,0.652-2.723,0.848-3.533c0.203-0.863-0.07-1.512-1.289-1.758C76.864,2.777,63.237,0,63.237,0z"
      />
    </svg>
  )
}

/**
 * Official LS ACE Academy (LSA) original Illustrator vector CI mark
 * (from web/public/assets/brand/LAS_Logo_Color.svg, tightly cropped to 888 x 289).
 * Dark mode: reversed white LS + official LS Red (#D7153D) & coral (#E94F60) A + red arrow.
 * Light mode: official LS Navy (#14356D) LS + official LS Red (#D7153D) & coral (#E94F60) A + red arrow.
 */
export function LsaLogo({ className, forceColor = false }: LsLogoProps) {
  return (
    <svg
      viewBox="96 395.5 888 289"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-auto shrink-0", className)}
    >
      <path
        className={cn(
          forceColor
            ? "fill-[#14356D]"
            : "fill-[#14356D] transition-colors dark:fill-white"
        )}
        d="M471.73,580.54c16.81,0,26.14,2.38,26.39,13.63.1,6.18-4.09,13.36-8.65,16.89-10.27,7.94-19.3,8.78-67.52,8.78h-237.9l45.96-191.91h-79.49c-5.31,0-7.3,1.52-8.89,7.83l-43.57,179.88c-8.2,35.75,10.25,68.46,51.44,68.46h109.13c27.64,0,64.63-30.17,79.64-58.04.82-1.53,1.35-2.52,1.97-3.8,0,0,.32-.38.41.17,0,.03.01.03.01.03-2.39,10.02-10.75,45.43-12.12,51.2-1.76,7.53,2.17,10.38,5.78,10.38h117.41c99.57,0,138.43-47.36,141.84-104.23,1.9-31.95-18.31-52.63-75.51-52.63h-43.93c-15.62,0-31.62-5.14-31.62-17.81s17.38-23.73,40.97-23.73h106.91s9.35-37.43,11.2-45.26c2.31-9.85-.65-12.7-7.84-12.7h-132.15c-76.76,0-111.2,51.34-111.2,87.95s29.54,64.87,105.72,64.87l15.61.05Z"
      />
      <path
        fill="#E94F60"
        d="M772.67,428.11v245.7c0,5.42,4.39,9.81,9.81,9.81l58.11-.02c5.41-.01,9.8-4.4,9.8-9.81v-246.14l-77.72.46Z"
      />
      <path
        fill="#D7153D"
        d="M772.67,491.67l-62.08,95.6c20.51-.22,41.57-.32,62.08-.53v56.47l-103.58-.35-25.71,36.51c-1.84,2.61-4.83,4.16-8.02,4.17l-79.99.03,150.02-221.08c15.41-20.98,37.14-34.21,63.18-34.36l4.1-.02v63.56Z"
      />
      <path
        fill="#D7153D"
        d="M771.08,395.9h212.76l-109.44,56.21s4.41-18.41,5.73-23.89c1.37-5.84-.48-10.22-8.72-11.89-8.19-1.65-100.34-20.43-100.34-20.43Z"
      />
    </svg>
  )
}

export function BrandMark({ className }: { className?: string }) {
  return <LsLogo className={className} />
}

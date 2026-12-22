export function ProgramArt({ index }: { index: number }) {
  const id = "program-" + index
  return (
    <svg
      viewBox="0 0 340 180"
      className="mx-auto h-auto w-full max-w-100"
      aria-hidden
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#73cfff" />
          <stop offset=".48" stopColor="#2451fe" />
          <stop offset="1" stopColor="#091d7d" />
        </linearGradient>
        <pattern
          id={id + "-dots"}
          width="13"
          height="13"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="4" cy="4" r="1" fill="#5485ff" opacity=".4" />
        </pattern>
        <radialGradient id={id + "-light"}>
          <stop stopColor="#1459fc" stopOpacity=".48" />
          <stop offset="1" stopColor="#1459fc" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse
        cx="170"
        cy="108"
        rx="155"
        ry="90"
        fill={"url(#" + id + "-light)"}
      />
      <rect width="340" height="180" fill={"url(#" + id + "-dots)"} />
      <g
        fill={"url(#" + id + ")"}
        stroke="#94cdff"
        strokeLinejoin="round"
        strokeWidth="1.3"
      >
        {index === 0 && (
          <g transform="translate(170 90) skewY(-10)">
            <path d="M-18 28L-20 54 -38 60 -15 68 35 62 13 52 13 30Z" />
            <rect x="-74" y="-51" width="137" height="92" rx="7" />
            <rect
              x="-67"
              y="-47"
              width="137"
              height="92"
              rx="7"
              fill="#02113b"
            />
            <path d="M-67 32h137v7q0 6 -6 6h-125q-6 0-6-6Z" />
            <path
              d="M-48 -30h24m-24 10h13m-13 9h20m-20 9h10m-10 10h24"
              strokeWidth="3"
            />
            <path d="M15 -31L44 -16V10L15 23 -13 10V-16Z" />
            <path d="M-13 -16L15 -2 44 -16M15 -2V23" fill="none" />
          </g>
        )}
        {index === 1 && (
          <g>
            <path d="M111 32h73a17 17 0 0 1 17 17v37a17 17 0 0 1-17 17h-44l-25 20v-20h-4a17 17 0 0 1-17-17V49a17 17 0 0 1 17-17Z" />
            <path
              d="M122 59h51M122 73h28"
              stroke="white"
              strokeLinecap="round"
              strokeWidth="4"
            />
            <path
              d="M177 77h54a16 16 0 0 1 16 16v27a16 16 0 0 1-16 16h-4v16l-20-16h-30a16 16 0 0 1-16-16V93a16 16 0 0 1 16-16Z"
              fill="#071d63"
            />
            {[186, 204, 222].map((x) => (
              <circle key={x} cx={x} cy="107" r="4" fill="white" />
            ))}
          </g>
        )}
        {index === 2 && (
          <g>
            {[0, 1, 2].map((i) => (
              <g
                key={i}
                transform={
                  "translate(" + (103 + i * 43) + " " + (118 + i * 7) + ")"
                }
              >
                <path
                  d={"M0 0l20 9 21-10v-" + (30 + i * 27) + "l-21 -9 -20 9Z"}
                />
                <path
                  d={
                    "M0 -" +
                    (30 + i * 27) +
                    "l20 10 21-10M20 -" +
                    (20 + i * 27) +
                    "V9"
                  }
                  fill="none"
                />
              </g>
            ))}
            <path
              d="M95 75L136 39 154 47 192 18M170 19L192 18 188 40"
              strokeWidth="3"
              fill="none"
            />
          </g>
        )}
      </g>
    </svg>
  )
}

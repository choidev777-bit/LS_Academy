import styles from "./stack.module.css"

const range = (n: number) => Array.from({ length: n }, (_, i) => i)

const LAYERS = [
  { code: "01", label: "제조업의 이해", cy: 414, highlight: false },
  { code: "02", label: "데이터 엔지니어링", cy: 368, highlight: false },
  { code: "03", label: "제조 특화 모델링", cy: 322, highlight: false },
  { code: "04", label: "LLM · AI Agent", cy: 276, highlight: false },
  { code: "05", label: "서비스 UI/UX", cy: 230, highlight: false },
  { code: "06", label: "AI 인프라 · 운영", cy: 184, highlight: false },
  { code: "P1·2", label: "팀 프로젝트", cy: 138, highlight: true },
] as const

const RISERS = [155, 220, 285, 350, 415, 480, 545] as const

const TOP_NODES = [
  { x: 350, y: -32, h: 34 },
  { x: 462, y: 0, h: 24 },
  { x: 350, y: 32, h: 28 },
  { x: 238, y: 0, h: 22 },
] as const

function LayerCallout({
  code,
  label,
  highlight,
}: {
  code: string
  label: string
  highlight: boolean
}) {
  return (
    <g>
      <path
        d="M609 4 H648"
        stroke={highlight ? "#9fe3ff" : "#5a9dff"}
        strokeWidth={highlight ? "1.4" : "1.1"}
        strokeDasharray={highlight ? undefined : "2 3"}
        opacity={highlight ? ".95" : ".75"}
      />
      <circle
        cx="609"
        cy="4"
        r={highlight ? "3.4" : "2.6"}
        fill={highlight ? "#d2f5ff" : "#8cdbff"}
      />
      <rect
        x="652"
        y="-11"
        width="226"
        height="30"
        rx="6"
        fill={highlight ? "#1546e8" : "#061233"}
        fillOpacity={highlight ? ".88" : ".84"}
        stroke={highlight ? "#8ce0ff" : "#3a74ff"}
        strokeOpacity={highlight ? ".9" : ".55"}
        strokeWidth={highlight ? "1.2" : "1"}
      />
      <text
        x="666"
        y="8"
        fill={highlight ? "#dff7ff" : "#7dcaff"}
        fontSize="11"
        fontWeight="600"
        fontFamily="var(--font-mono), monospace"
      >
        {code}
      </text>
      <text
        x="714"
        y="8.5"
        fill={highlight ? "#ffffff" : "#e6f0ff"}
        fontSize="13"
        fontWeight={highlight ? "700" : "600"}
        fontFamily="var(--font-sans), sans-serif"
        letterSpacing="-0.02em"
      >
        {label}
      </text>
    </g>
  )
}

export function DataStack() {
  return (
    <svg className={styles.art} viewBox="0 0 920 560" aria-hidden="true">
      <defs>
        <linearGradient id="edge">
          <stop stopColor="#154cff" />
          <stop offset=".22" stopColor="#7cd2ff" />
          <stop offset=".48" stopColor="#0f47f5" />
          <stop offset=".52" stopColor="#c4f0ff" />
          <stop offset=".78" stopColor="#3570ff" />
          <stop offset="1" stopColor="#82e7ff" />
        </linearGradient>
        <linearGradient id="edgeTop">
          <stop stopColor="#3f85ff" />
          <stop offset=".3" stopColor="#aaf0ff" />
          <stop offset=".52" stopColor="#ffffff" />
          <stop offset=".75" stopColor="#6eb4ff" />
          <stop offset="1" stopColor="#aef2ff" />
        </linearGradient>
        <linearGradient id="wafer" x2="0" y2="1">
          <stop stopColor="#1449f5" stopOpacity=".42" />
          <stop offset=".55" stopColor="#010c2b" stopOpacity=".86" />
          <stop offset="1" stopColor="#093ee0" stopOpacity=".52" />
        </linearGradient>
        <linearGradient id="waferTop" x2="0" y2="1">
          <stop stopColor="#2868ff" stopOpacity=".58" />
          <stop offset=".55" stopColor="#061d5c" stopOpacity=".86" />
          <stop offset="1" stopColor="#1b58ff" stopOpacity=".68" />
        </linearGradient>
        <radialGradient id="aura">
          <stop stopColor="#0b4eff" stopOpacity=".52" />
          <stop offset=".6" stopColor="#062fa8" stopOpacity=".18" />
          <stop offset="1" stopColor="#0039ff" stopOpacity="0" />
        </radialGradient>
        <pattern
          id="mesh"
          width="26"
          height="14.7"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 0L26 14.7 M0 14.7L26 0"
            stroke="#417dff"
            strokeWidth=".5"
          />
          <circle cx="13" cy="7.35" r=".9" fill="#96d9ff" />
        </pattern>
        <path id="plane" d="M350 -72L605 0L350 72L95 0Z" />
        <g id="plate" stroke="url(#edge)">
          <path d="M95 0v8l255 72 255-72v-8L350 72Z" fill="#04248a" />
          <use href="#plane" fill="url(#wafer)" strokeWidth="1.5" />
          <use href="#plane" fill="url(#mesh)" opacity=".38" />
          <path
            d="M95 2.5L350 74.5L605 2.5"
            fill="none"
            strokeWidth="2.4"
            opacity=".72"
          />
        </g>
        <g id="plateTop" stroke="url(#edgeTop)">
          <path d="M95 0v9l255 72 255-72v-9L350 72Z" fill="#0b3bc4" />
          <use href="#plane" fill="url(#waferTop)" strokeWidth="1.8" />
          <use href="#plane" fill="url(#mesh)" opacity=".55" />
          <path
            d="M95 2.5L350 74.5L605 2.5"
            fill="none"
            strokeWidth="2.8"
            opacity=".9"
          />
        </g>
        <g id="network">
          {range(10).map((i) => (
            <path
              key={i}
              d={`M ${350 + i * 18} ${468 - i * 5.1} l 115 32 h ${34 + (i % 3) * 26} l 110 31`}
            />
          ))}
        </g>
      </defs>

      {/* Ambient Blue Glow */}
      <ellipse cx="365" cy="285" rx="360" ry="245" fill="url(#aura)" />

      {/* Base Circuit Network with Flowing Pulses */}
      <g fill="none" stroke="#2165ef" strokeWidth=".85" opacity=".55">
        <use href="#network" />
        <use href="#network" transform="translate(700 0) scale(-1 1)" />
        <g className={styles.flow} stroke="#9ef2ff" strokeWidth="2">
          <use href="#network" />
          <use href="#network" transform="translate(700 0) scale(-1 1)" />
        </g>
      </g>

      {/* Background Vertical Data Stream Rails */}
      <g fill="none">
        {RISERS.map((x, i) => {
          const offset = Math.abs(x - 350) * (72 / 255)
          const yTop = 138 + 72 - offset
          const yBot = 414 + 72 - offset
          return (
            <g key={x}>
              <path
                d={`M${x} ${yBot} V${yTop}`}
                stroke="#3676ff"
                strokeWidth="1"
                strokeDasharray="2 6"
                opacity=".42"
              />
              <path
                d={`M${x} ${yBot} V${yTop}`}
                stroke="#9ceeff"
                strokeWidth="1.6"
                strokeLinecap="round"
                className={styles.rise}
                style={{ animationDelay: `${i * -0.45}s` }}
                opacity=".85"
              />
            </g>
          )
        })}
      </g>

      {/* 7 Stacked Curriculum Layers (Bottom -> Top) */}
      {LAYERS.map((layer, index) => (
        <g key={layer.code} transform={`translate(0 ${layer.cy})`}>
          <g
            className={styles.layer}
            style={{ animationDelay: `${index * -0.42}s` }}
          >
            <use href={layer.highlight ? "#plateTop" : "#plate"} />

            {/* Subtle luminous hub detail on the top capstone layer */}
            {layer.highlight && (
              <g>
                <path
                  d="M350 -36L476 0L350 36L224 0Z"
                  fill="none"
                  stroke="#8ae3ff"
                  strokeWidth="1.2"
                  opacity=".75"
                />
                <path
                  d="M350 -36L476 0L350 36L224 0Z"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="2"
                  className={styles.flow}
                  opacity=".9"
                />
                <path
                  d="M350 -32V32 M238 0H462"
                  stroke="#6ec0ff"
                  strokeWidth=".9"
                  strokeDasharray="3 4"
                  opacity=".6"
                />
                <ellipse
                  cx="350"
                  cy="0"
                  rx="24"
                  ry="8"
                  fill="#29a3ff"
                  fillOpacity=".35"
                  className={styles.glow}
                />
                <ellipse
                  cx="350"
                  cy="0"
                  rx="16"
                  ry="5"
                  fill="none"
                  stroke="#bcefff"
                  strokeWidth="1.3"
                  className={styles.pulse}
                />
                <circle cx="350" cy="0" r="3.2" fill="#ffffff" />
                {TOP_NODES.map((n, i) => (
                  <g key={i} transform={`translate(${n.x} ${n.y})`}>
                    <path
                      d={`M0 0 V${-n.h}`}
                      stroke="#9aeaff"
                      strokeWidth="1"
                      strokeDasharray="2 3"
                      opacity=".8"
                    />
                    <circle
                      r="5"
                      fill="#29acff"
                      className={styles.glow}
                      opacity=".8"
                    />
                    <circle r="2.6" fill="#ffffff" />
                    <circle
                      cy={-n.h}
                      r="2.4"
                      fill="#a8f0ff"
                      className={styles.pulse}
                    />
                  </g>
                ))}
              </g>
            )}

            <LayerCallout
              code={layer.code}
              label={layer.label}
              highlight={layer.highlight}
            />
          </g>
        </g>
      ))}
    </svg>
  )
}

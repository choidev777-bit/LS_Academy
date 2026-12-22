import { FileText, Sparkles, Activity } from "lucide-react"

export function ProjectDemo({ sensor }: { sensor: boolean }) {
  return (
    <figure className="relative flex min-h-60 flex-col justify-center gap-5 overflow-hidden rounded-lg border border-border bg-linear-to-tr from-card to-brand-deep/40 p-6 sm:min-h-70 sm:p-9">
      <figcaption className="flex items-center gap-2 text-sm font-medium text-ink-secondary">
        {sensor ? (
          <Activity size={18} aria-hidden />
        ) : (
          <FileText size={18} aria-hidden />
        )}
        {sensor ? "설비 진동 모니터링" : "설비 매뉴얼 질의응답"} 예시
      </figcaption>
      {sensor ? (
        <div className="relative">
          <svg
            viewBox="0 0 480 130"
            aria-label="센서 데이터 중 진동이 급증한 구간을 감지한 예시"
            role="img"
            className="w-full"
          >
            <defs>
              <pattern
                id="graph"
                width="24"
                height="26"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M0 26V0H24"
                  fill="none"
                  stroke="var(--border)"
                  strokeWidth="1.5"
                />
              </pattern>
            </defs>
            <rect width="480" height="130" fill="url(#graph)" />
            <rect
              x="276"
              width="56"
              height="130"
              fill="var(--brand-soft)"
              opacity=".2"
            />
            <polyline
              points={Array.from({ length: 241 }, (_, i) =>
                [
                  i * 2,
                  Math.round(
                    70 +
                      Math.sin(i * 0.2) * 7 +
                      Math.cos(i * 2.2) *
                        (10 +
                          6 * Math.cos(i * 0.33) +
                          48 * Math.exp(-(((i - 152) / 10) ** 2)))
                  ),
                ].join(",")
              ).join(" ")}
              stroke="var(--brand-soft)"
              strokeWidth="2"
              fill="none"
            />
            <path d="M304 15h36" stroke="currentColor" />
            <circle cx="304" cy="15" r="5" fill="currentColor" />
            <text x="348" y="20" fontSize="16" fill="currentColor">
              이상 감지
            </text>
          </svg>
        </div>
      ) : (
        <div className="flex flex-col gap-3 text-sm leading-relaxed">
          <div className="self-end rounded-xl rounded-br-none bg-primary px-4 py-3 text-primary-foreground">
            지난 점검 기록은 어디에서 확인하나요?
          </div>
          <div className="flex items-start gap-3 self-start rounded-xl rounded-bl-none border border-border bg-card px-4 py-3">
            <Sparkles
              size={17}
              className="mt-0.5 shrink-0 text-brand-soft"
              aria-hidden
            />
            <p>
              설비 관리 메뉴에서 점검 이력을 선택하세요.
              <span className="mt-2 block text-xs text-muted-foreground">
                참고 문서 · 설비 운영 매뉴얼 3장
              </span>
            </p>
          </div>
        </div>
      )}
    </figure>
  )
}

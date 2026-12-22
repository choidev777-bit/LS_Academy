import { ArrowUpRightIcon, MapPinIcon } from "lucide-react"

import {
  COHORT_SUMMARY,
  CURRENT_RECRUITMENT_STATUS,
  RECRUITMENT_LINKS,
  RECRUITMENT_STATES,
} from "@/lib/site-data"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { ActionButton } from "@/components/site/action-button"

export function RecruitmentDock() {
  const state = RECRUITMENT_STATES[CURRENT_RECRUITMENT_STATUS]
  const activeHref =
    CURRENT_RECRUITMENT_STATUS === "open"
      ? RECRUITMENT_LINKS.applicationUrl
      : CURRENT_RECRUITMENT_STATUS === "result"
        ? RECRUITMENT_LINKS.resultNoticeUrl
        : ""

  const isActionable = Boolean(activeHref)

  return (
    <div className="flex flex-col gap-4 rounded-[6px] border border-input bg-card p-5 sm:p-6">
      <dl className="grid grid-cols-2 gap-3 border-b border-border pb-4">
        <div className="flex flex-col gap-1">
          <dt className="text-xs text-subtle-foreground">정원</dt>
          <dd className="font-mono text-base font-semibold text-foreground tabular-nums">
            {COHORT_SUMMARY.capacity}
          </dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="text-xs text-subtle-foreground">개강</dt>
          <dd className="font-mono text-base font-semibold text-foreground tabular-nums">
            27.02.10
          </dd>
        </div>
      </dl>

      <Alert variant="notice" className="rounded-[5px]">
        <MapPinIcon aria-hidden="true" />
        <AlertTitle className="text-xs font-semibold text-foreground">
          교육 장소 안내
        </AlertTitle>
        <AlertDescription className="text-xs leading-relaxed text-muted-foreground">
          정규교과는{" "}
          <strong className="font-medium text-foreground">
            서울 성수 캠퍼스
          </strong>
          에서, 프로젝트는{" "}
          <strong className="font-medium text-foreground">
            LS미래원(경기 안성)
          </strong>
          에서 진행됩니다.
        </AlertDescription>
      </Alert>

      {isActionable ? (
        <ActionButton
          label={state.ctaLabel}
          href={activeHref}
          external
          className="w-full"
        />
      ) : (
        <Button
          type="button"
          disabled
          size="lg"
          className="w-full rounded-[5px]"
        >
          <span>{state.ctaLabel}</span>
          {CURRENT_RECRUITMENT_STATUS === "open" && (
            <ArrowUpRightIcon data-icon="inline-end" aria-hidden="true" />
          )}
        </Button>
      )}
    </div>
  )
}

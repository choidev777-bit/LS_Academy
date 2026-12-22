import { CurriculumRoadmap } from "@/components/home/curriculum-roadmap"

export function TrainingMethodSection() {
  return (
    <section
      id="core-subjects"
      aria-labelledby="core-subjects-heading"
      className="border-t border-border bg-background text-foreground lg:flex lg:min-h-[calc(100svh-var(--nav-h-compact))] lg:flex-col lg:justify-center"
    >
      <div className="mx-auto w-full max-w-[1710px] px-[var(--rail)]">
        <CurriculumRoadmap />
      </div>
    </section>
  )
}

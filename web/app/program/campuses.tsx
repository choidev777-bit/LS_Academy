"use client"
import { useState } from "react"
import Image from "next/image"
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react"
import { CAMPUS_SCENES } from "@/lib/site-data"
import { Button } from "@/components/ui/button"
import styles from "@/components/academy/academy.module.css"

export function Campuses() {
  const [index, setIndex] = useState(1)
  const scene = CAMPUS_SCENES[index]
  const move = (delta: number) =>
    setIndex((index + delta + CAMPUS_SCENES.length) % CAMPUS_SCENES.length)
  return (
    <div
      role="region"
      aria-label="교육 장소"
      aria-roledescription="슬라이드 쇼"
      className="relative isolate size-full"
    >
      <div className={styles.photo} key={scene.id}>
        {Object.values(scene.layers).map((src) => (
          <Image
            key={src}
            src={src}
            fill
            unoptimized
            priority
            alt=""
            className={`object-cover ${
              scene.id === "seongsu"
                ? "object-[38%_center]"
                : "object-[42%_center]"
            } brightness-75 motion-safe:animate-in motion-safe:duration-500 motion-safe:fade-in`}
          />
        ))}
        <div className="absolute inset-0 bg-linear-to-t from-black/95 via-transparent to-brand-deep/10" />
      </div>
      <div className="absolute inset-x-[var(--pad)] bottom-4 flex flex-wrap items-center justify-end gap-3 sm:bottom-8">
        <p
          aria-live="polite"
          aria-atomic="true"
          className="mr-auto flex items-center gap-1.5 text-[15px] font-semibold break-keep text-white sm:text-base min-[901px]:mr-4"
        >
          <MapPin aria-hidden size={16} className="shrink-0" />
          {index === 1
            ? "경기 안성 캠퍼스 · LS미래원(LS그룹 연수원)"
            : "서울 성수 캠퍼스 · 스페이스에이드 성수지점"}
        </p>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            size="icon-lg"
            aria-label="이전 교육 장소"
            onClick={() => move(-1)}
          >
            <ArrowLeft aria-hidden />
          </Button>
          <Button
            variant="secondary"
            size="icon-lg"
            aria-label="다음 교육 장소"
            onClick={() => move(1)}
          >
            <ArrowRight aria-hidden />
          </Button>
        </div>
      </div>
    </div>
  )
}

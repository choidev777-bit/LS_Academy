"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function CareerRedirectPage() {
  const router = useRouter()

  useEffect(() => {
    router.replace("/benefits")
  }, [router])

  return (
    <div className="flex min-h-[50vh] items-center justify-center pt-[var(--nav-h)] text-muted-foreground">
      교육혜택 페이지로 이동 중입니다
    </div>
  )
}

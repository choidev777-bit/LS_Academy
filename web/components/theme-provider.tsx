"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes"

function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      forcedTheme="dark" // 라이트 모드 잠금: 다크 모드 유지 (재개 시 이 줄 주석 처리)
      enableSystem={false}
      storageKey="ls-ace.theme"
      disableTransitionOnChange
      {...props}
    >
      <ThemeModeSync />
      {children}
    </NextThemesProvider>
  )
}

function ThemeModeSync() {
  const { resolvedTheme } = useTheme()

  React.useEffect(() => {
    const mode = resolvedTheme === "light" ? "light" : "dark"
    document.documentElement.dataset.mode = mode
    const meta = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"]'
    )
    if (meta) {
      meta.content = mode === "light" ? "#ffffff" : "#000000"
    }
  }, [resolvedTheme])

  return null
}

export { ThemeProvider }

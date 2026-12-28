import type { Metadata, Viewport } from "next"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { SiteNav } from "@/components/site/site-nav"
import { SiteFooter } from "@/components/site/site-footer"
import { TooltipProvider } from "@/components/ui/tooltip"

export const metadata: Metadata = {
  metadataBase: new URL("https://lsace.com"),
  title: {
    default: "LS ACE Academy",
    template: "%s | LS ACE Academy",
  },
  description:
    "㈜LS K-디지털 트레이닝 · 제조 데이터 분석부터 AI Agent 개발까지",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "https://lsace.com",
    siteName: "LS ACE Academy",
    title: "LS ACE Academy",
    description:
      "㈜LS K-디지털 트레이닝 · 제조 데이터 분석부터 AI Agent 개발까지",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "LS ACE Academy — 제조 데이터 분석부터 AI Agent 개발까지",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LS ACE Academy",
    description:
      "㈜LS K-디지털 트레이닝 · 제조 데이터 분석부터 AI Agent 개발까지",
    images: ["/og-image.jpg"],
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko" className="dark" suppressHydrationWarning>
      <head>
        <link
          rel="preconnect"
          href="https://cdn.jsdelivr.net"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://cdn.jsdelivr.net" />
        <link
          rel="preload"
          href="/assets/fonts/inter-tight.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body id="top" className="min-h-dvh bg-background text-foreground antialiased">
        {/* Daylight color matrix filter for Light Mode WebGL hero canvas */}
        <svg
          width="0"
          height="0"
          aria-hidden="true"
          className="pointer-events-none absolute"
        >
          <defs>
            <filter
              id="daylight"
              colorInterpolationFilters="sRGB"
              x="0"
              y="0"
              width="100%"
              height="100%"
            >
              <feColorMatrix
                type="matrix"
                values="
                  .34 0 -1.24 0 1
                  .28 .38 -1.02 0 1
                  .22 .18 -.33 0 1
                  0 0 0 1 0"
              />
            </filter>
          </defs>
        </svg>

        <ThemeProvider>
          <TooltipProvider>
            <SiteNav />
            <main className="relative">
              {children}
            </main>
            <SiteFooter />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

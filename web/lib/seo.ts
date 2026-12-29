import type { Metadata } from "next"

export const SITE_URL = "https://lsace.com"
export const SITE_NAME = "LS ACE Academy"

export function pageMetadata(
  path: string,
  title: string,
  description: string
): Metadata {
  const pageTitle =
    path === "/" ? `${SITE_NAME} | ${title}` : `${title} | ${SITE_NAME}`

  return {
    title: pageTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "ko_KR",
      url: path,
      siteName: SITE_NAME,
      title: pageTitle,
      description,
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
      title: pageTitle,
      description,
      images: ["/og-image.jpg"],
    },
  }
}

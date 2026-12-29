import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/seo"
import { NAV_ITEMS } from "@/lib/site-data"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/` },
    ...NAV_ITEMS.map(({ href }) => ({ url: SITE_URL + href })),
  ]
}

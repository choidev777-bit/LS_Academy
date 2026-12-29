import type { ReactNode } from "react"
import Image from "next/image"
import { JsonLd } from "@/components/seo/json-ld"
import { SITE_NAME, SITE_URL } from "@/lib/seo"
import styles from "./academy.module.css"

export function Hero({
  label,
  title,
  description,
  visual,
  children,
}: {
  label: string
  title: ReactNode
  description?: ReactNode
  visual?: ReactNode
  children?: ReactNode
}) {
  return (
    <div className="pt-[var(--nav-h)]">
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: SITE_NAME,
              item: `${SITE_URL}/`,
            },
            { "@type": "ListItem", position: 2, name: label },
          ],
        }}
      />
      <header className={styles.hero}>
        {visual && <div className={styles.visual}>{visual}</div>}
        <div className={styles.intro}>
          <div className={styles.label}>{label}</div>
          <h1>{title}</h1>
          {description && <p>{description}</p>}
          {children && (
            <div className="flex flex-wrap items-center gap-4">{children}</div>
          )}
        </div>
      </header>
    </div>
  )
}

export function Photo({ name }: { name: "mentor" | "interview" }) {
  return (
    <div className={styles.photo}>
      <Image
        fill
        priority
        unoptimized
        src={"/assets/academy/" + name + ".webp"}
        alt=""
        className="object-cover object-[center_30%]"
      />
    </div>
  )
}

export function Section({
  id,
  kicker,
  title,
  children,
}: {
  id: string
  kicker: string
  title: ReactNode
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={id + "-title"} className={styles.section}>
      <div className={styles.overline}>{kicker}</div>
      <h2 id={id + "-title"}>{title}</h2>
      {children}
    </section>
  )
}

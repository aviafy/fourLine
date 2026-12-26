import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services, type Service } from "@/data/services";
import { localPath, type Locale } from "@/i18n/config";
import styles from "./service-list.module.css";

type ServiceEntry = Pick<Service, "slug" | "shortTitle" | "summary">;

export function ServiceList({ entries = services, compact = false, locale = "ka" }: { entries?: ServiceEntry[]; compact?: boolean; locale?: Locale }) {
  return (
    <ul className={compact ? `${styles.grid} ${styles.compact}` : styles.grid}>
      {entries.map(({ slug, shortTitle, summary }) => (
        <li key={slug}>
          <Link href={localPath(locale, `/services/${slug}`)} className={styles.card}>
            <svg className={styles.art} viewBox="0 0 80 72" width="80" height="72" aria-hidden="true">
              <use href={`/images/service-icons.svg#${slug}`} />
            </svg>
            <ArrowUpRight className={styles.arrow} size={19} aria-hidden />
            {compact
              ? <span className={styles.name}>{shortTitle}</span>
              : <><h3>{shortTitle}</h3><p>{summary}</p></>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

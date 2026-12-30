import { articles } from "./articles";
import { serviceContent } from "./service-content";

/**
 * ISO date of the last real content change, used as <lastmod> in the sitemap.
 * Update the date here when a page's text, prices or photos change. Never use the build date:
 * search engines stop trusting lastmod when it changes without the page changing.
 */
const pageDates: Record<string, string> = {
  "/": "2026-12-29",
  "/about": "2026-12-26",
  "/services": "2026-12-29",
  "/shop": "2026-12-11",
  "/vacancies": "2026-12-24",
  "/contact": "2026-12-25",
  "/projects": "2026-12-30",
  "/projects/ev-charger-tbilisi": "2026-12-30",
  "/projects/batumi-school-21": "2026-12-28",
  "/projects/tbilisi-school-218": "2026-11-20",
  "/projects/ev-charger-vashlijvari": "2026-12-23",
  "/services/electrical-installation": "2026-12-29",
  "/services/distribution-panels": "2026-12-10",
  "/services/fire-safety": "2026-12-10",
  "/services/low-voltage": "2026-12-26",
  "/services/ev-charger-installation": "2026-12-30",
  "/services/network-infrastructure": "2026-12-10",
  "/services/complete-building-systems": "2026-12-10",
};

const contentDates = new Map<string, string>([
  ...Object.entries(serviceContent).flatMap(([slug, { updated }]): [string, string][] => updated ? [[`/services/${slug}`, updated]] : []),
  ...articles.map(({ slug, datePublished, dateModified }): [string, string] => [`/blog/${slug}`, dateModified ?? datePublished]),
  ["/blog", articles.map(({ datePublished, dateModified }) => dateModified ?? datePublished).sort().at(-1) ?? ""],
]);

/** The later of the date set above and the page's own "updated" date; undefined when neither is known. */
export function lastModified(path: string) {
  return [pageDates[path], contentDates.get(path)].filter(Boolean).sort().at(-1);
}

import { publishedProjects } from "@/data/projects";
import { serviceContent } from "@/data/service-content";
import { services } from "@/data/services";
import type { ForeignLocale } from "./config";
import * as en from "./en";
import * as ru from "./ru";

const dictionaries = { en, ru };

/** Update when the English or Russian texts change; used as <lastmod> in the sitemap. */
export const translationsUpdated = "2026-12-25";

export function isForeignLocale(value: string): value is ForeignLocale {
  return value in dictionaries;
}

export function dictionary(locale: ForeignLocale) {
  return dictionaries[locale];
}

/** Georgian paths that also exist in English and Russian. The shop, articles and privacy page are Georgian only. */
export const translatedPaths = [
  "/", "/about", "/services", ...services.map(({ slug }) => `/services/${slug}`),
  "/projects", ...publishedProjects.map(({ slug }) => `/projects/${slug}`), "/contact",
];

function required<T>(record: Record<string, T>, slug: string, locale: ForeignLocale): T {
  const entry = record[slug];
  if (!entry) throw new Error(`Missing ${locale} translation: ${slug}`);
  return entry;
}

/** Services in the Georgian order with translated texts. */
export function localServices(locale: ForeignLocale) {
  return services.map(({ slug, icon }) => ({ slug, icon, ...required(dictionaries[locale].services, slug, locale) }));
}

/** Published projects in the Georgian order with translated texts. */
export function localProjects(locale: ForeignLocale) {
  return publishedProjects.map(({ slug, origin, featured, services: projectServices }) =>
    ({ slug, origin, featured, services: projectServices, ...required(dictionaries[locale].projects, slug, locale) }));
}

export type LocalProject = ReturnType<typeof localProjects>[number];

/** Translated price table with the numbers taken from the Georgian page, so prices are changed in one place. */
export function localPriceTable(locale: ForeignLocale, slug: string) {
  const { services: texts, site } = dictionaries[locale];
  const labels = texts[slug]?.priceTable;
  const source = serviceContent[slug]?.priceTable;
  if (!labels || !source) return undefined;
  if (labels.rows.length !== source.rows.length) throw new Error(`Price rows differ from the Georgian page: ${locale} ${slug}`);
  return {
    ...labels,
    lowPrice: source.lowPrice,
    rows: labels.rows.map((label, index) => ({
      label,
      values: source.rows[index].values.map((value) => {
        const price = value.match(/\d[\d,]*/)?.[0];
        return price ? site.from(price) : site.onRequest;
      }),
    })),
  };
}

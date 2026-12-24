import type { MetadataRoute } from "next";
import { allowIndexing, hasPublicContact, siteUrl } from "@/data/company";
import { articles } from "@/data/articles";
import { lastModified } from "@/data/lastmod";
import { publishedProjects } from "@/data/projects";
import { services } from "@/data/services";
import { translatedPaths, translationsUpdated } from "@/i18n";
import { foreignLocales, localPath } from "@/i18n/config";
import { proposalDeliveryReady } from "@/lib/proposal-delivery";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!allowIndexing) return [];
  const paths = ["/", "/about", "/services", "/shop", "/vacancies", ...services.map(({ slug }) => `/services/${slug}`), "/blog", ...articles.map(({ slug }) => `/blog/${slug}`)];
  if (hasPublicContact || proposalDeliveryReady()) paths.push("/contact");
  if (publishedProjects.length) paths.push("/projects", ...publishedProjects.map(({ slug }) => `/projects/${slug}`));
  const translated = paths.filter((path) => translatedPaths.includes(path));
  return [
    ...paths.map((path) => ({ url: new URL(path, siteUrl).href, lastModified: lastModified(path) })),
    ...foreignLocales.flatMap((locale) => translated.map((path) => ({ url: new URL(localPath(locale, path), siteUrl).href, lastModified: translationsUpdated }))),
  ];
}

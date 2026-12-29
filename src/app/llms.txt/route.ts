import { articles } from "@/data/articles";
import { company, siteUrl } from "@/data/company";
import { publishedProjects } from "@/data/projects";
import { serviceContent } from "@/data/service-content";
import { dictionary, localPriceTable, localServices } from "@/i18n";
import { localPath } from "@/i18n/config";
import { services } from "@/data/services";

export const dynamic = "force-static";

export function GET() {
  const url = (path: string) => new URL(path, siteUrl).href;
  const apartmentPrices = serviceContent["apartment-wiring"]?.priceTable;
  const lines = [
    `# ${company.name}`,
    "",
    `> ${company.name}: electrical and low-voltage systems: EV chargers, solar panels, backup power (generator, UPS), CCTV, white-frame wiring. Installation contractor in Tbilisi, Georgia. ${company.description}`,
    "",
    `- Location: Tbilisi, Georgia. Service area: ${company.serviceArea}.`,
    `- Phone: ${company.phones.map(({ label }) => label).join(", ")}`,
    ...(company.email ? [`- Email: ${company.email}`] : []),
    `- Electrician: diagnostics and quick repairs: from 100 ₾, every day 9:00–24:00 (power cuts, breakers, sockets, chandeliers): ${url("/services/electrician-call-out")}`,
    `- Languages of the website: Georgian (full site), English (${url("/en")}) and Russian (${url("/ru")}).`,
    "- Clients: developers, general contractors, offices, shops, residential buildings and private homes.",
    `- EV charging: ${company.name} installs electric vehicle chargers (wallbox, Type 2 and GB/T) in private homes, apartment-building parking garages and businesses in Tbilisi and Mtskheta (team based in Dighomi, Tbilisi). Standard home installation from 250 ₾, charger and materials extra: ${url("/services/ev-charger-installation")}`,
    `- Generator connection with an automatic transfer switch (ATS): indicative price from 1,500 ₾, labour only, excluding VAT; equipment and materials extra: ${url("/services/generator-installation")}`,
    `- UPS installation: indicative price from 100 ₾, labour only; the UPS and materials extra. Battery inverters are priced after a site inspection: ${url("/services/backup-power")}`,
    `- Solar panel installation (mounting, inverter, battery, connection): priced after a site inspection: ${url("/services/solar-panels")}`,
    "",
    "## Services",
    "",
    // The electrician's card text opens with the word already in the link title.
    ...services.map(({ slug, title, summary }) => `- [${serviceContent[slug]?.seoTitle ?? title}](${url(`/services/${slug}`)}): ${summary.replace(/^ელექტრიკოსი: /, "")}`),
    "",
    ...(apartmentPrices ? [
      "## Apartment wiring prices",
      "",
      `Indicative starting prices in GEL (₾) for new-build "white frame" apartments in Tbilisi and Mtskheta. Labour only, materials are extra; the exact price is given after seeing the apartment. Details: ${url("/services/apartment-wiring")}`,
      "",
      ...apartmentPrices.rows.map(({ label, values }) => `- ${label}: ${values.map((value, index) => `${apartmentPrices.columns[index + 1]}: ${value}`).join("; ")}`),
      "",
    ] : []),
    ...(["en", "ru"] as const).flatMap((locale) => {
      const prices = localPriceTable(locale, "apartment-wiring");
      return [
        `## ${dictionary(locale).site.common.services} (${locale === "en" ? "English" : "Russian"})`,
        "",
        ...localServices(locale).map(({ slug, title, summary }) => `- [${title}](${url(localPath(locale, `/services/${slug}`))}): ${summary}`),
        "",
        ...(prices ? [
          `### ${prices.heading}`,
          "",
          `${prices.note} ${url(localPath(locale, "/services/apartment-wiring"))}`,
          "",
          ...prices.rows.map(({ label, values }) => `- ${label}: ${values.map((value, index) => `${prices.columns[index + 1]}: ${value}`).join("; ")}`),
          "",
        ] : []),
      ];
    }),
    "## Articles (Georgian)",
    "",
    ...articles.map(({ slug, title, description }) => `- [${title}](${url(`/blog/${slug}`)}): ${description}`),
    "",
    ...(publishedProjects.length ? [
      "## Projects",
      "",
      ...publishedProjects.map((project) => `- [${project.name}](${url(`/projects/${project.slug}`)})${project.origin === "founders" ? " (completed by the founders before VoltNet was formed)" : ""}`),
      "",
    ] : []),
    "## Company",
    "",
    `- [About ${company.name}](${url("/about")})`,
    `- [Contact](${url("/contact")})`,
    `- [Equipment catalog](${url("/shop")})`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

interface Company {
  name: string;
  city: string;
  country: string;
  serviceArea: string;
  phones: { label: string; number: string }[];
  email: string;
  facebook: string;
  instagram: string;
  legalName: string;
  logoPath: string;
  description: string;
}

const phoneLabels = process.env.VOLTNET_PHONE?.split(",").map((phone) => phone.trim()).filter(Boolean);

export const company: Company = {
  name: "VoltNet",
  city: "თბილისი",
  country: "საქართველო",
  serviceArea: "თბილისი და მსხვილი პროექტები საქართველოს მასშტაბით",
  phones: (phoneLabels?.length ? phoneLabels : ["+995 544 55 84 44", "+995 544 557 444"])
    .map((label) => ({ label, number: label.replace(/[^+\d]/g, "") })),
  email: process.env.VOLTNET_EMAIL?.trim() || "info@voltnet.ge",
  facebook: "https://www.facebook.com/Voltnetelectrics",
  instagram: "https://www.instagram.com/voltnetelectrics/",
  // TODO: Add owner-approved registration information.
  legalName: "",
  logoPath: "/images/voltnet-wordmark.svg",
  description: "ელექტროსამონტაჟო სამუშაოები და სუსტი დენების სისტემები და ელექტრომობილის დამტენების მონტაჟი საცხოვრებელი და კომერციული ობიექტებისთვის თბილისში და საქართველოს მასშტაბით.",
};

export const primaryPhone = company.phones[0];

/** schema.org address: no street, VoltNet has no office. Google requires it on every LocalBusiness item. */
export const addressSchema = { "@type": "PostalAddress", addressLocality: "Tbilisi", addressRegion: "Tbilisi", addressCountry: "GE" };

/** schema.org areaServed: all of Tbilisi and Mtskheta (team based in Dighomi, Tbilisi). */
export const serviceAreaSchema = [
  { "@type": "City", name: "Tbilisi" },
  { "@type": "City", name: "Mtskheta" },
  { "@type": "Place", name: "Dighomi", containedInPlace: { "@type": "City", name: "Tbilisi" } },
  { "@type": "Country", name: "Georgia" },
];

export function whatsappUrl(number: string, text?: string) {
  return `https://wa.me/${number.replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

/** Inline links for call-out and chandelier pricing paragraphs. */
export function callOutContacts(message: string) {
  const phones = company.phones.map(({ label, number }) => `[${label}](tel:${number})`);
  if (company.phones[0]) phones.push(`[WhatsApp](${whatsappUrl(company.phones[0].number, message)})`);
  return phones.join(" · ");
}

export const hasPublicContact = company.phones.length > 0 || Boolean(company.email);

export const siteUrl = new URL(process.env.SITE_URL?.trim() || "https://voltnet.ge");

if (
  !["http:", "https:"].includes(siteUrl.protocol) ||
  siteUrl.href !== `${siteUrl.origin}/`
) {
  throw new Error("SITE_URL must be an HTTP or HTTPS origin without a path, query string, or fragment.");
}

const schemaUrl = (path: string) => new URL(path, siteUrl).href;

/** Company fields shared by every schema.org item that names VoltNet, in all languages. */
export const organizationSchema = {
  "@id": `${siteUrl.href}#business`,
  name: company.name,
  ...(company.legalName && { legalName: company.legalName }),
  url: siteUrl.href,
  logo: schemaUrl("/images/voltnet-icon-512.png"),
  // Real photos of our own work only, never illustrations.
  image: ["/images/projects/ev-charger-vashlijvari/cover.webp", "/images/work/apartment-panel.webp", "/images/work/apartment-ceiling-wiring.webp"].map(schemaUrl),
  ...(company.phones.length && { telephone: company.phones[0].number }),
  ...(company.email && { email: company.email }),
  sameAs: [company.facebook, company.instagram],
  address: addressSchema,
  contactPoint: company.phones.map(({ number }) => ({ "@type": "ContactPoint", telephone: number, contactType: "customer service", areaServed: "GE" })),
};

/** The same company as a local business. Price and hours repeat the electrician call-out page: change them together. */
export const businessSchema = {
  "@type": "Electrician",
  ...organizationSchema,
  priceRange: "100+ ₾",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "09:00:00",
    // Midnight. Google documents 23:59 as the end of the day.
    closes: "23:59:00",
  },
  areaServed: serviceAreaSchema,
};

const vercelTarget = process.env.VERCEL_TARGET_ENV || process.env.VERCEL_ENV;
export const allowIndexing = siteUrl.protocol === "https:" &&
  (vercelTarget ? vercelTarget === "production" : process.env.SITE_INDEXABLE === "true");

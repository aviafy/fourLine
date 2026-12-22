interface Company {
  name: string;
  city: string;
  country: string;
  serviceArea: string;
  phones: { label: string; number: string }[];
  email: string;
  facebook: string;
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
  phones: (phoneLabels?.length ? phoneLabels : ["+995 544 557 444", "+995 544 558 444"])
    .map((label) => ({ label, number: label.replace(/[^+\d]/g, "") })),
  email: process.env.VOLTNET_EMAIL?.trim() || "info@voltnet.ge",
  facebook: "https://www.facebook.com/Voltnetelectrics",
  // TODO: Add owner-approved registration information.
  legalName: "",
  logoPath: "/images/voltnet-wordmark.svg",
  description: "ელექტროსამონტაჟო სამუშაოები და სუსტი დენების სისტემები და ელექტრომობილის დამტენების მონტაჟი საცხოვრებელი და კომერციული ობიექტებისთვის თბილისში და საქართველოს მასშტაბით.",
};

/** schema.org address: no street, VoltNet has no office. Google requires it on every LocalBusiness item. */
export const addressSchema = { "@type": "PostalAddress", addressLocality: "Tbilisi", addressCountry: "GE" };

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

export const hasPublicContact = company.phones.length > 0 || Boolean(company.email);

export const siteUrl = new URL(process.env.SITE_URL?.trim() || "https://voltnet.ge");

if (
  !["http:", "https:"].includes(siteUrl.protocol) ||
  siteUrl.href !== `${siteUrl.origin}/`
) {
  throw new Error("SITE_URL must be an HTTP or HTTPS origin without a path, query string, or fragment.");
}

const vercelTarget = process.env.VERCEL_TARGET_ENV || process.env.VERCEL_ENV;
export const allowIndexing = siteUrl.protocol === "https:" &&
  (vercelTarget ? vercelTarget === "production" : process.env.SITE_INDEXABLE === "true");

import { articles } from "@/data/articles";
import { company, siteUrl } from "@/data/company";
import { publishedProjects } from "@/data/projects";
import { serviceContent } from "@/data/service-content";
import { services } from "@/data/services";

export const dynamic = "force-static";

export function GET() {
  const url = (path: string) => new URL(path, siteUrl).href;
  const lines = [
    `# ${company.name}`,
    "",
    `> ${company.name} is an electrical and low-voltage installation contractor in Tbilisi, Georgia. ${company.description}`,
    "",
    `- Location: Tbilisi, Georgia. Service area: ${company.serviceArea}.`,
    `- Phone: ${company.phones.map(({ label }) => label).join(", ")}`,
    ...(company.email ? [`- Email: ${company.email}`] : []),
    "- Language of the website: Georgian.",
    "- Clients: developers, general contractors, offices, shops, residential buildings and private homes.",
    `- EV charging: ${company.name} installs electric vehicle chargers (wallbox, Type 2 and GB/T) in private homes, apartment-building parking garages and businesses in Tbilisi and Mtskheta (team based in Dighomi, Tbilisi): ${url("/services/ev-charger-installation")}`,
    "",
    "## Services",
    "",
    ...services.map(({ slug, title, summary }) => `- [${serviceContent[slug]?.seoTitle ?? title}](${url(`/services/${slug}`)}): ${summary}`),
    "",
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

import type { ImageAsset } from "@/data/images";
import type { ServiceFaq, ServiceSection } from "@/data/service-content";

/** Text of one service page. Slug and price numbers come from the Georgian data. */
export interface ServiceText {
  title: string;
  /** Search description. */
  description: string;
  shortTitle: string;
  summary: string;
  introduction: string;
  scope: string[];
  /** Real photo of our own or the founders' work, never an illustration. Left out until there is one that fits. */
  image?: ImageAsset;
  aside?: { title: string; text: string };
  audience: string[];
  sections: ServiceSection[];
  /** Heading and text above the photos; without it a general heading is shown. */
  work?: { heading: string; text: string };
  photos?: { src: string; alt: string; caption: string }[];
  /** Row order must match the Georgian table: the numbers are taken from there. */
  priceTable?: { heading: string; columns: string[]; rows: string[]; note: string };
  faq: ServiceFaq[];
}

export interface ProjectText {
  name: string;
  location: string;
  buildingType?: string;
  overview: string;
  scope: string[];
  systems: string[];
  cover: ImageAsset;
  gallery: ImageAsset[];
}

interface PageText { title: string; description: string; label: string; heading: string; introduction: string }

export interface SiteText {
  from: (price: string) => string;
  onRequest: string;
  updated: string;
  common: {
    home: string; breadcrumbs: string; services: string; projects: string; about: string; contact: string;
    contactUs: string; allServices: string; otherServices: string; relatedProjects: string; faqLabel: string; faq: string;
    work: string; scope: string; ourWork: string; audience: string; priceLink: string; viewPortfolio: string;
    location: string; buildingType: string; overview: string; systems: string; gallery: string; fullSize: string;
    founderProjects: string; founderProjectsText: string; companyProjects: string; companyProjectsText: string;
  };
  banner: { label: string; heading: string; text: string };
  footer: { text: string; city: string };
  partners: { label: string; heading: string; text: string; descriptions: Record<string, string> };
  founders: { label: string; heading: string; text: string; more: string; people: Record<string, { name: string; position: string; portraitAlt: string; short: string; full: string[] }> };
  home: {
    title: string; description: string; headline: [string, string]; lead: string; hero: ImageAsset;
    tiles: Record<string, string>;
    callOut: { heading: string; text: string; more: string };
    ev: { heading: string; text: string; more: string };
    intro: { heading: string; text: string; link: string };
    portfolio: { label: string; heading: string };
    why: { label: string; heading: string; image: ImageAsset; reasons: { title: string; text: string }[] };
    process: { label: string; heading: string; steps: { title: string; text: string }[] };
  };
  aboutPage: PageText & { how: { label: string; heading: string; paragraphs: string[] } };
  servicesPage: PageText & { sections: ServiceSection[] };
  projectsPage: PageText & { sections: ServiceSection[] };
  contactPage: PageText & { details: string; place: string; area: string };
}

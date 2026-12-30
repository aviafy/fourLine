import type { ImageAsset } from "./images";

export type ProjectOrigin = "voltnet" | "founders";

export interface Project {
  slug: string;
  name: string;
  origin: ProjectOrigin;
  status: "placeholder" | "published";
  featured?: boolean;
  buildingType?: string;
  location?: string;
  overview?: string;
  services: string[];
  scope: string[];
  systems: string[];
  challenges?: string;
  solutions?: string;
  cover?: ImageAsset;
  gallery: ImageAsset[];
  relatedProjects?: string[];
}

export const projectOrigins: Record<ProjectOrigin, { label: string; description: string }> = {
  founders: {
    label: "დამფუძნებლების გამოცდილება",
    description: "დამფუძნებლების მიერ VoltNet-ის შექმნამდე შესრულებული სამუშაოები.",
  },
  voltnet: {
    label: "VoltNet-ის პროექტები",
    description: "კომპანიის სახელით შესრულებული სამუშაოები.",
  },
};

export const projects: Project[] = [
  {
    slug: "ev-charger-tbilisi",
    name: "ელექტრომობილის დამტენი კედლის ყუთში, თბილისი",
    origin: "voltnet",
    status: "published",
    location: "თბილისი",
    overview: "EV დამტენის მონტაჟი თბილისში, დეკემბერი 2026. EVDANCE დამტენი 32A-ზე, კედელზე დაცულ, ჩასაკეტ ყუთში, ცალკე ავტომატითა და სამრეწველო როზეტით.",
    services: ["ev-charger-installation"],
    scope: [
      "EVDANCE დამტენის მონტაჟი კედელზე, ჩასაკეტ ყუთში.",
      "ცალკე ავტომატისა და სამრეწველო როზეტის დაყენება.",
      "დამტენის ჩართვა 32A-ზე.",
    ],
    systems: ["ელექტრომობილის დამტენი EVDANCE, 32A"],
    cover: { src: "/images/projects/ev-charger-tbilisi/box-wall.webp", alt: "EVDANCE-ის ელექტრომობილის დამტენი კედელზე დამაგრებულ ღია ყუთში, თბილისი", position: "center 48%" },
    gallery: [
      { src: "/images/projects/ev-charger-tbilisi/box-wall.webp", alt: "EVDANCE-ის ელექტრომობილის დამტენი კედელზე დამაგრებულ ღია ყუთში, თბილისი", position: "center 48%" },
      { src: "/images/projects/ev-charger-tbilisi/box-open.webp", alt: "EVDANCE-ის დამტენი ღია ყუთში: ეკრანზე 32A, გვერდით ავტომატი და ლურჯი სამრეწველო როზეტი", position: "center 40%" },
      { src: "/images/projects/ev-charger-tbilisi/box-blue.webp", alt: "ჩართული EVDANCE დამტენი ლურჯი განათებით, ავტომატი და სამრეწველო როზეტი ყუთში", position: "center 38%" },
    ],
  },
  {
    slug: "ev-charger-vashlijvari",
    name: "ელექტრომობილის დამტენი ვაშლიჯვარში",
    origin: "voltnet",
    status: "published",
    featured: true,
    location: "თბილისი, ვაშლიჯვარი",
    overview: "ვაშლიჯვარში ელექტრომობილის ძველი დამტენი მანქანას კარგად ვერ ტენიდა და ხურდებოდა, ამიტომ უკეთესი ხარისხის სამფაზა დამტენით, EVDANCE-ით შევცვალეთ. ლითონის კარადა ადგილზე უკვე იდგა და ახალი დამტენი მასში მოვათავსეთ. ეკრანზე ჩანს 32 ამპერი და სამივე ფაზის ძაბვა.",
    services: ["ev-charger-installation"],
    scope: [
      "არსებული დამტენის შეცვლა ახლით.",
      "ახალი დამტენის დაყენება არსებულ ლითონის კარადაში.",
      "ახალი დამტენის ჩართვა.",
    ],
    systems: ["ელექტრომობილის დამტენი EVDANCE, 32 ა, სამფაზა"],
    cover: { src: "/images/projects/ev-charger-vashlijvari/cover.webp", alt: "EVDANCE-ის ელექტრომობილის დამტენი ღია ლითონის კარადაში, მწვანე ღობესთან, ვაშლიჯვარი", position: "center bottom" },
    gallery: [
      { src: "/images/projects/ev-charger-vashlijvari/charger.webp", alt: "EVDANCE-ის დამტენი ახლოდან: ეკრანზე 32 ამპერი და სამი ფაზის ძაბვა, გვერდით წითელი სამრეწველო როზეტი", position: "center 22%" },
      { src: "/images/projects/ev-charger-vashlijvari/cabinet.webp", alt: "ლითონის კარადა ელექტრომობილის დამტენით და სამფაზა როზეტით", position: "center bottom" },
    ],
  },
  {
    slug: "batumi-school-21",
    name: "ბათუმის №21 საჯარო სკოლა",
    origin: "founders",
    status: "published",
    featured: true,
    buildingType: "საგანმანათლებლო დაწესებულება",
    location: "ბათუმი, დემეტრე თავდადებულის ქუჩა №61",
    overview: "ბათუმის №21 საჯარო სკოლის ახალ შენობაში შესრულდა სრული ელექტროსამონტაჟო სამუშაოები და მოეწყო საკომუნიკაციო და უსაფრთხოების სისტემები. სამუშაოების დასრულების შემდეგ ობიექტი 112-მა ჩაიბარა.",
    services: ["electrical-installation", "distribution-panels", "fire-safety", "low-voltage", "network-infrastructure", "generator-installation", "complete-building-systems"],
    scope: [
      "შენობის სრული ელექტრომონტაჟი და ვენტილაციის მართვის ფარების აწყობა.",
      "ლიფტის შახტსა და კიბის უჯრედში ჰაერის დაწნევის ვენტილატორების მოწყობა.",
      "სახანძრო დეტექციის, ინტერნეტისა და ვიდეომეთვალყურეობის ქსელების კაბელირება და მოწყობა.",
      "გენერატორზე ავტომატური გადართვის ფარის (ATS) აწყობა და გამოცდა.",
    ],
    systems: [
      "ელექტრომომარაგება და განათება",
      "ვენტილაციის მართვა და ჰაერის დაწნევა",
      "ხანძრის აღმოჩენა და შეტყობინება",
      "ინტერნეტის ქსელი და ვიდეომეთვალყურეობის კამერები",
      "სარეზერვო კვებაზე ავტომატური გადართვა (ATS)",
    ],
    cover: { src: "/images/projects/batumi-school-21/cover.webp", alt: "ბათუმის №21 საჯარო სკოლის ფასადი ქუჩის მხრიდან", position: "center 43%" },
    gallery: [
      { src: "/images/projects/batumi-school-21/computer-room.webp", alt: "სკოლის დასრულებული კომპიუტერების ოთახი მოწყობილი სამუშაო ადგილებითა და ჭერის განათებით", position: "center 62%" },
      { src: "/images/projects/batumi-school-21/interior-lighting.webp", alt: "დასრულებული შიდა სივრცე ჩართული ჭერის განათებით" },
      { src: "/images/projects/batumi-school-21/ceiling-installation.webp", alt: "ჭერის განათება და სავენტილაციო არხი სამონტაჟო სამუშაოებისას" },
      { src: "/images/projects/batumi-school-21/cable-routes.webp", alt: "ჭერთან გაყვანილი კაბელები და სავენტილაციო არხი" },
      { src: "/images/projects/batumi-school-21/network-cabinet.webp", alt: "საკომუნიკაციო კარადა დამონტაჟებული მოწყობილობებითა და კაბელებით" },
      { src: "/images/projects/batumi-school-21/distribution-panel.webp", alt: "ელექტროგამანაწილებელი ფარი ავტომატური ამომრთველების ორი რიგით" },
      { src: "/images/projects/batumi-school-21/control-panel.webp", alt: "მართვის ფარის შიდა მოწყობილობები და სადენები" },
      { src: "/images/projects/batumi-school-21/transfer-switch.webp", alt: "გენერატორზე ავტომატური გადართვის ფარი (ATS)" },
      { src: "/images/projects/batumi-school-21/generator-controls.webp", alt: "გენერატორის მართვის ფარის შიდა მოწყობილობები" },
      { src: "/images/projects/batumi-school-21/generator.webp", alt: "სარეზერვო გენერატორი და მისი მართვის ეკრანი" },
    ],
  },
  {
    slug: "tbilisi-school-218",
    name: "სსიპ ქალაქ თბილისის №218 საჯარო სკოლა",
    origin: "founders",
    status: "published",
    featured: true,
    buildingType: "საგანმანათლებლო დაწესებულება",
    location: "თბილისი",
    overview: "თბილისის №218 საჯარო სკოლაში მოეწყო ლითონის საკაბელო არხები და სრულად აეწყო სახანძრო დეტექტორების წრედი, კაბელების გაყვანიდან დეტექტორების შეერთებამდე. პროექტი ასევე მოიცავდა ვიდეომეთვალყურეობის სისტემის მონტაჟსა და სკოლის ინტერნეტის ქსელის სრულად მოწყობას.",
    services: ["electrical-installation", "fire-safety", "low-voltage", "network-infrastructure"],
    scope: [
      "ლითონის საკაბელო არხების მონტაჟი.",
      "სახანძრო დეტექტორების კაბელების გაყვანა და სრული წრედის შეერთება.",
      "ვიდეომეთვალყურეობის სისტემის მოწყობა.",
      "ინტერნეტის ქსელის სრულად მოწყობა.",
    ],
    systems: ["სახანძრო დეტექცია", "ვიდეომეთვალყურეობა", "ინტერნეტის ქსელი"],
    cover: { src: "/images/projects/tbilisi-school-218/cover.webp", alt: "თბილისის №218 საჯარო სკოლის შიდა სივრცე ლურჯი კედლითა და ჭერის განათებით" },
    gallery: [
      { src: "/images/projects/tbilisi-school-218/metal-cable-trays.webp", alt: "ბეტონის ჭერზე დამაგრებული ლითონის საკაბელო არხები და კაბელები" },
      { src: "/images/projects/tbilisi-school-218/ceiling-cable-route.webp", alt: "ფანჯრის თავზე, ბეტონის ჭერთან გაყვანილი საკაბელო ტრასა", position: "center 32%" },
      { src: "/images/projects/tbilisi-school-218/ceiling-cabling.webp", alt: "სამონტაჟო სამუშაოებისას ჭერსა და კედელზე გაყვანილი კაბელები", position: "center 30%" },
      { src: "/images/projects/tbilisi-school-218/equipment-cabinet.webp", alt: "ღია სამონტაჟო კარადა მოწყობილობებითა და კაბელებით" },
      { src: "/images/projects/tbilisi-school-218/wall-mounted-panels.webp", alt: "კედელზე დამაგრებული ფარები და მათთან მიყვანილი საკაბელო მილები" },
      { src: "/images/projects/tbilisi-school-218/distribution-panel.webp", alt: "ღია ელექტროგამანაწილებელი ფარი ავტომატური ამომრთველებით" },
      { src: "/images/projects/tbilisi-school-218/breaker-connections.webp", alt: "ავტომატურ ამომრთველთან შეერთებული კაბელები ახლო ხედით" },
    ],
  },
  // TODO: Replace reserved entries with documented projects. Approve publication after verifying attribution and assets.
  { slug: "founder-experience", name: "დამფუძნებლების გამოცდილება", origin: "founders", status: "placeholder", services: [], scope: [], systems: [], gallery: [] },
  { slug: "voltnet-portfolio", name: "VoltNet-ის პროექტები", origin: "voltnet", status: "placeholder", services: [], scope: [], systems: [], gallery: [] },
];

export function isPublishedProject(project: Project) {
  return project.status === "published" && Boolean(
    project.location && project.overview && project.scope.length &&
    project.systems.length && project.cover && !project.cover.illustrative,
  );
}

export const publishedProjects = projects.filter(isPublishedProject);

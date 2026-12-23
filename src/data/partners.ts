export type Partner = {
  name: string;
  url: string;
  description: string;
  /** Path under /public. Without a logo only the name is shown. */
  logo?: { src: string; width: number; height: number };
};

export const partners: Partner[] = [
  {
    name: "EV Store",
    url: "https://evstore.ge",
    description: "EVSTORE გთავაზობთ ელექტრომობილების დამტენების, გადამყვანების, სადენებისა და აქსესუარების ფართო არჩევანს და პროფესიონალურ კონსულტაციას.",
    logo: { src: "/images/partners/evstore.svg", width: 1103, height: 387 },
  },
];

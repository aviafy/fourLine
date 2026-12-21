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
    description: "ელექტრომობილის დამტენების, კაბელებისა და აქსესუარების ონლაინ მაღაზია საქართველოში.",
  },
];

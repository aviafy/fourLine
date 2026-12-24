export interface ImageAsset {
  src: string;
  alt: string;
  illustrative?: boolean;
  /** Short note shown on the photo, for example whose work it is. */
  caption?: string;
  position?: string;
}

export const imagery = {
  hero: { src: "/images/engineering-hero.webp", alt: "თანამედროვე შენობის საინჟინრო ჭრილი ელექტროგაყვანილობითა და საკაბელო არხებით", illustrative: true },
  facade: { src: "/images/facade.webp", alt: "ორი ბეტონის ფასადის გეომეტრია ქვედა ხედიდან", illustrative: true },
  conduit: { src: "/images/conduit.webp", alt: "საკაბელო არხები ბეტონის დერეფნის ჭერზე", illustrative: true },
  panels: { src: "/images/panels.webp", alt: "ელექტროგამანაწილებელი ფარების რიგი ტექნიკურ ოთახში", illustrative: true },
  fire: { src: "/images/alarm.webp", alt: "კვამლის დეტექტორი ჭერზე და სახანძრო განგაშის ღილაკი კედელზე", illustrative: true, position: "center 18%" },
  access: { src: "/images/access-control.webp", alt: "ვიდეოკამერა და დაშვების ბარათის წამკითხველი ოფისის შესასვლელთან", illustrative: true, position: "center 20%" },
  evCharger: { src: "/images/ev-charger.webp", alt: "ელექტრომობილი იტენება კედლის დამტენით (wallbox) პარკინგში, დამტენი ცალკე ხაზით უერთდება ელექტროფარს", illustrative: true },
  evChargerWork: { src: "/images/projects/ev-charger-vashlijvari/cover.webp", alt: "VoltNet-ის დაყენებული ელექტრომობილის დამტენი EVDANCE, ვაშლიჯვარი", position: "center bottom" },
  backupPower: { src: "/images/work/ats-panel.webp", alt: "სარეზერვო კვების ფარი ავტომატური გადამრთველით (ATS), VoltNet-ის ნამუშევარი", position: "center 45%" },
  apartmentPanel: { src: "/images/work/apartment-panel.webp", alt: "ბინის ელექტროფარი Schneider-ის ავტომატებით და მარკირებული ხაზებით, VoltNet-ის ნამუშევარი", position: "center 70%" },
  apartmentCeiling: { src: "/images/work/apartment-ceiling-wiring.webp", alt: "ახალ ბინაში ჭერზე გაყვანილი კაბელები გოფრირებულ მილებში და განშტოების კოლოფები, VoltNet-ის ნამუშევარი", position: "center 35%" },
  network: { src: "/images/network.webp", alt: "სტრუქტურირებული კაბელები ქსელის კარადაში", illustrative: true },
  vacancies: { src: "/images/vacancies-hero.webp", alt: "გამოცდილი ელექტრიკოსი ახალგაზრდა სტაჟიორს ელექტროფარის ავტომატებს უხსნის", illustrative: true },
} satisfies Record<string, ImageAsset>;

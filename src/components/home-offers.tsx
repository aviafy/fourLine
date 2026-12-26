import Link from "next/link";
import { ArrowUpRight, Calculator, EvCharger, Plug } from "lucide-react";
import { apartmentCalculatorPath } from "@/data/apartment-prices";
import { dictionary } from "@/i18n";
import { localPath, type Locale } from "@/i18n/config";

const georgian = {
  callOut: {
    heading: "ელექტრიკი გამოძახებით თბილისში",
    text: "როზეტი, ავტომატი, ჭაღის დაკიდება, დენის გათიშვა. 100 ₾-დან, ყოველდღე 9:00–24:00.",
    more: "ელექტრიკის გამოძახება",
  },
  ev: {
    heading: "ელექტრომობილის დამტენის მონტაჟი",
    text: "სახლში, კორპუსის პარკინგსა და ბიზნესში. ყველა ბრენდი, Type 2 და GB/T. მონტაჟი 250 ₾-დან.",
    more: "დეტალურად",
  },
};

export function HomeOffers({ locale }: { locale: Locale }) {
  const { callOut, ev } = locale === "ka" ? georgian : dictionary(locale).site.home;
  const offers = [
    ...(locale === "ka" ? [{
      heading: "რა დაჯდება თქვენი ბინის ელექტროგაყვანილობა?",
      text: "ნახეთ ხელობის საწყისი ფასი და მოითხოვეთ ინდივიდუალური შეთავაზება.",
      more: "გამოთვალეთ ფასი",
      path: apartmentCalculatorPath,
      Icon: Calculator,
      id: "calculator-band",
    }] : []),
    { ...callOut, path: "/services/electrician-call-out", Icon: Plug, id: "call-out-band" },
    { ...ev, path: "/services/ev-charger-installation", Icon: EvCharger, id: "ev-band" },
  ];
  return offers.map(({ heading, text, more, path, Icon, id }) => (
    <section key={id} className={`offer-band ${id}`} aria-labelledby={`${id}-title`}>
      <div className="container offer-band-inner">
        <span className="offer-band-icon"><Icon size={30} strokeWidth={1.6} aria-hidden /></span>
        <div>
          <h2 id={`${id}-title`}>{heading}</h2>
          <p>{text.replaceAll(" ₾", "\u00a0₾")}</p>
        </div>
        <Link className="button" href={localPath(locale, path)}>{more} <ArrowUpRight size={17} aria-hidden /></Link>
      </div>
    </section>
  ));
}

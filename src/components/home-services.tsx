import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { dictionary } from "@/i18n";
import { localPath, type Locale } from "@/i18n/config";
import { RichText } from "./rich-text";
import styles from "./home-services.module.css";

export interface HomeServicesText {
  cards: { slug: string; title: string; text: string }[];
  smallJobs: string;
}

const georgian: HomeServicesText = {
  cards: [
    { slug: "ev-charger-installation", title: "EV დამტენები", text: "სახლში, სადარბაზოში, ბიზნესში. ყველა ბრენდი, Type 2 და GB/T. 250 ₾-დან." },
    { slug: "solar-panels", title: "მზის პანელები", text: "სახურავზე მონტაჟი, ინვერტორი, ბატარეა, მიერთება." },
    // The backup power page covers UPS and inverters only, so the generator links to its own page.
    { slug: "backup-power", title: "სარეზერვო კვება", text: "[გენერატორი ავტომატური გადამრთველით (ATS)](/services/generator-installation), UPS და ინვერტორი." },
    { slug: "cctv-installation", title: "ვიდეოკონტროლი და უსაფრთხოება", text: "კამერები ტელეფონით ნახვით, დომოფონი, დაშვების კონტროლი." },
    { slug: "apartment-wiring", title: "თეთრი კარკასის სრული დაქსელვა", text: "გაყვანილობა, ფარი და სუსტი დენები ერთად. 1200 ₾-დან." },
    { slug: "fire-safety", title: "ხანძრის სიგნალიზაცია და ქსელები", text: "შენობებისა და ბიზნესისთვის." },
  ],
  smallJobs: "ელექტრიკოსი: დიაგნოსტიკა და სწრაფი შეკეთება: დენის გათიშვა, ავტომატი, როზეტი, ჭაღი. 100 ₾-დან, ყოველდღე 9:00–24:00.",
};

export function HomeServices({ locale, label }: { locale: Locale; label: string }) {
  const { cards, smallJobs } = locale === "ka" ? georgian : dictionary(locale).site.home.services;
  const keepPrice = (text: string) => text.replaceAll(" ₾", "\u00a0₾");
  return (
    <section className={`services-home ${styles.section}`} aria-label={label}>
      <div className="container">
        <ul className={styles.grid}>
          {cards.map(({ slug, title, text }) => (
            <li key={slug} className={styles.card}>
              <svg className={styles.art} viewBox="0 0 80 72" width="80" height="72" aria-hidden="true">
                <use href={`/images/service-icons.svg#${slug}`} />
              </svg>
              <ArrowUpRight className={styles.arrow} size={19} aria-hidden />
              <h2><Link href={localPath(locale, `/services/${slug}`)}>{title}</Link></h2>
              <p><RichText text={keepPrice(text)} locale={locale} /></p>
            </li>
          ))}
        </ul>
        <Link className={styles.smallJobs} href={localPath(locale, "/services/electrician-call-out")}>
          {keepPrice(smallJobs)}<ArrowUpRight size={16} aria-hidden />
        </Link>
      </div>
    </section>
  );
}

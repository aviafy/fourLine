import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { company, whatsappUrl } from "@/data/company";
import { imagery } from "@/data/images";
import { localPath, ui, type Locale } from "@/i18n/config";
import styles from "./home-hero.module.css";

const copy = {
  ka: {
    alt: imagery.hero.alt, caption: "საილუსტრაციო ვიზუალი",
    discuss: "პროექტის განხილვა", services: "სერვისები",
    network: "ქსელები", lighting: "განათება", panels: "ელექტროფარები",
  },
  en: {
    alt: "Cutaway of a modern building showing electrical wiring and cable trays", caption: "Illustration",
    discuss: "Discuss a project", services: "Services",
    network: "Networks", lighting: "Lighting", panels: "Distribution boards",
  },
  ru: {
    alt: "Современное здание в разрезе с электропроводкой и кабельными лотками", caption: "Иллюстрация",
    discuss: "Обсудить проект", services: "Услуги",
    network: "Сети", lighting: "Освещение", panels: "Электрощиты",
  },
};

const points = [
  ["network", "network-infrastructure"],
  ["lighting", "electrical-installation"],
  ["panels", "distribution-panels"],
] as const;

export function HomeHero({ locale, headline, lead }: {
  locale: Locale; headline: [string, string]; lead: string;
}) {
  const text = copy[locale];
  const phone = company.phones[0];

  return (
    <section className={styles.hero}>
      <div className={`container ${styles.content}`}>
        <div className={styles.copy}>
          <span className={styles.tagline} lang="en">Electrical &amp; low voltage systems</span>
          <h1>{headline[0]} <span>{headline[1]}</span></h1>
          <p>{lead}</p>
          <div className={styles.actions}>
            <Link className="button button-accent" href={localPath(locale, "/contact#proposal")}>{text.discuss}<ArrowUpRight size={17} aria-hidden /></Link>
            {phone && (
              <a className="button button-glass" href={whatsappUrl(phone.number, ui[locale].greeting)} target="_blank" rel="noopener">
                <MessageCircle size={18} aria-hidden />WhatsApp
              </a>
            )}
            <Link className="button button-glass" href={localPath(locale, "/services")}>{text.services}<ArrowUpRight size={17} aria-hidden /></Link>
          </div>
        </div>
      </div>
      <figure className={styles.drawing}>
        <Image src={imagery.hero.src} alt={text.alt} fill preload
          sizes="(max-width: 820px) 118vw, (max-width: 1150px) 960px, (max-width: 1600px) 80vw, 1260px" />
        {points.map(([key, slug]) => (
          <Link key={key} href={localPath(locale, `/services/${slug}`)} className={`${styles.point} ${styles[key]}`}>
            <span>{text[key]}<ArrowUpRight size={14} aria-hidden /></span>
          </Link>
        ))}
        <figcaption>{text.caption}</figcaption>
      </figure>
    </section>
  );
}

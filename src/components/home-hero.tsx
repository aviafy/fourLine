import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { company, whatsappUrl } from "@/data/company";
import { imagery } from "@/data/images";
import { localPath, ui, type Locale } from "@/i18n/config";
import styles from "./home-hero.module.css";

const copy = {
  ka: {
    alt: imagery.hero.alt, caption: "საილუსტრაციო ვიზუალი",
    services: "მომსახურება", projects: "პროექტები",
    network: "ქსელები", lighting: "განათება", panels: "ელექტროფარები",
  },
  en: {
    alt: "Cutaway of a modern building showing electrical wiring and cable trays", caption: "Illustration",
    services: "Services", projects: "Projects",
    network: "Networks", lighting: "Lighting", panels: "Distribution boards",
  },
  ru: {
    alt: "Современное здание в разрезе с электропроводкой и кабельными лотками", caption: "Иллюстрация",
    services: "Услуги", projects: "Проекты",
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
          {phone && (
            <div className={styles.contact}>
              <a className="button button-accent" href={`tel:${phone.number}`}><Phone size={18} aria-hidden />{phone.label}</a>
              <a className="button button-glass" href={whatsappUrl(phone.number, ui[locale].greeting)} target="_blank" rel="noopener">
                <MessageCircle size={18} aria-hidden />WhatsApp
              </a>
            </div>
          )}
          <div className={styles.browse}>
            <Link className="button button-accent" href={localPath(locale, "/services")}>{text.services}<ArrowUpRight size={17} aria-hidden /></Link>
            <Link className="button button-glass" href={localPath(locale, "/projects")}>{text.projects}<ArrowUpRight size={17} aria-hidden /></Link>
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

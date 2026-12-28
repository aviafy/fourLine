import Link from "next/link";
import { ArrowDown, MessageCircle, Phone } from "lucide-react";
import { company, whatsappUrl } from "@/data/company";
import { serviceContent, type ServiceContent } from "@/data/service-content";
import { dictionary } from "@/i18n";
import { localPath, type Locale } from "@/i18n/config";
import type { ImageAsset } from "@/data/images";
import { ContactBar } from "./contact-bar";
import { Photo } from "./shared";
import styles from "@/app/services/[slug]/service.module.css";

const copy = {
  ka: {
    details: "ფასის დეტალები", message: "გამარჯობა! მაინტერესებს",
    "electrician-call-out": "ყოველდღე, 9:00–24:00",
    "ev-charger-installation": "სახლში სტანდარტული მონტაჟი. დამტენი და მასალები ცალკე ითვლება.",
    "apartment-wiring": "40–60 მ² ბინის მინიმალური პაკეტი. მასალები ცალკე ითვლება.",
    "cctv-installation": "ერთი კამერის მონტაჟი. კამერა, ჩამწერი და კაბელი ცალკე ითვლება.",
    "generator-installation": "გენერატორის მიერთება ATS-ით, საორიენტაციო ფასი. მოწყობილობა, მასალები და დღგ ცალკე ითვლება.",
    "backup-power": "UPS-ის მონტაჟი, საორიენტაციო ფასი. UPS და მასალები ცალკე ითვლება.",
  },
  en: {
    details: "Pricing details", message: "Hello! I’d like to ask about",
    "electrician-call-out": "Every day, 9:00–24:00",
    "ev-charger-installation": "Standard home installation. Charger and materials are extra.",
    "apartment-wiring": "Basic wiring for a 40–60 m² apartment. Materials are extra.",
    "cctv-installation": "Installation of one camera. Camera, recorder and cable are extra.",
    "generator-installation": "Generator connection with an ATS, indicative price. Equipment, materials and VAT are extra.",
    "backup-power": "UPS installation, indicative price. The UPS and materials are extra.",
  },
  ru: {
    details: "Подробнее о цене", message: "Здравствуйте! Меня интересует",
    "electrician-call-out": "Ежедневно, 9:00–24:00",
    "ev-charger-installation": "Стандартный монтаж дома. Станция и материалы оплачиваются отдельно.",
    "apartment-wiring": "Базовая проводка для квартиры 40–60 м². Материалы оплачиваются отдельно.",
    "cctv-installation": "Монтаж одной камеры. Камера, регистратор и кабель оплачиваются отдельно.",
    "generator-installation": "Подключение генератора с АВР, ориентировочная цена. Оборудование, материалы и НДС оплачиваются отдельно.",
    "backup-power": "Монтаж ИБП, ориентировочная цена. ИБП и материалы оплачиваются отдельно.",
  },
};

/** Link the installation photo to the published work it depicts. */
export function ProjectPhoto({ locale, image, project }: {
  locale: Locale; image: ImageAsset; project: { slug: string; name: string };
}) {
  return (
    <Link className={styles.projectLink} href={localPath(locale, `/projects/${project.slug}`)}>
      <Photo image={{ ...image, caption: `${project.name} ↗` }} sizes="(max-width: 820px) 90vw, (max-width: 1340px) 43vw, 560px" preload />
    </Link>
  );
}

type Prices = NonNullable<ServiceContent["priceTable"]>;

function serviceMessage(locale: Locale, shortTitle: string) {
  return `${copy[locale].message} ${shortTitle}.`;
}

export function ServiceContactBar({ locale, shortTitle }: { locale: Locale; shortTitle: string }) {
  return <ContactBar locale={locale} number={company.phones[0]?.number} message={serviceMessage(locale, shortTitle)} />;
}

export function ServiceOffer({ locale, service, introduction, prices }: {
  locale: Locale;
  service: { slug: string; shortTitle: string };
  introduction: string;
  prices?: Prices;
}) {
  const text = copy[locale];
  const { slug, shortTitle } = service;
  const phone = company.phones[0];
  const amount = prices?.lowPrice ?? serviceContent[slug]?.startingPrice;
  const price = amount?.toLocaleString("en-US");
  const terms: Record<string, string> = text;
  return (
    <>
      {price && <div className={styles.offer}>
        <strong>{locale === "ka" ? `${price} ₾-დან` : dictionary(locale).site.from(price)}</strong>
        <span>{terms[slug]}</span>
        <a href="#pricing">{text.details}<ArrowDown size={15} aria-hidden /></a>
        {locale === "ka" && slug === "apartment-wiring" && <a href="#calculator">
          გამოთვალეთ ფასი<ArrowDown size={15} aria-hidden />
        </a>}
      </div>}
      <p>{introduction}</p>
      {phone && <div className={styles.actions}>
        <a className="button button-accent" href={`tel:${phone.number}`}><Phone size={16} aria-hidden />{phone.label}</a>
        <a className="button button-outline" href={whatsappUrl(phone.number, serviceMessage(locale, shortTitle))} target="_blank" rel="noopener">
          <MessageCircle size={17} aria-hidden />WhatsApp
        </a>
      </div>}
    </>
  );
}

export function PriceTable({ prices }: { prices: Prices }) {
  const { heading, columns, rows, note } = prices;
  return (
    <div id="pricing" className={styles.block}>
      <h2 id="price-title">{heading}</h2>
      <div className={styles.tableWrap}>
        <table className={styles.priceTable} aria-labelledby="price-title">
          <thead><tr>{columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
          <tbody>{rows.map(({ label, values }) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {values.map((value, index) => (
                <td key={columns[index + 1]}>
                  <span aria-hidden>{columns[index + 1]}</span>
                  {value}
                </td>
              ))}
            </tr>
          ))}</tbody>
        </table>
      </div>
      <p>{note}</p>
    </div>
  );
}

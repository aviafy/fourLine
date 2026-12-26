import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { company } from "@/data/company";
import { foreignNavigation, navigation } from "@/data/navigation";
import { services } from "@/data/services";
import { dictionary, localServices } from "@/i18n";
import { localPath, ui, type Locale } from "@/i18n/config";
import styles from "./site-footer.module.css";

const labels = {
  ka: { company: "კომპანია", discuss: "პროექტის განხილვა", privacy: "კონფიდენციალურობა", top: "თავში დაბრუნება" },
  en: { company: "Company", discuss: "Discuss a project", privacy: "Privacy (Georgian)", top: "Back to top" },
  ru: { company: "Компания", discuss: "Обсудить проект", privacy: "Конфиденциальность (на грузинском)", top: "Наверх" },
};

const companyPages = ["/about", "/projects", "/shop", "/blog", "/vacancies"];
const featured = ["electrical-installation", "distribution-panels", "cctv-installation", "ev-charger-installation"];

function SocialLinks() {
  return (
    <div className={styles.social}>
      <a href={company.facebook} target="_blank" rel="noopener" aria-label="Facebook">
        <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true" fill="currentColor">
          <path d="M14.2 22v-9h3l.5-3.5h-3.5V7.2c0-1 .3-1.8 1.8-1.8h1.9V2.2c-.4-.1-1.5-.2-2.8-.2-3 0-5 1.8-5 5.1v2.4H7V13h3.1v9z" />
        </svg>
      </a>
      <a href={company.instagram} target="_blank" rel="noopener" aria-label="Instagram">
        <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4.25" />
          <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      </a>
    </div>
  );
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const text = labels[locale];
  const site = locale === "ka" ? null : dictionary(locale).site;
  const links = locale === "ka" ? navigation : foreignNavigation[locale];
  const menu = companyPages.map((path) => links.find(({ href }) => href === path)).filter((item) => item !== undefined);
  const offerings = locale === "ka" ? services : localServices(locale);
  const path = (href: string) => localPath(locale, href);
  const contact = site?.common.contact ?? "კონტაქტი";

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.identity}>
            <Link className={styles.logo} href={path("/")} aria-label={`${company.name} — ${ui[locale].home}`}>
              <Image src={company.logoPath} width={600} height={96} alt={company.name} unoptimized />
            </Link>
            <p>{site?.footer.text ?? "ელექტრო და საინჟინრო სისტემები მშენებლობისთვის."}</p>
            <SocialLinks />
          </div>

          <nav className={styles.services} aria-labelledby="footer-services">
            <h2 id="footer-services">{site?.common.services ?? "მომსახურება"}</h2>
            <ul>
              {offerings.filter(({ slug }) => featured.includes(slug)).map(({ slug, shortTitle }) => (
                <li key={slug}><Link href={path(`/services/${slug}`)}>{shortTitle}</Link></li>
              ))}
              <li><Link className={styles.action} href={path("/services")}>
                {site?.common.allServices ?? "ყველა სერვისი"}<ArrowUpRight size={16} aria-hidden />
              </Link></li>
            </ul>
          </nav>

          <nav className={styles.company} aria-labelledby="footer-company">
            <h2 id="footer-company">{text.company}</h2>
            <ul>
              {site && <li><Link href={path("/")}>{site.common.home}</Link></li>}
              {menu.map(({ href, label }) => <li key={href}><Link href={path(href)}>{label}</Link></li>)}
              {site && <li><Link href={path("/contact")}>{contact}</Link></li>}
            </ul>
          </nav>

          <div className={styles.contact}>
            <h2><Link href={path("/contact")}>{contact}</Link></h2>
            <address>
              {company.phones.map(({ label, number }) => (
                <a key={number} className={styles.phone} href={`tel:${number}`}><Phone size={16} aria-hidden />{label}</a>
              ))}
              {company.email && <a href={`mailto:${company.email}`}><Mail size={16} aria-hidden />{company.email}</a>}
              <span><MapPin size={16} aria-hidden />{site?.footer.city ?? `${company.city}, ${company.country}`}</span>
            </address>
            <Link className={styles.action} href={path("/contact#proposal")}>{text.discuss}<ArrowUpRight size={16} aria-hidden /></Link>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} {company.name}</span>
          <Link href="/privacy" hrefLang="ka">{text.privacy}</Link>
          <a className={styles.top} href="#top" aria-label={text.top}>
            <span>{text.top}</span><ArrowUp size={18} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}

// Shared parts of the English and Russian pages.
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { company } from "@/data/company";
import { founders } from "@/data/founders";
import { partners } from "@/data/partners";
import { dictionary, localServices, type LocalProject } from "@/i18n";
import { localPath, ui, type ForeignLocale } from "@/i18n/config";
import { Breadcrumbs, Label, Photo, TextLink } from "./shared";
import { Brand } from "./site-header";

interface LocaleProps { locale: ForeignLocale }

export function LocalBreadcrumbs({ locale, items }: LocaleProps & { items: { path: string; label: string }[] }) {
  const { common } = dictionary(locale).site;
  return <Breadcrumbs label={common.breadcrumbs} home={{ href: localPath(locale, "/"), label: common.home }}
    items={items.map(({ path, label }) => ({ href: localPath(locale, path), label }))} />;
}

export function LocalBanner({ locale }: LocaleProps) {
  const { banner, common } = dictionary(locale).site;
  return (
    <section className="proposal-banner">
      <div className="container proposal-inner">
        <div><Label>{banner.label}</Label><h2>{banner.heading}</h2><p>{banner.text}</p></div>
        <Link className="button button-accent" href={localPath(locale, "/contact")}>{common.contactUs}<ArrowUpRight size={18} aria-hidden /></Link>
      </div>
    </section>
  );
}

export function LocalFooter({ locale }: LocaleProps) {
  const { common, footer } = dictionary(locale).site;
  const links = [["/services", common.services], ["/projects", common.projects], ["/about", common.about], ["/contact", common.contact]];
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div><Brand name={company.name} logoPath={company.logoPath} locale={locale} /><p>{footer.text}</p></div>
          <nav aria-label={ui[locale].menu}><ul>{links.map(([path, label]) => <li key={path}><Link href={localPath(locale, path)}>{label}</Link></li>)}</ul></nav>
          <address>
            <p>{footer.city}</p>
            {company.phones.map(({ label, number }) => <a key={number} href={`tel:${number}`}>{label}</a>)}
            {company.email && <a href={`mailto:${company.email}`}>{company.email}</a>}
            <a href={company.facebook} target="_blank" rel="noopener">Facebook</a>
          </address>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} {company.name}</span>
          <Link href="/privacy" hrefLang="ka">{locale === "en" ? "Privacy (Georgian)" : "Конфиденциальность (на грузинском)"}</Link>
        </div>
      </div>
    </footer>
  );
}

export function LocalProjectCard({ locale, project }: LocaleProps & { project: LocalProject }) {
  const { common } = dictionary(locale).site;
  const names = new Map(localServices(locale).map(({ slug, shortTitle }) => [slug, shortTitle]));
  return (
    <article className="project-card">
      <Link href={localPath(locale, `/projects/${project.slug}`)}>
        <Photo image={project.cover} sizes="(max-width: 700px) 94vw, (max-width: 1340px) 45vw, 620px" />
        <div className="project-card-body">
          <div>
            <Label>{project.origin === "founders" ? common.founderProjects : common.companyProjects}</Label>
            <h3>{project.name}</h3>
            <p>{[project.location, project.buildingType, ...project.services.map((slug) => names.get(slug))].filter(Boolean).join(" · ")}</p>
          </div>
          <span className="round-arrow"><ArrowUpRight size={19} aria-hidden /></span>
        </div>
      </Link>
    </article>
  );
}

export function LocalFounders({ locale, full = false }: LocaleProps & { full?: boolean }) {
  const { founders: text } = dictionary(locale).site;
  const visible = founders.flatMap(({ id, portrait }) => text.people[id] ? [{ id, portrait, ...text.people[id] }] : []);
  if (!visible.length) return null;
  const gridClass = ["founders-grid", full && "founders-grid-full", visible.length === 1 && "founders-grid-single"].filter(Boolean).join(" ");
  return (
    <section className="founders-section section-pad" id="founders">
      <div className="container">
        <div className="section-head founders-head">
          <div><Label>{text.label}</Label><h2>{text.heading}</h2></div>
          <p>{text.text}</p>
        </div>
        <div className={gridClass}>{visible.map((founder) => (
          <article key={founder.id} className="founder-card">
            {founder.portrait && <Photo image={{ ...founder.portrait, alt: founder.portraitAlt }} sizes="(max-width: 700px) 94vw, 42vw" />}
            <div className="founder-details">
              <p className="founder-role">{founder.position}</p>
              <h3>{founder.name}</h3>
              {(full ? founder.full : [founder.short]).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </article>
        ))}</div>
        {!full && <div className="founders-more"><TextLink href={`${localPath(locale, "/about")}#founders`}>{text.more}</TextLink></div>}
      </div>
    </section>
  );
}

export function LocalPartners({ locale }: LocaleProps) {
  const { partners: text } = dictionary(locale).site;
  if (!partners.length) return null;
  return (
    <section className="section-pad partners-section" id="partners" aria-labelledby="partners-title">
      <div className="container">
        <div className="section-head">
          <div><Label>{text.label}</Label><h2 id="partners-title">{text.heading}</h2></div>
          <p>{text.text}</p>
        </div>
        <ul className="partners-grid">{partners.map(({ name, url, logo }) => (
          <li key={url} className="partner-card">
            {logo && <a href={url} target="_blank" rel="noopener" className="partner-logo">
              <Image src={logo.src} alt={name} width={logo.width} height={logo.height} unoptimized={logo.src.endsWith(".svg")} />
            </a>}
            <h3><a href={url} target="_blank" rel="noopener">{name}</a></h3>
            {text.descriptions[name] && <p>{text.descriptions[name]}</p>}
          </li>
        ))}</ul>
      </div>
    </section>
  );
}

/** Page heading with breadcrumbs and an optional photo. */
export function LocalIntro({ locale, items, label, title, text, image, visual }: LocaleProps & {
  items: { path: string; label: string }[]; label: string; title: string; text: ReactNode; visual?: ReactNode; image?: Parameters<typeof Photo>[0]["image"];
}) {
  return (
    <section className={`page-intro ${image ? "has-photo" : ""}`}>
      <div className="container">
        <LocalBreadcrumbs locale={locale} items={items} />
        <div className="page-intro-grid">
          <div><Label>{label}</Label><h1>{title}</h1>{typeof text === "string" ? <p>{text}</p> : text}</div>
          {visual ?? (image && <Photo image={image} sizes="(max-width: 800px) 94vw, (max-width: 1340px) 43vw, 560px" preload />)}
        </div>
      </div>
    </section>
  );
}

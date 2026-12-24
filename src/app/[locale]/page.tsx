import Link from "next/link";
import { ArrowUpRight, EvCharger, MessageCircle, Phone, Plug } from "lucide-react";
import { LocalBanner, LocalFounders, LocalPartners, LocalProjectCard } from "@/components/localized";
import { ServiceList } from "@/components/service-list";
import { JsonLd, Label, Photo, TextLink } from "@/components/shared";
import { company, whatsappUrl } from "@/data/company";
import { localProjects, localServices } from "@/i18n";
import { localPath } from "@/i18n/config";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { pageLocale, type LocaleParams } from "./locale";

export async function generateMetadata({ params }: LocaleParams) {
  const { locale, site: { home } } = await pageLocale(params);
  return pageMetadata({ title: home.title, description: home.description, path: localPath(locale, "/"), image: home.hero });
}

export default async function LocalHome({ params }: LocaleParams) {
  const { locale, site } = await pageLocale(params);
  const { home, common } = site;
  const services = localServices(locale);
  const tiles = Object.entries(home.tiles).flatMap(([slug, shortTitle]) => {
    const service = services.find((entry) => entry.slug === slug);
    return service ? [{ ...service, shortTitle }] : [];
  });
  const projects = localProjects(locale).filter(({ featured }) => featured).slice(0, 3);
  const phone = company.phones[0];
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: company.name, url: absoluteUrl(localPath(locale, "/")), inLanguage: locale }} />
      <section className="hero">
        <Photo image={home.hero} className="hero-photo" sizes="100vw" preload />
        <div className="container hero-content">
          <h1>{home.headline[0]} <span>{home.headline[1]}</span></h1>
          <p>{home.lead}</p>
          {phone && <div className="hero-actions">
            <a className="button button-accent" href={`tel:${phone.number}`}><Phone size={17} aria-hidden />{phone.label}</a>
            <a className="button button-glass" href={whatsappUrl(phone.number, site.whatsapp)} target="_blank" rel="noopener"><MessageCircle size={17} aria-hidden />WhatsApp</a>
          </div>}
        </div>
      </section>
      <section className="services-home" aria-label={common.services}><div className="container"><ServiceList entries={tiles} locale={locale} compact /></div></section>
      <section className="ev-band call-out-band" aria-labelledby="call-out-band-title">
        <div className="container ev-band-inner">
          <span className="ev-band-icon"><Plug size={30} strokeWidth={1.6} aria-hidden /></span>
          <div><h2 id="call-out-band-title">{home.callOut.heading}</h2><p>{home.callOut.text}</p></div>
          <Link className="button" href={localPath(locale, "/services/electrician-call-out")}>{home.callOut.more} <ArrowUpRight size={17} aria-hidden /></Link>
        </div>
      </section>
      <section className="ev-band" aria-labelledby="ev-band-title">
        <div className="container ev-band-inner">
          <span className="ev-band-icon"><EvCharger size={30} strokeWidth={1.6} aria-hidden /></span>
          <div><h2 id="ev-band-title">{home.ev.heading}</h2><p>{home.ev.text}</p></div>
          <Link className="button" href={localPath(locale, "/services/ev-charger-installation")}>{home.ev.more} <ArrowUpRight size={17} aria-hidden /></Link>
        </div>
      </section>
      <section className="intro section-pad"><div className="container intro-grid">
        <div><Label>{common.about}</Label></div>
        <div><h2>{home.intro.heading}</h2><p>{home.intro.text}</p><TextLink href={localPath(locale, "/about")}>{home.intro.link}</TextLink></div>
      </div></section>
      <section className="section-pad selected-projects"><div className="container">
        <div className="section-head">
          <div><Label>{home.portfolio.label}</Label><h2>{home.portfolio.heading}</h2></div>
          <TextLink href={localPath(locale, "/projects")}>{common.viewPortfolio}</TextLink>
        </div>
        <div className="project-grid">{projects.map((project) => <LocalProjectCard key={project.slug} locale={locale} project={project} />)}</div>
      </div></section>
      <LocalFounders locale={locale} />
      <section className="section-pad why-section"><div className="container why-grid">
        <Photo image={home.why.image} sizes="(max-width: 800px) 94vw, (max-width: 1340px) 44vw, 600px" />
        <div><Label>{home.why.label}</Label><h2>{home.why.heading}</h2>
          <dl className="reason-list">{home.why.reasons.map(({ title, text }) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl></div>
      </div></section>
      <section className="section-pad process-section"><div className="container">
        <div className="section-head"><div><Label>{home.process.label}</Label><h2>{home.process.heading}</h2></div></div>
        <ol className="process-grid">{home.process.steps.map(({ title, text }, index) => <li key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </div></section>
      <LocalPartners locale={locale} />
      <LocalBanner locale={locale} />
    </>
  );
}

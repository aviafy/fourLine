import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { LocalIntro } from "@/components/localized";
import { Label, TextLink } from "@/components/shared";
import { WhatsAppCallback } from "@/components/whatsapp-callback";
import { company, hasPublicContact, whatsappUrl } from "@/data/company";
import { localPath, ui } from "@/i18n/config";
import { pageMetadata } from "@/lib/seo";
import { pageLocale, type LocaleParams } from "../locale";

export async function generateMetadata({ params }: LocaleParams) {
  const { locale, site: { contactPage, home } } = await pageLocale(params);
  return pageMetadata({ title: contactPage.title, description: contactPage.description, path: localPath(locale, "/contact"), image: home.hero, indexable: hasPublicContact });
}

export default async function LocalContact({ params }: LocaleParams) {
  const { locale, site: { contactPage: page, common } } = await pageLocale(params);
  return (
    <>
      <LocalIntro locale={locale} items={[{ path: "/contact", label: common.contact }]} label={page.label} title={page.heading} text={page.introduction} />
      <section className="section-pad listing-section" aria-labelledby="contact-details-title"><div className="container contact-layout">
        <div className="contact-details" id="proposal">
          <Label>{company.name}</Label><h2 id="contact-details-title">{page.details}</h2>
          <address>
            <p><MapPin size={20} aria-hidden /><span><strong>{page.place}</strong><br />{page.area}</span></p>
            {company.phones.map(({ label, number }, index) => (
              <span key={number} className="contact-phone">
                <a href={`tel:${number}`}><Phone size={19} aria-hidden />{label}</a>
                {index === 0 && <a className="contact-messenger" href={whatsappUrl(number, ui[locale].greeting)} target="_blank" rel="noopener"><MessageCircle size={16} aria-hidden />WhatsApp</a>}
              </span>
            ))}
            {company.email && <a href={`mailto:${company.email}`}><Mail size={19} aria-hidden /><span>{company.email}</span></a>}
            <a href={company.facebook} target="_blank" rel="noopener"><ExternalLink size={19} aria-hidden /><span>Facebook</span></a>
          </address>
          <TextLink href="#callback">{locale === "en" ? "Request a callback" : "Заказать звонок"}</TextLink>
        </div>
        <WhatsAppCallback locale={locale} />
      </div></section>
    </>
  );
}

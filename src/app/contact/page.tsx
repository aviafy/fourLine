import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactBar } from "@/components/contact-bar";
import { ProposalForm } from "@/components/proposal-form";
import { Label, TextLink, PageIntro } from "@/components/shared";
import { WhatsAppCallback } from "@/components/whatsapp-callback";
import { company, hasPublicContact, whatsappUrl } from "@/data/company";
import { ui } from "@/i18n/config";
import { proposalDeliveryReady } from "@/lib/proposal-delivery";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "კონტაქტი და კომერციული შეთავაზება",
  description: "გაგვიზიარეთ თქვენი ობიექტის მდებარეობა, სამუშაოების მოცულობა და ვადები VoltNet-ის კომერციული შეთავაზებისთვის.",
  path: "/contact",
  indexable: hasPublicContact || proposalDeliveryReady(),
});

export default function ContactPage() {
  return (
    <>
      <PageIntro items={[{ href: "/contact", label: "კონტაქტი" }]} label="კონტაქტი"
        title="დაგვიკავშირდით" description="დაგვირეკეთ თქვენი პროექტის, სამუშაოების მოცულობისა და ვადების განსახილველად." />
      <section className="section-pad listing-section" aria-labelledby="contact-details-title">
        <div className="container contact-layout">
          <div className="contact-details" id="proposal">
            <Label>VoltNet</Label><h2 id="contact-details-title">საკონტაქტო ინფორმაცია</h2>
            <address>
              <p><MapPin size={20} aria-hidden /><span><strong>{company.city}, {company.country}</strong><br />{company.serviceArea}</span></p>
              {company.phones.map(({ label, number }, index) => (
                <span key={number} className="contact-phone">
                  <a href={`tel:${number}`}><Phone size={19} aria-hidden />{label}</a>
                  {index === 0 && <a className="contact-messenger" href={whatsappUrl(number, ui.ka.greeting)} target="_blank" rel="noopener">
                    <MessageCircle size={16} aria-hidden />WhatsApp
                  </a>}
                </span>
              ))}
              {company.email && <a href={`mailto:${company.email}`}><Mail size={19} aria-hidden /><span>{company.email}</span></a>}
              <a href={company.facebook} target="_blank" rel="noopener"><ExternalLink size={19} aria-hidden /><span>Facebook</span></a>
              {!hasPublicContact && <p className="contact-pending">ტელეფონი და ელფოსტა დაემატება.</p>}
            </address>
            <TextLink href="#callback">უკუზარის მოთხოვნა</TextLink>
          </div>
          {proposalDeliveryReady() ? (
            <div className="contact-form-block" id="callback">
              <Label>უკუკავშირი</Label><h2>დაგირეკავთ ჩვენ</h2>
              <p>დაგვიტოვეთ სახელი, ნომერი და მოკლედ რა სამუშაო გჭირდებათ.</p>
              <ProposalForm />
            <ContactBar locale="ka" number={company.phones[0]?.number} />
            </div>
          ) : <WhatsAppCallback locale="ka" />}
        </div>
      </section>
    </>
  );
}

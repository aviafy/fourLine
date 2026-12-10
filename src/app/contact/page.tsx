import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { Label, PageIntro } from "@/components/shared";
import { company, hasPublicContact } from "@/data/company";
import { proposalDeliveryReady } from "@/lib/proposal-delivery";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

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
        <div className="container">
          <div className="contact-details" id="proposal">
            <Label>VoltNet</Label><h2 id="contact-details-title">საკონტაქტო ინფორმაცია</h2>
            <address>
              <p><MapPin size={20} aria-hidden /><span><strong>{company.city}, {company.country}</strong><br />{company.serviceArea}</span></p>
              {company.phones.map(({ label, number }) => (
                <a key={number} href={`tel:${number}`}><Phone size={19} aria-hidden />{label}</a>
              ))}
              {company.email && <a href={`mailto:${company.email}`}><Mail size={19} aria-hidden /><span>{company.email}</span></a>}
              <a href={company.facebook} target="_blank" rel="noopener"><ExternalLink size={19} aria-hidden /><span>Facebook</span></a>
              {!hasPublicContact && <p className="contact-pending">ტელეფონი და ელფოსტა დაემატება.</p>}
            </address>
          </div>
        </div>
      </section>
    </>
  );
}

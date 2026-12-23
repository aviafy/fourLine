import Image from "next/image";
import { partners } from "@/data/partners";
import { Label } from "./shared";

export function Partners() {
  if (partners.length === 0) return null;
  return (
    <section className="section-pad partners-section" id="partners" aria-labelledby="partners-title">
      <div className="container">
        <div className="section-head">
          <div><Label>პარტნიორები</Label><h2 id="partners-title">ვისთან ერთად ვმუშაობთ</h2></div>
          <p>კომპანიები, რომლებთანაც ვთანამშრომლობთ და რომელთა კლიენტებსაც ვემსახურებით მონტაჟით.</p>
        </div>
        <ul className="partners-grid">
          {partners.map((partner) => (
            <li key={partner.url} className="partner-card">
              {partner.logo && (
                <a href={partner.url} target="_blank" rel="noopener" className="partner-logo">
                  <Image src={partner.logo.src} alt={partner.name} width={partner.logo.width} height={partner.logo.height} unoptimized={partner.logo.src.endsWith(".svg")} />
                </a>
              )}
              <h3><a href={partner.url} target="_blank" rel="noopener">{partner.name}</a></h3>
              <p>{partner.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

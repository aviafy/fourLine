import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { partners } from "@/data/partners";
import { dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { Label } from "./shared";

export function Partners({ locale = "ka" }: { locale?: Locale }) {
  if (!partners.length) return null;
  const text = locale === "ka" ? null : dictionary(locale).site.partners;
  return (
    <section className="partners-section" id="partners" aria-labelledby="partners-title">
      <div className="container partners-inner">
        <div>
          <Label>{text?.label ?? "პარტნიორები"}</Label>
          <h2 id="partners-title">{text?.heading ?? "ვისთან ერთად ვმუშაობთ"}</h2>
          <p>{text?.text ?? "ჩვენი პარტნიორების მომხმარებლებს სამონტაჟო მომსახურებას ვუწევთ."}</p>
        </div>
        <ul className="partners-grid">
          {partners.map(({ name, url, logo, description }) => (
            <li key={url} className="partner-card">
              <h3>
                <a href={url} target="_blank" rel="noopener">
                  {logo && <Image src={logo.src} alt="" width={logo.width} height={logo.height} unoptimized={logo.src.endsWith(".svg")} />}
                  <span className={logo ? "sr-only" : undefined}>{name}</span>
                  <ArrowUpRight size={21} aria-hidden />
                </a>
              </h3>
              <p>{text ? text.descriptions[name] : description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

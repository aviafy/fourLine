import { MessageCircle, Phone } from "lucide-react";
import { company, whatsappUrl } from "@/data/company";
import { ui, type Locale } from "@/i18n/config";

/** Fixed call / WhatsApp bar, shown on phones only. */
export function ContactBar({ locale }: { locale: Locale }) {
  const phone = company.phones[0];
  if (!phone) return null;
  return (
    <nav className="contact-bar" aria-label={ui[locale].quickContact}>
      <a className="contact-bar-call" href={`tel:${phone.number}`}><Phone size={18} aria-hidden />{ui[locale].call}</a>
      <a className="contact-bar-whatsapp" href={whatsappUrl(phone.number, ui[locale].greeting)} target="_blank" rel="noopener">
        <MessageCircle size={18} aria-hidden />WhatsApp
      </a>
    </nav>
  );
}

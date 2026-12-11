import { MessageCircle, Phone } from "lucide-react";
import { company, viberUrl, whatsappUrl } from "@/data/company";

const greeting = "გამარჯობა! VoltNet-ის საიტიდან გწერთ.";

/** Fixed call / WhatsApp / Viber bar, shown on phones only. */
export function ContactBar() {
  const phone = company.phones[0];
  if (!phone) return null;
  return (
    <nav className="contact-bar" aria-label="სწრაფი კავშირი">
      <a className="contact-bar-call" href={`tel:${phone.number}`}><Phone size={18} aria-hidden />დარეკვა</a>
      <a className="contact-bar-whatsapp" href={whatsappUrl(phone.number, greeting)} target="_blank" rel="noopener">
        <MessageCircle size={18} aria-hidden />WhatsApp
      </a>
      <a className="contact-bar-viber" href={viberUrl(phone.number)}><MessageCircle size={18} aria-hidden />Viber</a>
    </nav>
  );
}

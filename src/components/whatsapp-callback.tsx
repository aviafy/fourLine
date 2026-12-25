import { MessageCircle } from "lucide-react";
import { company, whatsappUrl } from "@/data/company";
import { services } from "@/data/services";
import { localServices } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { Label } from "./shared";

const labels = {
  ka: {
    label: "უკუკავშირი", title: "გსურთ, დაგირეკოთ?",
    hint: "აირჩიეთ მომსახურება და გახსენით WhatsApp. გამოგვიგზავნეთ მომზადებული შეტყობინება და ამავე ნომერზე დაგირეკავთ.",
    service: "მომსახურება", other: "ზოგადი კონსულტაცია", button: "WhatsApp-ის გახსნა",
    message: "გამარჯობა! გთხოვთ, დამირეკოთ ამ ნომერზე. მაინტერესებს",
  },
  en: {
    label: "Callback", title: "Would you like us to call?",
    hint: "Choose a service and open WhatsApp. Send the prepared message and we’ll call you on your WhatsApp number.",
    service: "Service", other: "General enquiry", button: "Open WhatsApp",
    message: "Hello! Please call me back on this number. I’m interested in",
  },
  ru: {
    label: "Обратная связь", title: "Вам перезвонить?",
    hint: "Выберите услугу и откройте WhatsApp. Отправьте готовое сообщение, и мы перезвоним на ваш номер в WhatsApp.",
    service: "Услуга", other: "Консультация", button: "Открыть WhatsApp",
    message: "Здравствуйте! Перезвоните мне, пожалуйста, на этот номер. Меня интересует",
  },
};

/** A native GET opens a draft with the selected service, without collecting personal data. */
export function WhatsAppCallback({ locale }: { locale: Locale }) {
  const phone = company.phones[0];
  if (!phone) return null;
  const text = labels[locale];
  const options = locale === "ka" ? services : localServices(locale);
  return (
    <div id="callback" className="contact-form-block">
      <Label>{text.label}</Label>
      <h2>{text.title}</h2>
      <p>{text.hint}</p>
      <form action={whatsappUrl(phone.number)} method="get" target="_blank" rel="noopener">
        <div className="form-field">
          <label htmlFor="callback-service">{text.service}</label>
          <select name="text" id="callback-service">
            {[text.other, ...options.map(({ shortTitle }) => shortTitle)].map((title) => (
              <option key={title} value={`${text.message} ${title}.`}>{title}</option>
            ))}
          </select>
        </div>
        <button type="submit" className="button button-accent mt-5">
          <MessageCircle size={17} aria-hidden />{text.button}
        </button>
      </form>
    </div>
  );
}

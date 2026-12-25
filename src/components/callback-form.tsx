"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/data/company";
import type { Locale } from "@/i18n/config";
import { ContactBar } from "./contact-bar";

export function CallbackForm({ locale, number, text, titles }: {
  locale: Locale;
  number: string;
  text: { service: string; button: string; message: string };
  titles: string[];
}) {
  const [draft, setDraft] = useState<string>();
  return (
    <>
      <form action={whatsappUrl(number)} method="get" target="_blank" rel="noopener">
        <div className="form-field">
          <label htmlFor="callback-service">{text.service}</label>
          <select name="text" id="callback-service" onChange={(event) => setDraft(event.target.value)}>
            {titles.map((title) => (
              <option key={title} value={`${text.message} ${title}.`}>{title}</option>
            ))}
          </select>
        </div>
        <button type="submit" className="button button-accent mt-5">
          <MessageCircle size={17} aria-hidden />{text.button}
        </button>
      </form>
      <ContactBar locale={locale} number={number} message={draft} />
    </>
  );
}

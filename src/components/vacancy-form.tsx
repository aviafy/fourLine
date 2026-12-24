"use client";

import { ArrowUpRight, Copy, Mail } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { vacancies } from "@/data/vacancies";
import { trackEvent } from "./contact-tracking";
import styles from "./vacancy-form.module.css";

const questions = {
  name: "სახელი და გვარი",
  phone: "ტელეფონის ნომერი",
  email: "ელფოსტა",
  position: "რომელი პოზიცია გაინტერესებს?",
  college: "რომელ კოლეჯში ან პროგრამაზე სწავლობ ან სწავლობდი?",
  status: "სწავლობ ახლა თუ უკვე დაამთავრე?",
  year: "დამთავრების წელი",
  experience: "გაქვს სამუშაო გამოცდილება? თუ კი, მოკლედ აღწერე",
  city: "რომელ ქალაქში ცხოვრობ?",
  start: "როდიდან შეგიძლია დაწყება?",
  other: "სხვა რამე, რისი თქმაც გინდა",
} as const;

type Question = keyof typeof questions;
type Errors = Partial<Record<Question, string>>;

function validate(value: (name: Question) => string) {
  const errors: Errors = {};
  if (value("name").length < 2) errors.name = "შეავსე ეს ველი.";
  const phone = value("phone");
  if (!/^\+?[\d(). -]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ""))) errors.phone = "შეიყვანე სწორი ტელეფონის ნომერი.";
  if (value("email") && !/^\S+@\S+\.\S+$/.test(value("email"))) errors.email = "შეიყვანე სწორი ელფოსტა.";
  return errors;
}

/** Opens the visitor's own e-mail with the filled-in application. Nothing is sent to or stored on the site. */
export function VacancyForm({ email }: { email: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [letter, setLetter] = useState<{ subject: string; body: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const text = useRef<HTMLTextAreaElement>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: Question) => data.getAll(name).map((entry) => String(entry).trim()).filter(Boolean).join(", ");
    const found = validate(value);
    setErrors(found);
    setCopied(false);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      setLetter(null);
      const field = form.elements.namedItem(firstInvalid);
      if (field instanceof HTMLElement) field.focus();
      return;
    }
    const subject = `განაცხადი ვაკანსიაზე: ${value("name")}`;
    const body = (Object.keys(questions) as Question[]).filter((name) => value(name))
      .map((name) => `${questions[name]}${questions[name].endsWith("?") ? "" : ":"} ${value(name)}`).join("\r\n");
    setLetter({ subject, body });
    trackEvent("vacancy_form_open_email");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  async function copy() {
    if (!letter) return;
    try {
      await navigator.clipboard.writeText(letter.body);
      setCopied(true);
    } catch {
      text.current?.select();
    }
  }

  function input(name: Question, { type = "text", autoComplete, required = false, className = "" }: { type?: string; autoComplete?: string; required?: boolean; className?: string } = {}) {
    const error = errors[name];
    return (
      <div className={`form-field ${className}`}>
        <label htmlFor={name}>{questions[name]}{required && " *"}</label>
        <input id={name} name={name} type={type} autoComplete={autoComplete} required={required} maxLength={160}
          aria-invalid={error ? true : undefined} aria-describedby={error ? `${name}-error` : undefined} />
        {error && <p id={`${name}-error`} className="field-error">{error}</p>}
      </div>
    );
  }

  function area(name: Question, rows: number) {
    return (
      <div className="form-field full-field">
        <label htmlFor={name}>{questions[name]}</label>
        <textarea id={name} name={name} rows={rows} maxLength={1000} />
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={styles.form} noValidate>
      <noscript><p className="form-preview">ფორმის შესავსებად ჩართე JavaScript ან მოგვწერე {email}-ზე.</p></noscript>
      <div className="form-grid">
        {input("name", { autoComplete: "name", required: true })}
        {input("phone", { type: "tel", autoComplete: "tel", required: true })}
        {input("email", { type: "email", autoComplete: "email", className: "full-field" })}
        <fieldset className={`form-field full-field ${styles.options}`}>
          <legend>{questions.position} (შეიძლება რამდენიმე)</legend>
          {vacancies.map(({ formLabel }) => (
            <label key={formLabel} className={styles.option}><input type="checkbox" name="position" value={formLabel} />{formLabel}</label>
          ))}
        </fieldset>
        {input("college", { className: "full-field" })}
        <div className="form-field">
          <label htmlFor="status">{questions.status}</label>
          <select id="status" name="status" defaultValue="">
            <option value="">აირჩიე</option>
            <option value="ვსწავლობ">ვსწავლობ</option>
            <option value="დავამთავრე">დავამთავრე</option>
          </select>
        </div>
        {input("year", { className: styles.bottom })}
        {area("experience", 3)}
        {input("city", { autoComplete: "address-level2" })}
        {input("start")}
        {area("other", 3)}
      </div>
      <p className={styles.hint}>ღილაკი გახსნის შენს ელფოსტას უკვე შევსებული წერილით. განაცხადი რომ მივიღოთ, წერილი გააგზავნე.</p>
      <button type="submit" className="button button-accent">წერილის გახსნა და გაგზავნა <ArrowUpRight size={17} aria-hidden /></button>
      <div className="form-feedback" aria-live="polite">
        {letter && (
          <div className={styles.fallback}>
            <p>წერილი არ გაიხსნა? გახსენი Gmail-ში ან დააკოპირე ტექსტი და გამოგვიგზავნე: <strong>{email}</strong></p>
            <div className={styles.actions}>
              <a className="button button-outline" target="_blank" rel="noopener noreferrer"
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(letter.subject)}&body=${encodeURIComponent(letter.body)}`}>
                <Mail size={16} aria-hidden />Gmail-ში გახსნა
              </a>
              <button type="button" className="button button-outline" onClick={copy}><Copy size={16} aria-hidden />{copied ? "დაკოპირდა" : "ტექსტის კოპირება"}</button>
            </div>
            <textarea ref={text} readOnly value={letter.body} aria-label="განაცხადის ტექსტი" />
          </div>
        )}
      </div>
    </form>
  );
}

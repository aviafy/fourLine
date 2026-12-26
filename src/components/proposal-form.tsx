"use client";

import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { z } from "zod";
import { proposalLabels } from "@/data/proposal";
import { proposalSchema, type Proposal, type ProposalErrors } from "@/lib/proposal-schema";
import { trackEvent } from "./contact-tracking";

const textFields = [
  { name: "name", type: "text", autoComplete: "name", maxLength: 120 },
  { name: "phone", type: "tel", autoComplete: "tel", maxLength: 28 },
] as const;

const messages: Record<string, string> = {
  validation: "შეამოწმეთ მონიშნული ველები.",
  invalid: "მოთხოვნა ვერ დამუშავდა. სცადეთ ხელახლა.",
  too_large: "ტექსტი ძალიან გრძელია. შეამცირეთ აღწერის სიგრძე.",
  rate_limit: "მოთხოვნების ლიმიტი ამოიწურა. სცადეთ მოგვიანებით.",
  unconfigured: "განვითარების რეჟიმი. მიწოდება ჯერ არ არის ჩართული და მოთხოვნა არ გაგზავნილა.",
  delivery_failed: "მოთხოვნის მიღება ვერ დადასტურდა. სცადეთ ხელახლა.",
  network: "კავშირი შეწყდა. სცადეთ ხელახლა.",
};

export function ProposalForm({ summary }: { summary?: string }) {
  const formId = useId();
  const [fields, setFields] = useState<ProposalErrors>({});
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);
  const lastRequest = useRef<{ data: string; id: string } | null>(null);
  const busy = useRef(false);

  function showErrors(form: HTMLFormElement, errors: ProposalErrors) {
    setFields(errors);
    const firstInvalid = Object.keys(errors)[0];
    if (firstInvalid) requestAnimationFrame(() => {
      const field = form.elements.namedItem(firstInvalid);
      if (field instanceof HTMLElement) field.focus();
    });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const { website, ...values } = Object.fromEntries(new FormData(form));
    setFields({});
    setStatus("");

    const comment = typeof values.description === "string" ? values.description.trim() : "";
    const description = summary ? [summary, comment].filter(Boolean).join("\n\n") : comment;
    const result = proposalSchema.safeParse({ ...values, description, privacy: values.privacy === "on" });
    if (!result.success) {
      showErrors(form, z.flattenError(result.error).fieldErrors);
      setStatus("validation");
      return;
    }
    const data = JSON.stringify(result.data);
    if (lastRequest.current?.data !== data) lastRequest.current = { data, id: crypto.randomUUID() };
    busy.current = true;
    setPending(true);
    try {
      const response = await fetch("/api/proposal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requestId: lastRequest.current.id, website, proposal: result.data }),
        signal: AbortSignal.timeout(15000),
      });
      const body = await response.json() as { code?: string; fields?: ProposalErrors };
      if (response.ok && body.code === "accepted") {
        form.reset();
        lastRequest.current = null;
        setStatus("accepted");
        trackEvent("generate_lead", summary ? { method: "form", source: "apartment_calculator" } : { method: "form" });
      } else {
        if (body.fields) showErrors(form, body.fields);
        setStatus(body.code || "invalid");
      }
    } catch {
      setStatus("network");
    } finally {
      busy.current = false;
      setPending(false);
    }
  }

  function fieldProps(name: keyof Proposal) {
    const id = `${formId}-${name}`;
    return { id, name, required: name !== "description" || !summary, "aria-invalid": fields[name]?.length ? true : undefined,
      "aria-describedby": fields[name]?.length ? `${id}-error` : undefined };
  }

  function field(name: keyof Proposal, control: ReactNode, wide = false) {
    return (
      <div className={`form-field ${wide ? "full-field" : ""}`} key={name}>
        <label htmlFor={`${formId}-${name}`}>{name === "description" && summary ? "დამატებითი კომენტარი (არასავალდებულო)" : proposalLabels[name]}</label>
        {control}
        {fields[name]?.[0] && <p id={`${formId}-${name}-error`} className="field-error">{fields[name][0]}</p>}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="proposal-form" method="post" action="/api/proposal" noValidate>
      <noscript><p className="form-preview">ფორმის შესავსებად ჩართეთ JavaScript.</p></noscript>
      <div className="form-grid">
        {textFields.map(({ name, type, autoComplete, maxLength }) => field(name, <input {...fieldProps(name)} type={type} autoComplete={autoComplete} maxLength={maxLength} />))}
        {field("description", <textarea {...fieldProps("description")} rows={summary ? 3 : 4}
          maxLength={summary ? 2000 : 3000}
          placeholder={summary ? "მაგ. უბანი ან სამუშაოს სასურველი ვადა" : "მაგ.: ბინის ელექტროგაყვანილობა, 80 მ², ვაკე"} />, true)}
      </div>
      <div hidden><label htmlFor={`${formId}-website`}>ვებსაიტი</label><input id={`${formId}-website`} name="website" tabIndex={-1} autoComplete="off" /></div>
      <div className="privacy-field">
        <div><input {...fieldProps("privacy")} type="checkbox" />
          <label htmlFor={`${formId}-privacy`}>გავეცანი <Link href="/privacy">კონფიდენციალურობის პირობებს</Link> და ვეთანხმები მონაცემების გამოყენებას ჩემს მოთხოვნაზე პასუხისთვის.</label></div>
        {fields.privacy?.[0] && <p className="field-error" id={`${formId}-privacy-error`}>{fields.privacy[0]}</p>}
      </div>
      <button type="submit" className="button button-accent" disabled={pending}>
        {pending ? "იგზავნება…" : "გამოგვიგზავნეთ, დაგირეკავთ"} <ArrowUpRight size={17} aria-hidden />
      </button>
      <div className="form-feedback" aria-live="polite" aria-atomic="true">
        {status === "accepted" ? <p className="form-success"><CheckCircle2 size={20} aria-hidden /> მადლობა! მოთხოვნა მიღებულია, მალე დაგირეკავთ.</p>
          : status && <p className="form-error">{messages[status] || messages.invalid}</p>}
      </div>
    </form>
  );
}

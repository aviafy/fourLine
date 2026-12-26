"use client";

import { ArrowDown, Calculator, MessageCircle } from "lucide-react";
import { useRef, useState } from "react";
import { apartmentPriceBand, maximumApartmentArea, minimumApartmentArea, startingPrice } from "@/data/apartment-prices";
import { whatsappUrl } from "@/data/company";
import { trackEvent } from "./contact-tracking";
import { ProposalForm } from "./proposal-form";
import styles from "./apartment-calculator.module.css";

const frames = {
  white: "თეთრი კარკასი",
  black: "შავი კარკასი",
  replacement: "არსებული გაყვანილობის შეცვლა",
  unknown: "ჯერ არ ვიცი",
};

const panels = {
  unknown: "დასაზუსტებელია",
  needed: "მჭირდება",
  existing: "უკვე მაქვს",
};

const scopes = {
  labor: "მხოლოდ ხელობა",
  materials: "ხელობა და მასალები",
};

type Details = {
  area: string;
  frame: keyof typeof frames | "";
  rooms: string;
  points: string;
  panel: keyof typeof panels;
  scope: keyof typeof scopes;
};

const initialDetails: Details = { area: "", frame: "", rooms: "", points: "", panel: "unknown", scope: "labor" };
const source = "apartment_calculator";

function parseArea(value: string) {
  const input = value.trim();
  if (!/^\d+(?:[.,]\d+)?$/.test(input)) return 0;
  return Number(input.replace(",", "."));
}

function invalidCount(value: string) {
  const input = value.trim();
  return Boolean(input && (!/^\d+$/.test(input) || !Number.isSafeInteger(Number(input)) || Number(input) < 1));
}

function estimate(details: Details) {
  const area = parseArea(details.area);
  if (!area || !details.frame) return null;
  const band = details.frame === "white" ? apartmentPriceBand(area) : undefined;
  const message = area < minimumApartmentArea || area > maximumApartmentArea
    ? "ამ ფართობის ბინას ინდივიდუალურად შევაფასებთ."
    : "ფასის დასადგენად ბინის მდგომარეობას დავაზუსტებთ.";
  return { area, band, message };
}

export function ApartmentCalculator({ deliveryReady, phone }: { deliveryReady: boolean; phone?: string }) {
  const [details, setDetails] = useState<Details>(initialDetails);
  const [areaTouched, setAreaTouched] = useState(false);
  const [requestOpen, setRequestOpen] = useState(false);
  const requestTitle = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);
  const seenResults = useRef(new Set<string>());

  const result = estimate(details);
  const invalidArea = areaTouched && !parseArea(details.area);
  const invalidRooms = invalidCount(details.rooms);
  const invalidPoints = invalidCount(details.points);
  const canRequest = Boolean(result && !invalidRooms && !invalidPoints);
  const showRequest = requestOpen && canRequest;
  const summary = result && details.frame ? [
    "მაინტერესებს ბინის ელექტროგაყვანილობა.",
    `ფართობი — ${result.area} მ²`,
    `ბინის მდგომარეობა — ${frames[details.frame]}`,
    `ოთახები — ${details.rooms.trim() || "დასაზუსტებელია"}`,
    `ელექტრო წერტილები — ${details.points.trim() || "დასაზუსტებელია"}`,
    `ფარის აწყობა — ${panels[details.panel]}`,
    `მომსახურება — ${scopes[details.scope]}`,
    result.band
      ? `ხელობის საწყისი ფასები — მინიმალური ${startingPrice(result.band.basic)}, კომფორტული ${startingPrice(result.band.comfort)}.`
      : result.message,
    ...(details.scope === "materials" ? ["გთხოვთ, მასალები ცალკე დამითვალოთ."] : []),
  ].join("\n") : "";

  function update<K extends keyof Details>(field: K, value: Details[K]) {
    const next = { ...details, [field]: value };
    setDetails(next);
    if (!started.current) {
      started.current = true;
      trackEvent("calculator_start", { source });
    }
    const nextResult = estimate(next);
    if (nextResult) {
      const type = nextResult.band ? "starting_price" : "individual";
      if (!seenResults.current.has(type)) {
        seenResults.current.add(type);
        trackEvent("calculator_result", { source, result_type: type });
      }
    }
  }

  function toggleRequest() {
    setRequestOpen(!requestOpen);
    if (!requestOpen) {
      trackEvent("calculator_request_open", { source, result_type: result?.band ? "starting_price" : "individual" });
      requestAnimationFrame(() => requestTitle.current?.focus());
    }
  }

  function countField(field: "rooms" | "points", label: string, help: string, invalid: boolean) {
    const id = `calculator-${field}`;
    return (
      <div className="form-field">
        <label htmlFor={id}>{label}</label>
        <input id={id} type="text" inputMode="numeric" maxLength={8} value={details[field]}
          placeholder="თუ იცით" aria-invalid={invalid || undefined}
          aria-describedby={`${id}-help${invalid ? ` ${id}-error` : ""}`}
          onChange={(event) => update(field, event.target.value)} />
        <p id={`${id}-help`} className={styles.hint}>{help}</p>
        {invalid && <p id={`${id}-error`} className="field-error">მიუთითეთ დადებითი მთელი რიცხვი.</p>}
      </div>
    );
  }

  return (
    <div className={styles.calculator}>
      <noscript><p>კალკულატორის გამოსაყენებლად ჩართეთ JavaScript. საწყისი ფასები ზემოთ მოცემულ ცხრილშია.</p></noscript>
      <div className={styles.grid}>
        <div className={styles.required}>
          <div className="form-field">
            <label htmlFor="calculator-area">ბინის ფართობი (მ²)</label>
            <input id="calculator-area" type="text" inputMode="decimal" maxLength={12} required
              placeholder="მაგ. 70" value={details.area} aria-invalid={invalidArea || undefined}
              aria-describedby={invalidArea ? "calculator-area-error" : undefined}
              onBlur={() => setAreaTouched(true)} onChange={(event) => update("area", event.target.value)} />
            {invalidArea && <p id="calculator-area-error" className="field-error" role="alert">მიუთითეთ ნულზე მეტი ფართობი.</p>}
          </div>
          <div className="form-field">
            <label htmlFor="calculator-frame">ბინის მდგომარეობა</label>
            <select id="calculator-frame" required value={details.frame}
              onChange={(event) => update("frame", event.target.value as Details["frame"])}>
              <option value="" disabled>აირჩიეთ მდგომარეობა</option>
              {Object.entries(frames).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </div>
        </div>

        <div className={styles.result}>
          <h3><Calculator size={19} aria-hidden /> საორიენტაციო ფასი</h3>
          <div aria-live="polite" aria-atomic="true">
            {!result && <p className={styles.resultNote}>ფასის სანახავად მიუთითეთ ფართობი და ბინის მდგომარეობა.</p>}
            {result?.band && (
              <>
                <p className={styles.resultNote}>ხელობის საწყისი ფასები ფართობის მიხედვით</p>
                <dl className={styles.prices}>
                  <div><dt>მინიმალური პაკეტი</dt><dd>{startingPrice(result.band.basic)}</dd></div>
                  <div><dt>კომფორტული პაკეტი</dt><dd>{startingPrice(result.band.comfort)}</dd></div>
                </dl>
              </>
            )}
            {result && !result.band && <p className={styles.individual}>{result.message}</p>}
            {result && <p className={styles.resultNote}>
              {details.scope === "materials" ? "მასალებს ცალკე დაგითვლით. " : result.band ? "მითითებული თანხა მხოლოდ ხელობისაა. " : ""}
              {details.panel === "needed" && "ფარის აწყობის ღირებულებას დავაზუსტებთ. "}
              ზუსტ ფასს ბინის ნახვის შემდეგ გეტყვით.
            </p>}
          </div>
        </div>

        <div className={styles.details}>
          <h3>დეტალები ინდივიდუალური შეთავაზებისთვის</h3>
          <div className={styles.fields}>
            {countField("rooms", "ოთახების რაოდენობა", "მისაღები და საძინებლები.", invalidRooms)}
            {countField("points", "ელექტრო წერტილები", "როზეტები, ჩამრთველები და სანათის გამოსასვლელები.", invalidPoints)}
            <div className="form-field">
              <label htmlFor="calculator-panel">ელექტროფარის აწყობა</label>
              <select id="calculator-panel" value={details.panel}
                onChange={(event) => update("panel", event.target.value as Details["panel"])}>
                {Object.entries(panels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="calculator-scope">მომსახურება</label>
              <select id="calculator-scope" value={details.scope}
                onChange={(event) => update("scope", event.target.value as Details["scope"])}>
                {Object.entries(scopes).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </div>
          </div>
        </div>

        <button type="button" className={`button button-accent ${styles.action}`} disabled={!canRequest}
          aria-expanded={showRequest} aria-controls="calculator-request" onClick={toggleRequest}>
          {showRequest ? "დახურეთ მოთხოვნის ფორმა" : "მოითხოვეთ ინდივიდუალური შეთავაზება"}
          {!showRequest && <ArrowDown size={17} aria-hidden />}
        </button>
      </div>

      <div id="calculator-request" className={styles.request} hidden={!showRequest}>
        <h3 ref={requestTitle} tabIndex={-1}>ინდივიდუალური შეთავაზება</h3>
        <p className={styles.summary}>{summary}</p>
        {deliveryReady && <ProposalForm summary={summary} />}
        {phone && (
          <div className={styles.whatsapp}>
            <button type="button" className="button button-outline" onClick={() => {
              trackEvent("whatsapp_click", { source });
              window.open(whatsappUrl(phone, summary), "_blank", "noopener,noreferrer");
            }}>
              <MessageCircle size={17} aria-hidden /> გაგზავნეთ WhatsApp-ით
            </button>
            <p className={styles.hint}>WhatsApp-ში გაიხსნება შევსებული შეტყობინება. გაგზავნა იქ დაადასტურეთ.</p>
          </div>
        )}
      </div>
    </div>
  );
}

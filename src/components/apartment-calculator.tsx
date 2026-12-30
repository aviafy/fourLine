"use client";

import Link from "next/link";
import { MessageCircle, Minus, Plus } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { whatsappUrl } from "@/data/company";
import {
  estimate, money, packageTiers, priceRanges, quantities, shownQuantity,
  type AdjustKey, type Condition, type PackageIndex, type Selection, type Tier,
} from "@/lib/apartment-estimate";
import { trackEvent } from "./contact-tracking";
import styles from "./apartment-calculator.module.css";

const steps = ["ბინა", "პაკეტი", "დაზუსტება", "ფასი"];
const lastStep = steps.length - 1;
const packages = [
  { title: "მინიმალური", text: "აუცილებელი წერტილები, ეკონომ კლასი. გასაყიდი ბინისთვის." },
  { title: "კომფორტული", text: "საკმარისი როზეტები, წერტილოვანი სანათები, კონდიციონერის ხაზები." },
  { title: "ძალიან კომფორტული", text: "როზეტები ყველგან, ორი ადგილიდან მართვა, ინტერნეტი ოთახებში." },
];
const conditions: [Condition, string][] = [["white", "თეთრი კარკასი"], ["black", "შავი კარკასი"], ["old", "ძველის შეცვლა"]];
const tiers: [Tier, string][] = [["econ", "ეკონომი"], ["mid", "საშუალო"], ["prem", "პრემიუმი"]];
const adjustments: { key: AdjustKey; label: string; hint?: string }[] = [
  { key: "sock", label: "როზეტები", hint: "სველ წერტილებში წყალგაუმტარიც" },
  { key: "sw", label: "ჩამრთველები" },
  { key: "main", label: "ჭაღის წერტილები" },
  { key: "spot", label: "წერტილოვანი სანათები" },
  { key: "net", label: "ინტერნეტი და TV" },
  { key: "ac", label: "კონდიციონერები", hint: "თითოს ცალკე ხაზი" },
];
const area = { min: 20, max: 400, sliderMin: 25, sliderMax: 200 };
const source = "apartment_calculator";

const initial: Selection = { area: 75, rooms: 3, baths: 1, cond: "white", pack: 1, tier: "mid", changes: {} };

function Chips<T extends string | number>({ label, options, value, onChange }: {
  label: string; options: readonly (readonly [T, string])[]; value: T; onChange: (value: T) => void;
}) {
  return (
    <div className={styles.chips} role="group" aria-label={label}>
      {options.map(([option, text]) => (
        <button key={option} type="button" aria-pressed={option === value} onClick={() => onChange(option)}>{text}</button>
      ))}
    </div>
  );
}

/** Same endpoint as the contact form. The request id makes a repeated attempt safe. */
async function sendRequest(phone: string, description: string, website: string) {
  const body = JSON.stringify({ requestId: crypto.randomUUID(), website, source, proposal: { phone, description } });
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch("/api/proposal", {
        method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true,
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json() as { code?: string };
      if (response.ok && result.code === "accepted") return true;
      if (response.status < 500) return false;
    } catch {
      // Try once more after a network failure.
    }
  }
  return false;
}

/** Without e-mail delivery the number would reach nobody, so the price is shown without asking for it. */
export function ApartmentCalculator({ deliveryReady, phone }: {
  deliveryReady: boolean; phone?: { label: string; number: string };
}) {
  const [selection, setSelection] = useState<Selection>(initial);
  const [areaText, setAreaText] = useState(String(initial.area));
  const [step, setStep] = useState(0);
  const [unlocked, setUnlocked] = useState(!deliveryReady);
  const [phoneError, setPhoneError] = useState("");
  const [sendFailed, setSendFailed] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const resultSeen = useRef(false);

  const { pack, tier, cond } = selection;
  const chosen = quantities(selection, pack, true);
  const result = estimate(selection, chosen, tier, pack);
  const prices = priceRanges(result);
  const showPrice = step === lastStep && unlocked;

  const summary = [
    `${selection.area} მ², ${selection.rooms === 5 ? "5+" : selection.rooms} ოთახი, სველი წერტილები: ${selection.baths}, ${conditions.find(([value]) => value === cond)?.[1]}`,
    `პაკეტი: ${packages[pack].title}, კლასი: ${tiers.find(([value]) => value === tier)?.[1]}`,
    adjustments.map(({ key, label }) => `${label}: ${shownQuantity(chosen, key)}`).join(", "),
    `მიახლოებითი ფასი: ხელობა ${prices.labour}, მასალა ${prices.material}, სულ ${prices.total}`,
  ].join("\n");

  function update(change: Partial<Selection>) {
    setSelection((current) => ({ ...current, ...change }));
    if (!started.current) {
      started.current = true;
      trackEvent("calculator_start", { source });
    }
  }

  function selectPackage(index: number) {
    update({ pack: index as PackageIndex, tier: packageTiers[index], changes: {} });
  }

  function commitArea() {
    const value = Math.round(Number(areaText.replace(",", ".")));
    const next = value > 0 ? Math.min(area.max, Math.max(area.min, value)) : selection.area;
    setAreaText(String(next));
    if (next !== selection.area) update({ area: next });
  }

  function adjust(key: AdjustKey, delta: number) {
    if (shownQuantity(chosen, key) + delta < 0) return;
    update({ changes: { ...selection.changes, [key]: (selection.changes[key] ?? 0) + delta } });
  }

  function trackResult() {
    if (resultSeen.current) return;
    resultSeen.current = true;
    trackEvent("calculator_result", { source });
  }

  function go(next: number) {
    setStep(next);
    if (next === lastStep && unlocked) trackResult();
    requestAnimationFrame(() => {
      root.current?.querySelector<HTMLElement>("[data-step-title]")?.focus({ preventScroll: true });
      root.current?.scrollIntoView({ block: "start" });
    });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const number = String(data.get("phone")).replace(/\D/g, "").replace(/^995/, "");
    if (!/^5\d{8}$/.test(number)) {
      setPhoneError("ჩაწერეთ მობილური, 9 ციფრი, მაგალითად 555 12 34 56");
      event.currentTarget.querySelector<HTMLInputElement>("[name=phone]")?.focus();
      return;
    }
    setPhoneError("");
    setUnlocked(true);
    trackResult();
    requestAnimationFrame(() => root.current?.querySelector<HTMLElement>("[data-step-title]")?.focus({ preventScroll: true }));
    if (await sendRequest(`+995${number}`, summary, String(data.get("website") ?? ""))) {
      trackEvent("generate_lead", { method: "form", source });
    } else {
      setSendFailed(true);
    }
  }

  const title = (text: string) => <h4 tabIndex={-1} data-step-title>{text}</h4>;

  const bars = [
    ["წერტილების მონტაჟი", result.labour.points, true],
    ["ტექნიკის ხაზები", result.labour.lines, true],
    ["ფარის აწყობა", result.labour.panel, true],
    ["ძველის მოხსნა", result.labour.removal, true],
    ["როზეტები, ჩამრთველები", result.material.devices, false],
    ["კაბელი", result.material.cable, false],
    ["გოფრირებული მილი", result.material.conduit, false],
    ["ფარი და ავტომატები", result.material.panel, false],
    ["წვრილმანი", result.material.sundries, false],
  ].filter(([, amount]) => Number(amount) > 0) as [string, number, boolean][];
  const largest = Math.max(...bars.map(([, amount]) => amount));

  return (
    <div className={styles.calculator} ref={root}>
      <noscript><p className={styles.small}>კალკულატორის გამოსაყენებლად ჩართეთ JavaScript. საწყისი ფასები ზემოთ მოცემულ ცხრილშია.</p></noscript>
      <div className={styles.head}>
        <h3>რა დაუჯდება ბინის ელექტროობა?</h3>
        <nav className={styles.progress} aria-label="ნაბიჯები">
          {steps.map((name, index) => (
            <button key={name} type="button" aria-current={index === step ? "step" : undefined}
              className={index <= step ? styles.reached : undefined} onClick={() => go(index)}>
              {index + 1}. {name}
            </button>
          ))}
        </nav>
      </div>

      <div className={styles.body}>
        {step === 0 && <>
          {title("თქვენი ბინა")}
          <p className={styles.hint}>ეს ორი წუთი გაგრძელდება.</p>
          <div className={styles.field}><strong>ფართი, მ²</strong>
            <div className={styles.area}>
              <input type="range" min={area.sliderMin} max={area.sliderMax} step={5} aria-label="ფართი, სლაიდერი"
                value={Math.min(area.sliderMax, Math.max(area.sliderMin, selection.area))}
                onChange={(event) => { setAreaText(event.target.value); update({ area: Number(event.target.value) }); }} />
              <input type="text" inputMode="numeric" maxLength={6} aria-label="ფართი, მ²" value={areaText}
                onChange={(event) => setAreaText(event.target.value)} onBlur={commitArea}
                onKeyDown={(event) => { if (event.key === "Enter") commitArea(); }} />
            </div>
          </div>
          <div className={styles.field}><strong>ოთახების რაოდენობა</strong>
            <Chips label="ოთახების რაოდენობა" value={selection.rooms} onChange={(rooms) => update({ rooms })}
              options={[[1, "1"], [2, "2"], [3, "3"], [4, "4"], [5, "5+"]]} />
            <p className={styles.small}>მისაღები და საძინებლები, სამზარეულოს გარეშე</p>
          </div>
          <div className={styles.field}><strong>სველი წერტილები</strong>
            <Chips label="სველი წერტილები" value={selection.baths} onChange={(baths) => update({ baths })} options={[[1, "1"], [2, "2"]]} />
          </div>
          <div className={styles.field}><strong>ბინის მდგომარეობა</strong>
            <Chips label="ბინის მდგომარეობა" value={cond} onChange={(value) => update({ cond: value })} options={conditions} />
          </div>
        </>}

        {step === 1 && <>
          {title("აირჩიეთ პაკეტი")}
          <p className={styles.hint}>შემდეგ ნაბიჯზე შეგიძლიათ შეცვალოთ რაოდენობები.</p>
          <div className={styles.packages}>
            {packages.map(({ title: name, text }, index) => (
              <button key={name} type="button" aria-pressed={index === pack} onClick={() => selectPackage(index)}>
                <strong>{name}</strong>
                <em>{estimate(selection, quantities(selection, index as PackageIndex, false), packageTiers[index], index as PackageIndex).pointCount} წერტ.</em>
                <span>{text}</span>
              </button>
            ))}
          </div>
        </>}

        {step === 2 && <>
          {title("დააზუსტეთ, თუ გინდათ")}
          <p className={styles.hint}>რაოდენობები მთელ ბინაზეა. თუ არ იცით, პირდაპირ ფასზე გადადით.</p>
          <div className={styles.rows}>
            {adjustments.map(({ key, label, hint }) => (
              <div key={key}>
                <span>{label}{hint && <small>{hint}</small>}</span>
                <span className={styles.stepper}>
                  <button type="button" aria-label={`${label}: მოკლება`} onClick={() => adjust(key, -1)}><Minus size={18} aria-hidden /></button>
                  <output>{shownQuantity(chosen, key)}</output>
                  <button type="button" aria-label={`${label}: მიმატება`} onClick={() => adjust(key, 1)}><Plus size={18} aria-hidden /></button>
                </span>
              </div>
            ))}
          </div>
          <button type="button" className={styles.reset} onClick={() => update({ changes: {} })}>პაკეტის რაოდენობებზე დაბრუნება</button>
          <div className={styles.field}><strong>როზეტების და ჩამრთველების კლასი</strong>
            <Chips label="როზეტების და ჩამრთველების კლასი" value={tier} onChange={(value) => update({ tier: value })} options={tiers} />
          </div>
        </>}

        {step === lastStep && <>
          {title("მიახლოებითი ფასი")}
          {!unlocked && <form className={styles.gate} onSubmit={onSubmit} noValidate>
            <label htmlFor="calculator-phone">ფასის სანახავად ჩაწერეთ ტელეფონი</label>
            <input id="calculator-phone" name="phone" type="tel" autoComplete="tel" maxLength={28} placeholder="5XX XX XX XX"
              aria-invalid={phoneError ? true : undefined} aria-describedby="calculator-phone-error calculator-phone-note" />
            <p id="calculator-phone-error" className="field-error" role="alert">{phoneError}</p>
            <div hidden><label htmlFor="calculator-website">ვებსაიტი</label><input id="calculator-website" name="website" tabIndex={-1} autoComplete="off" /></div>
            <button type="submit" className="button button-accent">ფასის ნახვა</button>
            <p id="calculator-phone-note" className={styles.small}>ნომერს ვიყენებთ მხოლოდ ამ შეთავაზებაზე დასაკავშირებლად. <Link href="/privacy">კონფიდენციალურობა</Link></p>
          </form>}
          {unlocked && <>
            <div className={styles.labour}>
              <p>ხელობა, ჩვენი სამუშაო</p>
              <strong>{prices.labour}</strong>
              <p>{result.pointCount} წერტილი, ფარი {result.groups} ჯგუფით{result.labour.removal > 0 && ", ძველის მოხსნით"}</p>
            </div>
            <dl className={styles.totals}>
              <div><dt>მასალა</dt><dd>{prices.material}</dd></div>
              <div><dt>სულ</dt><dd>{prices.total}</dd></div>
            </dl>
            <p className={styles.small}>მასალას ყიდულობს დამკვეთი. სიის შედგენაში დაგეხმარებით.</p>
            {sendFailed && <p className={styles.failed} role="status">თქვენი ნომერი ვერ გაიგზავნა. შეთავაზების მისაღებად მოგვწერეთ WhatsApp-ზე ან დაგვირეკეთ.</p>}
            <details className={styles.breakdown}>
              <summary>რა შედის ფასში</summary>
              <div>
                <p className={styles.small}>მუქი ლურჯი ხელობაა, ღია ლურჯი მასალა.</p>
                {bars.map(([name, amount, isLabour]) => (
                  <div key={name} className={styles.bar}>
                    <span>{name}</span>
                    <i className={isLabour ? styles.labourBar : undefined} style={{ width: `${Math.round(amount / largest * 100)}%` }} />
                    <b>{money(amount)}</b>
                  </div>
                ))}
              </div>
            </details>
            <div className={styles.compare}>
              <strong>სხვა პაკეტები თქვენი ბინისთვის</strong>
              {packages.map(({ title: name }, index) => {
                const current = index === pack;
                const option = estimate(selection, quantities(selection, index as PackageIndex, current), current ? tier : packageTiers[index], index as PackageIndex);
                return (
                  <button key={name} type="button" aria-pressed={current} onClick={() => { if (!current) selectPackage(index); }}>
                    <span>{name}<small>ხელობა {money(option.labourTotal)}</small></span>
                    <b>{money(option.labourTotal + option.materialTotal)}</b>
                  </button>
                );
              })}
            </div>
            <p className={styles.small}>
              ფასი მიახლოებითია და ზუსტდება ბინის ნახვის შემდეგ. დღგ-ის გარეშე. არ შედის ჭაღები და სანათები,
              კედლის შეღებვა და სადარბაზოდან მომავალი კაბელი.
              {phone && <> ტელეფონი: <a href={`tel:${phone.number}`}>{phone.label}</a></>}
            </p>
          </>}
        </>}
      </div>

      <div className={styles.footer}>
        {step > 0 && <button type="button" className="button button-outline" onClick={() => go(step - 1)}>უკან</button>}
        <p aria-live="polite">
          {step < lastStep && <><b>{result.pointCount} წერტილი</b>{packages[pack].title}</>}
          {showPrice && <><b>{prices.labour}</b>ხელობა</>}
        </p>
        {step < lastStep && <button type="button" className="button button-accent" onClick={() => go(step + 1)}>
          {step === lastStep - 1 ? "ფასის ნახვა" : "შემდეგი"}
        </button>}
        {showPrice && phone && <a className="button button-accent" target="_blank" rel="noopener"
          href={whatsappUrl(phone.number, `გამარჯობა! კალკულატორით დავითვალე ბინის ელექტროობა.\n${summary}\nმინდა ზუსტი შეთავაზება.`)}>
          <MessageCircle size={17} aria-hidden /><span>WhatsApp<span className={styles.wide}>-ზე შეთავაზება</span></span>
        </a>}
      </div>
    </div>
  );
}

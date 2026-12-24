import Link from "next/link";
import { ArrowUpRight, BatteryCharging, Building2, Cable, Cctv, EvCharger, Flame, HousePlug, Radio, PanelsTopLeft, Zap } from "lucide-react";
import { services, type Service } from "@/data/services";
import { localPath, type Locale } from "@/i18n/config";

type ServiceEntry = Pick<Service, "slug" | "shortTitle" | "summary" | "icon">;

const icons = { power: Zap, panel: PanelsTopLeft, fire: Flame, signal: Radio, network: Cable, building: Building2, camera: Cctv, ev: EvCharger, home: HousePlug, backup: BatteryCharging };

export function ServiceList({ entries = services, compact = false, locale = "ka" }: { entries?: ServiceEntry[]; compact?: boolean; locale?: Locale }) {
  return (
    <ul className={compact ? "service-grid service-grid-compact" : "service-grid"}>
      {entries.map((service) => {
        const Icon = icons[service.icon];
        return (
          <li key={service.slug}>
            <Link href={localPath(locale, `/services/${service.slug}`)} className="service-card">
              <div className="service-card-top">
                <span className="service-icon"><Icon size={23} strokeWidth={1.65} aria-hidden /></span>
                {!compact && <ArrowUpRight className="card-arrow" size={19} aria-hidden />}
              </div>
              {compact
                ? <span className="service-name">{service.shortTitle}</span>
                : <><h3>{service.shortTitle}</h3><p>{service.summary}</p></>}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

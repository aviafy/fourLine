import { apartmentPriceBands } from "@/data/apartment-prices";

/** Approximate cost of wiring an apartment. Unit prices are in GEL and are reviewed by the VoltNet team. */

export type PointKey = "sock" | "sockIP" | "sw" | "sw2" | "main" | "spot" | "tv" | "lan";
export type AdjustKey = "sock" | "sw" | "main" | "spot" | "net" | "ac";
export type Condition = "white" | "black" | "old";
export type Tier = "econ" | "mid" | "prem";
export type PackageIndex = 0 | 1 | 2;
type Cable = "c15" | "c25" | "c4" | "c6" | "utp" | "coax";
type Appliance = "stove" | "heater" | "ac" | "wash" | "dish";

export interface Selection {
  area: number;
  rooms: number;
  baths: number;
  cond: Condition;
  pack: PackageIndex;
  tier: Tier;
  /** Changes the visitor made to the package's own quantities. */
  changes: Partial<Record<AdjustKey, number>>;
}

/** Points per room for the minimal, comfortable and very comfortable packages. */
const roomPoints: Record<string, Partial<Record<PointKey, [number, number, number]>>> = {
  living: { sock: [4, 6, 8], sw: [1, 2, 2], sw2: [0, 0, 2], main: [1, 1, 2], spot: [0, 4, 8], tv: [1, 1, 1], lan: [0, 1, 1] },
  bed: { sock: [3, 5, 7], sw: [1, 1, 1], sw2: [0, 0, 2], main: [1, 1, 1], spot: [0, 0, 4], tv: [0, 1, 1], lan: [0, 0, 1] },
  kitchen: { sock: [4, 6, 8], sw: [1, 2, 2], main: [1, 1, 1], spot: [0, 3, 6], tv: [0, 0, 1] },
  bath: { sockIP: [1, 2, 2], sw: [1, 1, 2], main: [1, 1, 1], spot: [0, 2, 4] },
  hall: { sock: [1, 2, 3], sw: [1, 1, 0], sw2: [0, 0, 2], main: [1, 1, 1], spot: [0, 3, 6], lan: [0, 0, 1] },
  balcony: { sockIP: [0, 1, 1], sw: [1, 1, 1], main: [1, 1, 1] },
};
/** Labour per point, metres of cable per point, cable type. */
const points: Record<PointKey, [number, number, Cable]> = {
  sock: [30, 7, "c25"], sockIP: [30, 7, "c25"], sw: [30, 4, "c15"], sw2: [40, 6, "c15"],
  main: [55, 6, "c15"], spot: [30, 3, "c15"], tv: [30, 10, "coax"], lan: [30, 10, "utp"],
};
const devicePrices: Record<Tier, Record<PointKey, number>> = {
  econ: { sock: 6, sockIP: 9, sw: 5, sw2: 6, main: 0, spot: 0, tv: 6, lan: 8 },
  mid: { sock: 14, sockIP: 18, sw: 10, sw2: 10, main: 0, spot: 0, tv: 13, lan: 15 },
  prem: { sock: 30, sockIP: 35, sw: 30, sw2: 32, main: 0, spot: 0, tv: 30, lan: 32 },
};
/** Labour and material price per metre. */
const cables: Record<Cable, [number, number]> = {
  c15: [1.25, 2.6], c25: [1.45, 4.3], c4: [2, 6.4], c6: [2.5, 9.5], utp: [1.15, 1.6], coax: [1.15, 1.5],
};
/** Dedicated lines: cable, metres, device price, count per package. */
const appliances: Record<Appliance, [Cable, number, number, [number, number, number]]> = {
  stove: ["c6", 12, 15, [1, 1, 1]], heater: ["c4", 10, 10, [1, 1, 1]], ac: ["c25", 10, 10, [0, 2, 3]],
  wash: ["c25", 8, 12, [1, 1, 1]], dish: ["c25", 8, 12, [0, 1, 1]],
};
const breakers: Record<Tier, number> = { econ: 6.5, mid: 7.5, prem: 9.5 };
const residualDevices: Record<Tier, number> = { econ: 35, mid: 45, prem: 90 };

export const packageTiers = ["econ", "mid", "prem"] as const;

function entries<K extends string, V>(record: Partial<Record<K, V>>) {
  return Object.entries(record) as [K, V][];
}

export function quantities({ rooms, baths, changes }: Selection, pack: PackageIndex, adjusted: boolean) {
  const count: Record<PointKey, number> = { sock: 0, sockIP: 0, sw: 0, sw2: 0, main: 0, spot: 0, tv: 0, lan: 0 };
  const layout = { living: 1, bed: Math.max(0, rooms - 1), kitchen: 1, bath: baths, hall: 1, balcony: 1 };
  let roomCount = 0;
  for (const [room, amount] of entries(layout)) {
    roomCount += amount;
    for (const [key, perPackage] of entries(roomPoints[room])) count[key] += perPackage[pack] * amount;
  }
  const lines = Object.fromEntries(entries(appliances).map(([key, value]) => [key, value[3][pack]])) as Record<Appliance, number>;
  if (adjusted) {
    for (const key of ["sock", "sw", "main", "spot"] as const) count[key] = Math.max(0, count[key] + (changes[key] ?? 0));
    const net = Math.max(0, count.tv + count.lan + (changes.net ?? 0));
    count.lan = Math.round(net / 2);
    count.tv = net - count.lan;
    lines.ac = Math.max(0, lines.ac + (changes.ac ?? 0));
  }
  return { count, lines, roomCount };
}

export type Quantities = ReturnType<typeof quantities>;

export function shownQuantity({ count, lines }: Quantities, key: AdjustKey) {
  if (key === "net") return count.tv + count.lan;
  return key === "ac" ? lines.ac : count[key];
}

/** Labour is never quoted below the public price table on the same page. */
function minimumLabour(area: number, pack: PackageIndex) {
  const band = apartmentPriceBands.find(({ maxArea }) => area <= maxArea);
  if (!band) return 0;
  return pack === 0 ? band.basic : pack === 1 ? band.comfort : Math.round(band.comfort * 1.4);
}

export function estimate({ area, cond }: Selection, { count, lines, roomCount }: Quantities, tier: Tier, pack: PackageIndex) {
  const labour = { points: 0, lines: 0, panel: 0, removal: 0 };
  const material = { devices: 0, cable: 0, conduit: 0, panel: 0, sundries: 0 };
  const metres: Partial<Record<Cable, number>> = {};
  const size = Math.pow(Math.min(250, Math.max(25, area)) / 75, 0.4);
  let pointCount = 0;
  for (const [key, amount] of entries(count)) {
    const [price, length, cable] = points[key];
    pointCount += amount;
    labour.points += amount * price;
    material.devices += amount * (devicePrices[tier][key] + (key === "spot" ? 0 : 0.9));
    metres[cable] = (metres[cable] ?? 0) + amount * length;
  }
  labour.points += roomCount * 25;
  material.devices += roomCount * 3;
  let lineCount = 0;
  for (const [key, amount] of entries(lines)) {
    const [cable, baseLength, device] = appliances[key];
    const length = baseLength * size;
    lineCount += amount;
    labour.lines += amount * (length * cables[cable][0] + length * 1.5 + length * 0.5 + 25);
    material.cable += amount * length * cables[cable][1];
    material.conduit += amount * length * 0.65;
    material.devices += amount * device;
  }
  for (const [cable, length] of entries(metres)) {
    material.cable += length * size * cables[cable][1];
    material.conduit += length * size * 0.65;
  }
  labour.points *= size;

  const groups = 2 + Math.max(2, Math.ceil(roomCount / 2)) + 2 + lineCount;
  const residual = groups <= 8 ? 1 : groups <= 14 ? 2 : 3;
  const relay = pack > 0;
  const surge = pack > 1;
  const modules = groups + 2 + residual * 2 + (relay ? 2 : 0) + (surge ? 2 : 0);
  labour.panel = (modules <= 12 ? 30 : modules <= 36 ? 50 : 80) + groups * 25 + 25 + residual * 30 + (relay ? 30 : 0) + (surge ? 30 : 0);
  material.panel = (modules <= 12 ? 40 : modules <= 36 ? 75 : 120) + groups * breakers[tier] + 12 + residual * residualDevices[tier] + (relay ? 70 : 0) + (surge ? 90 : 0);
  if (cond === "old") labour.removal = 15 * area;
  if (cond === "black") labour.points *= 1.1;

  const goods = material.devices + material.cable + material.conduit + material.panel;
  material.sundries = goods * 0.08;
  const minimum = minimumLabour(area, pack);
  const raw = labour.points + labour.lines + labour.panel + labour.removal;
  if (raw < minimum) labour.points += minimum - raw;
  return { labour, material, labourTotal: Math.max(raw, minimum), materialTotal: goods * 1.08, pointCount, groups, minimum };
}

export type Estimate = ReturnType<typeof estimate>;

/** Non-breaking spaces keep an amount on one line. */
export function money(amount: number) {
  return `${(Math.round(amount / 10) * 10).toLocaleString("en-US").replace(/,/g, "\u00a0")}\u00a0₾`;
}

function range(amount: number, low: number, high: number) {
  return `${money(amount * low)} – ${money(amount * high)}`;
}

export function priceRanges({ labourTotal, materialTotal, minimum }: Estimate) {
  return {
    labour: `${money(Math.max(labourTotal * 0.9, minimum))} – ${money(labourTotal * 1.15)}`,
    material: range(materialTotal, 0.85, 1.2),
    total: range(labourTotal + materialTotal, 0.88, 1.17),
  };
}

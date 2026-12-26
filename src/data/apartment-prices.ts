// Each upper bound belongs to that band, including fractional apartment areas.
export const apartmentPriceBands = [
  { maxArea: 60, label: "40–60 მ²", basic: 1200, comfort: 2000 },
  { maxArea: 80, label: "60 მ²-ზე მეტი, 80 მ²-ის ჩათვლით", basic: 1600, comfort: 2800 },
  { maxArea: 120, label: "80 მ²-ზე მეტი, 120 მ²-ის ჩათვლით", basic: 2100, comfort: 3700 },
];

export const minimumApartmentArea = 40;
export const maximumApartmentArea = apartmentPriceBands.at(-1)!.maxArea;
export const apartmentCalculatorPath = "/services/apartment-wiring#calculator";

export function startingPrice(amount: number) {
  return `${amount.toLocaleString("en-US")} ₾-დან`;
}

export function apartmentPriceBand(area: number) {
  if (area < minimumApartmentArea) return;
  return apartmentPriceBands.find(({ maxArea }) => area <= maxArea);
}

const pricedRows = apartmentPriceBands.map(({ label, basic, comfort }) => ({
  label,
  values: [startingPrice(basic), startingPrice(comfort)],
}));

export const apartmentPrices = [
  ...pricedRows,
  { label: "120 მ²-ზე მეტი", values: ["ინდივიდუალურად", "ინდივიდუალურად"] },
];

export const apartmentPriceSummary = pricedRows.map(({ label, values }) =>
  `${label} — მინიმალური ${values[0]}, კომფორტული ${values[1]}`
);

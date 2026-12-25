// Each upper bound belongs to that band, including fractional apartment areas.
export const apartmentPrices = [
  { label: "40–60 მ²", values: ["1,200 ₾-დან", "2,000 ₾-დან"] },
  { label: "60 მ²-ზე მეტი, 80 მ²-ის ჩათვლით", values: ["1,600 ₾-დან", "2,800 ₾-დან"] },
  { label: "80 მ²-ზე მეტი, 120 მ²-ის ჩათვლით", values: ["2,100 ₾-დან", "3,700 ₾-დან"] },
  { label: "120 მ²-ზე მეტი", values: ["ინდივიდუალურად", "ინდივიდუალურად"] },
];

export const apartmentPriceSummary = apartmentPrices.slice(0, 3).map(({ label, values }) =>
  `${label} — მინიმალური ${values[0]}, კომფორტული ${values[1]}`
);

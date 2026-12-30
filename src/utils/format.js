export const PRICE_RANGE = {
  min: 0,
  max: 100000000,
  step: 50000,
};

export function formatINR(value) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return "Price on request";
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function formatCompactINR(value) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return "Price on request";

  if (amount >= 10000000) {
    const crore = amount / 10000000;
    const rounded = crore >= 10 ? Math.round(crore) : Number(crore.toFixed(2));
    return `₹${rounded} Cr`;
  }

  if (amount >= 100000) {
    const lakh = amount / 100000;
    const rounded = lakh >= 10 ? Math.round(lakh) : Number(lakh.toFixed(1));
    return `₹${rounded} Lakh`;
  }

  return formatINR(amount);
}

export function formatPriceParts(price, purpose) {
  const isRent = String(purpose || "").toLowerCase() === "rent";
  return {
    amount: formatCompactINR(price),
    suffix: isRent ? "/month" : "",
  };
}

export function formatArea(value) {
  const area = Number(value);
  if (!Number.isFinite(area) || area <= 0) return "—";
  return `${area.toLocaleString("en-IN")} sq.ft`;
}

export function formatSlugLabel(value) {
  if (!value) return "";
  return String(value)
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

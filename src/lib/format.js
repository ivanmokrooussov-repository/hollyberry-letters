import { site } from "./site.js";

const intlLocale = {
  en: "en-CA",
  fr: "fr-CA",
  de: "de-DE",
  es: "es-ES",
};

const currencyDisplay = {
  en: "symbol",
  fr: "symbol",
  de: "code",
  es: "symbol",
};

export function formatMoney(locale, amount) {
  const digits = Number.isInteger(amount) ? 0 : 2;
  return new Intl.NumberFormat(intlLocale[locale], {
    style: "currency",
    currency: "USD",
    currencyDisplay: currencyDisplay[locale],
    minimumFractionDigits: digits,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatOrderBy(locale) {
  const date = new Date(Date.UTC(site.seasonYear, site.orderByMonth - 1, site.orderByDay, 12));
  return new Intl.DateTimeFormat(intlLocale[locale], {
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function withVars(value, vars) {
  if (typeof value === "string") {
    return value.replace(/\{(\w+)\}/g, (match, key) =>
      Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : match,
    );
  }
  if (Array.isArray(value)) return value.map((item) => withVars(item, vars));
  if (value && typeof value === "object") {
    const out = {};
    for (const [key, item] of Object.entries(value)) out[key] = withVars(item, vars);
    return out;
  }
  return value;
}

import {
  affiliateLinks,
  defaultLocale,
  gumroad,
  libraryLetters,
  locales,
  packages,
  samples,
  site,
} from "../../site.config.mjs";

function httpsOrEmpty(url, label) {
  const value = String(url ?? "").trim();
  if (!value) return "";
  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    throw new Error(`${label} is not a valid link: ${value}`);
  }
  if (parsed.protocol !== "https:") {
    throw new Error(`${label} must start with https://`);
  }
  return value;
}

const cleanGumroad = Object.fromEntries(
  Object.entries(gumroad).map(([key, url]) => [key, httpsOrEmpty(url, `gumroad.${key}`)]),
);

export function gumroadUrl(key) {
  if (!(key in cleanGumroad)) {
    throw new Error(`Unknown gumroad key “${key}” in site.config.mjs`);
  }
  return cleanGumroad[key];
}

export function letterBuyUrl(letter) {
  const direct = httpsOrEmpty(letter.gumroadUrl, `library letter ${letter.id}`);
  if (direct) return direct;
  if (letter.gumroadKey) return gumroadUrl(letter.gumroadKey);
  return "";
}

const affiliateKeys = ["books", "artSupplies", "cozyPajamas", "familyGames", "winterFun"];

export const cleanAffiliates = Object.fromEntries(
  affiliateKeys.map((key) => {
    const list = affiliateLinks[key];
    if (!Array.isArray(list)) {
      throw new Error(`affiliateLinks.${key} must be a list in site.config.mjs`);
    }
    return [
      key,
      list.map((item, index) => {
        const label = String(item?.label ?? "").trim();
        const url = httpsOrEmpty(item?.url, `affiliateLinks.${key}[${index}]`);
        if (!label || !url) {
          throw new Error(`affiliateLinks.${key}[${index}] needs a label and an https url`);
        }
        const note = String(item.note ?? "").trim();
        return { label, url, note };
      }),
    ];
  }),
);

for (const letter of libraryLetters) {
  if (!letter.title?.en || !letter.summary?.en || !letter.alt?.en) {
    throw new Error(`Library letter “${letter.id}” needs title.en, summary.en, and alt.en`);
  }
  if (!letter.previews?.length) {
    throw new Error(`Library letter “${letter.id}” needs at least one preview image name`);
  }
  if (letter.gumroadKey === "starter") {
    const starter = packages.find((item) => item.id === "starter");
    if (starter && starter.priceUsd !== letter.priceUsd) {
      throw new Error("The starter package price and the library letter price must match.");
    }
  }
}

export function loc(value, locale) {
  if (value == null) return "";
  if (typeof value === "string") return value;
  return value[locale] || value[defaultLocale] || "";
}

export { defaultLocale, libraryLetters, locales, packages, samples, site };

import { defaultLocale, locales, site } from "./site.js";

export const pageIds = [
  "home",
  "library",
  "packages",
  "gift-ideas",
  "privacy",
  "terms",
  "contact",
  "affiliate",
  "story-magical",
  "story-tell",
];

export const slugs = {
  home: "",
  library: "library",
  packages: "packages",
  "gift-ideas": "gift-ideas",
  privacy: "privacy",
  terms: "terms",
  contact: "contact",
  affiliate: "affiliate-disclosure",
  "story-magical": "stories/christmas-magical-with-a-letter-from-santa",
  "story-tell": "stories/what-to-tell-santa",
};

export const localeMeta = {
  en: { htmlLang: "en", hreflang: ["en"], og: "en_CA" },
  fr: { htmlLang: "fr-CA", hreflang: ["fr-CA", "fr"], og: "fr_CA" },
  de: { htmlLang: "de", hreflang: ["de"], og: "de_DE" },
  es: { htmlLang: "es", hreflang: ["es"], og: "es_ES" },
};

export const localeLabels = {
  en: "English",
  fr: "Français",
  de: "Deutsch",
  es: "Español",
};

export const primaryNav = ["home", "library", "packages", "gift-ideas", "contact"];

export function pagePath(locale, pageId) {
  const slug = slugs[pageId];
  if (slug === undefined) throw new Error(`Unknown page “${pageId}”`);
  const parts = [];
  if (locale !== defaultLocale) parts.push(locale);
  if (slug) parts.push(slug);
  if (parts.length === 0) return "/";
  return `/${parts.join("/")}/`;
}

export function absolutePage(locale, pageId) {
  return new URL(pagePath(locale, pageId), site.url).href;
}

export function slugParam(locale, pageId) {
  const slug = slugs[pageId];
  const parts = [];
  if (locale !== defaultLocale) parts.push(locale);
  if (slug) parts.push(slug);
  if (parts.length === 0) return undefined;
  return parts.join("/");
}

export function allRoutes() {
  const routes = [];
  for (const locale of locales) {
    for (const pageId of pageIds) {
      routes.push({ locale, pageId, param: slugParam(locale, pageId) });
    }
  }
  return routes;
}

export function alternatesFor(pageId) {
  const links = [];
  for (const locale of locales) {
    const href = absolutePage(locale, pageId);
    for (const code of localeMeta[locale].hreflang) {
      links.push({ hreflang: code, href });
    }
  }
  links.push({ hreflang: "x-default", href: absolutePage(defaultLocale, pageId) });
  return links;
}

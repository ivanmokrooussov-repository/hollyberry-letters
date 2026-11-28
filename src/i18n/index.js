import { de } from "./de.js";
import { en } from "./en.js";
import { es } from "./es.js";
import { fr } from "./fr.js";

export const dictionaries = { en, fr, de, es };

function shape(value) {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === "object") {
    const out = {};
    for (const key of Object.keys(value).sort()) out[key] = shape(value[key]);
    return out;
  }
  return typeof value;
}

export function dictionaryMismatches() {
  const base = JSON.stringify(shape(en));
  const problems = [];
  for (const [locale, dict] of Object.entries(dictionaries)) {
    if (JSON.stringify(shape(dict)) !== base) problems.push(locale);
  }
  return problems;
}

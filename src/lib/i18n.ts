/**
 * Site languages: Arabic (the default, at /) and English (at /en).
 * Each component takes locale="ar" or locale="en" and gets its text from getContent(locale).
 */

import * as ar from "./content";
import * as en from "./content.en";

export type Locale = "ar" | "en";
export type Content = typeof ar;

// The ": Content" type makes TypeScript check that the English file has every piece of text the Arabic file has
const dictionaries: Record<Locale, Content> = { ar, en };

export function getContent(locale: Locale = "ar"): Content {
  return dictionaries[locale];
}

"use client";

import { useEffect } from "react";

/**
 * Sets the language and direction of the whole page (<html lang dir>) while an English page is open,
 * and restores Arabic when you leave it. The root layout (app/layout.tsx) is Arabic by default.
 */
export function HtmlLang({ lang, dir }: { lang: string; dir: "ltr" | "rtl" }) {
  useEffect(() => {
    const html = document.documentElement;
    const before = { lang: html.lang, dir: html.dir };
    html.lang = lang;
    html.dir = dir;
    return () => {
      html.lang = before.lang || "ar";
      html.dir = before.dir || "rtl";
    };
  }, [lang, dir]);
  return null;
}

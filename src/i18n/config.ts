import type { Metadata } from "next";

export type Locale = "en" | "pt";

export const locales: Locale[] = ["en", "pt"];

/** Values for the `lang` attribute, which tell browsers the page's language. */
export const htmlLang: Record<Locale, string> = { en: "en", pt: "pt-PT" };

/** English lives at the top level ("/about-me"), Portuguese under "/pt". */
export const localePath = (locale: Locale, path: string) => {
  if (locale === "en") return path;
  return path === "/" ? "/pt" : `/pt${path}`;
};

/** The same page in another language. */
export const switchLocalePath = (pathname: string, locale: Locale) =>
  localePath(locale, pathname.replace(/^\/pt(?=\/|$)/, "") || "/");

/** Tells search engines that both versions are the same page. */
export const alternatesFor = (
  locale: Locale,
  path: string,
): Metadata["alternates"] => ({
  canonical: localePath(locale, path),
  languages: {
    en: localePath("en", path),
    "pt-PT": localePath("pt", path),
    "x-default": localePath("en", path),
  },
});

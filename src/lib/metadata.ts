import type { Metadata } from "next";
import { alternatesFor, localePath, type Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";

const SITE_NAME = "Oluremi Bello";

// Open Graph writes locales with an underscore
const ogLocale: Record<Locale, string> = { en: "en_US", pt: "pt_PT" };

interface ShareImage {
  url: string;
  alt: string;
}

interface PageMetadata {
  locale: Locale;
  /** The page's English address, such as "/work" */
  path: string;
  title: string;
  description: string;
  /** Shown when the page is shared. Must be 1200 x 630. */
  image?: ShareImage;
}

/** Everything a page needs for search results and link previews. */
export const pageMetadata = ({
  locale,
  path,
  title,
  description,
  image = {
    url: `/assets/share/${locale}.png`,
    alt: dictionaries[locale].meta.title,
  },
}: PageMetadata): Metadata => {
  const images = [{ ...image, width: 1200, height: 630 }];

  return {
    title,
    description,
    alternates: alternatesFor(locale, path),
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url: localePath(locale, path),
      locale: ogLocale[locale],
      alternateLocale: Object.values(ogLocale).filter(
        (value) => value !== ogLocale[locale],
      ),
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
};

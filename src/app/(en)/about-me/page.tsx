import AboutMe from "@/components/pages/about-me";
import { dictionaries } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  locale: "en",
  path: "/about-me",
  title: dictionaries.en.meta.aboutTitle,
  description: dictionaries.en.meta.aboutDescription,
});

export default function AboutMePage() {
  return <AboutMe locale="en" />;
}

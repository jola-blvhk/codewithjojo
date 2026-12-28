import AboutMe from "@/components/pages/about-me";
import { dictionaries } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  locale: "pt",
  path: "/about-me",
  title: dictionaries.pt.meta.aboutTitle,
  description: dictionaries.pt.meta.aboutDescription,
});

export default function AboutMePage() {
  return <AboutMe locale="pt" />;
}

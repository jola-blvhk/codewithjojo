import type { Metadata } from "next";
import AboutMe from "@/components/pages/about-me";
import { alternatesFor } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";

export const metadata: Metadata = {
  title: dictionaries.en.meta.aboutTitle,
  alternates: alternatesFor("en", "/about-me"),
};

export default function AboutMePage() {
  return <AboutMe locale="en" />;
}

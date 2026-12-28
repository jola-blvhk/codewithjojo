import type { Metadata } from "next";
import AboutMe from "@/components/pages/about-me";
import { alternatesFor } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";

export const metadata: Metadata = {
  title: dictionaries.pt.meta.aboutTitle,
  alternates: alternatesFor("pt", "/about-me"),
};

export default function AboutMePage() {
  return <AboutMe locale="pt" />;
}

import type { Metadata } from "next";
import Work from "@/components/pages/work";
import { alternatesFor } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";

export const metadata: Metadata = {
  title: dictionaries.en.work.metaTitle,
  description: dictionaries.en.work.intro,
  alternates: alternatesFor("en", "/work"),
};

export default function WorkPage() {
  return <Work locale="en" />;
}

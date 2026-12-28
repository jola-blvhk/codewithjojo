import type { Metadata } from "next";
import Work from "@/components/pages/work";
import { alternatesFor } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";

export const metadata: Metadata = {
  title: dictionaries.pt.work.metaTitle,
  description: dictionaries.pt.work.intro,
  alternates: alternatesFor("pt", "/work"),
};

export default function WorkPage() {
  return <Work locale="pt" />;
}

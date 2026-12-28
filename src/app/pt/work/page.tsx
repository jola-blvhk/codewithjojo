import Work from "@/components/pages/work";
import { dictionaries } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  locale: "pt",
  path: "/work",
  title: dictionaries.pt.work.metaTitle,
  description: dictionaries.pt.work.intro,
});

export default function WorkPage() {
  return <Work locale="pt" />;
}

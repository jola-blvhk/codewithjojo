import Work from "@/components/pages/work";
import { dictionaries } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  locale: "en",
  path: "/work",
  title: dictionaries.en.work.metaTitle,
  description: dictionaries.en.work.intro,
});

export default function WorkPage() {
  return <Work locale="en" />;
}

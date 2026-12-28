import HomePage from "@/components/pages/home";
import { dictionaries } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  locale: "pt",
  path: "/",
  title: dictionaries.pt.meta.title,
  description: dictionaries.pt.meta.description,
});

export default function Home() {
  return <HomePage locale="pt" />;
}

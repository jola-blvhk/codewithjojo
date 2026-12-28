import HomePage from "@/components/pages/home";
import { dictionaries } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  locale: "en",
  path: "/",
  title: dictionaries.en.meta.title,
  description: dictionaries.en.meta.description,
});

export default function Home() {
  return <HomePage locale="en" />;
}

import type { Metadata } from "next";
import NotFoundPage from "@/components/pages/not-found";
import { dictionaries } from "@/i18n/dictionaries";

export const metadata: Metadata = {
  title: dictionaries.en.notFound.metaTitle,
};

export default function NotFound() {
  return <NotFoundPage locale="en" />;
}

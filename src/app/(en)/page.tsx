import type { Metadata } from "next";
import HomePage from "@/components/pages/home";
import { alternatesFor } from "@/i18n/config";

export const metadata: Metadata = { alternates: alternatesFor("en", "/") };

export default function Home() {
  return <HomePage locale="en" />;
}

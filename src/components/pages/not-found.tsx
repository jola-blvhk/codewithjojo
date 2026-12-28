import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";

export default function NotFoundPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].notFound;

  return (
    <main className="paddingX min-h-[70vh] flex flex-col items-center justify-center text-center">
      <h1 className="font-bold text-3xl sm:text-4xl md:text-5xl">
        {t.title}
      </h1>
      <p className="mt-4 text-sm sm:text-base md:text-lg">
        {t.message}
      </p>
      <Link
        href={localePath(locale, "/")}
        className="text-white mt-6 py-2.5 px-[22.3px] sm:py-5 sm:px-12 rounded-[50px] text-sm md:text-base lg:text-lg bg-black"
      >
        {t.action}
      </Link>
    </main>
  );
}

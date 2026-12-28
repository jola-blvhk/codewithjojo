"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FiCheck, FiChevronDown } from "react-icons/fi";
import {
  htmlLang,
  locales,
  switchLocalePath,
  type Locale,
} from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import Flag from "./flags";

const languageNames: Record<Locale, string> = {
  en: "English",
  pt: "Português",
};

/** A dropdown for the desktop header. */
const LanguageSwitcher = ({ locale }: { locale: Locale }) => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const closeOutside = (event: Event) => {
      if (!container.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      button.current?.focus();
    };

    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  return (
    <div ref={container} className="relative">
      <button
        ref={button}
        type="button"
        aria-label={`${dictionaries[locale].chooseLanguage}: ${languageNames[locale]}`}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 h-12 px-4 rounded-full border border-gray-100 dark:border-transparent dark:bg-purple-200 text-base font-medium"
      >
        <Flag locale={locale} />
        {locale.toUpperCase()}
        <FiChevronDown
          aria-hidden="true"
          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <ul className="absolute right-0 top-full mt-2 w-48 p-2 rounded-2xl border border-gray-100 dark:border-transparent bg-white dark:bg-purple-200 shadow-lg">
          {locales.map((option) => (
            <li key={option}>
              <Link
                href={switchLocalePath(pathname, option)}
                prefetch={false}
                lang={htmlLang[option]}
                hrefLang={htmlLang[option]}
                aria-current={option === locale ? "true" : undefined}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-base hover:bg-black/5 dark:hover:bg-white/10"
              >
                <Flag locale={option} />
                {languageNames[option]}
                {option === locale && (
                  <FiCheck aria-hidden="true" className="ml-auto" />
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

/** Both languages side by side, for the mobile menu. */
export const LanguageOptions = ({
  locale,
  onSelect,
}: {
  locale: Locale;
  onSelect: () => void;
}) => {
  const pathname = usePathname();

  return (
    <div
      role="group"
      aria-label={dictionaries[locale].chooseLanguage}
      className="flex gap-3"
    >
      {locales.map((option) => (
        <Link
          key={option}
          href={switchLocalePath(pathname, option)}
          prefetch={false}
          lang={htmlLang[option]}
          hrefLang={htmlLang[option]}
          aria-current={option === locale ? "true" : undefined}
          onClick={onSelect}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-full border text-base ${
            option === locale
              ? "border-pink-100 font-medium"
              : "border-gray-100"
          }`}
        >
          <Flag locale={option} />
          {languageNames[option]}
        </Link>
      ))}
    </div>
  );
};

export default LanguageSwitcher;

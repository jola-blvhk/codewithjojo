import type { Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";

/** A few quick facts about me, before the work. */
const Snapshot = ({ locale }: { locale: Locale }) => (
  <section className="mt-6 lg:mt-4 grid gap-4 md:grid-cols-3 md:gap-6">
    {dictionaries[locale].snapshot.map(({ title, text }) => (
      <div
        key={title}
        className="rounded-2xl border border-gray-100 dark:border-transparent dark:bg-purple-200 p-5 md:p-6"
      >
        <h2 className="font-semibold text-pink-100 dark:text-pink-200">
          {title}
        </h2>
        <p className="mt-2 text-sm md:text-base leading-7">{text}</p>
      </div>
    ))}
  </section>
);

export default Snapshot;

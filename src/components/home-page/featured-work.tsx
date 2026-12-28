import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { localePath, type Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import type { ProjectCard } from "@/sanity/home";
import ProjectGrid from "./projects-section/project";

const FEATURED_COUNT = 3;

const FeaturedWork = ({
  projects,
  locale,
}: {
  projects: ProjectCard[];
  locale: Locale;
}) => {
  const { work } = dictionaries[locale];

  return (
    <section className="mt-14 md:mt-20">
      <div className="mb-6 md:mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 className="text-3xl font-bold">{work.featured}</h2>
        <Link
          href={localePath(locale, "/work")}
          className="flex items-center gap-2 font-medium text-base md:text-lg hover:underline underline-offset-8"
        >
          {work.seeAll}
          <FiArrowRight aria-hidden="true" />
        </Link>
      </div>
      <ProjectGrid projects={projects.slice(0, FEATURED_COUNT)} locale={locale} />
    </section>
  );
};

export default FeaturedWork;

import Footer from "@/components/footer";
import ProjectGrid from "@/components/home-page/projects-section/project";
import type { Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { getHomeContent } from "@/sanity/home";

export default async function Work({ locale }: { locale: Locale }) {
  const { projects } = await getHomeContent();
  const { work } = dictionaries[locale];

  return (
    <section className="paddingX">
      <section className="maxWidthSection pt-6 md:pt-14">
        <h1 className="font-bold text-3xl sm:text-4xl md:text-5xl">
          {work.title}
        </h1>
        <p className="mt-4 mb-8 md:mb-12 max-w-2xl text-sm sm:text-base md:text-lg md:leading-8">
          {work.intro}
        </p>
        <ProjectGrid projects={projects} locale={locale} />
        <Footer locale={locale} />
      </section>
    </section>
  );
}

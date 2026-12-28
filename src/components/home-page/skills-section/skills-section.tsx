import { client } from "@/sanity/client";
import imageUrlBuilder from "@sanity/image-url";
import { SanityImageSource } from "@sanity/image-url/lib/types/types";
import "./skills-section.css";
import Image from "next/image";
import type { Skill } from "@/sanity/home";
import type { Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { sortSkills } from "./skill-order";

const { projectId, dataset } = client.config();

const urlFor = (source: SanityImageSource) =>
  projectId && dataset
    ? imageUrlBuilder({ projectId, dataset }).image(source)
    : null;

interface SkillsSectionProps {
  skills: Skill[];
  locale: Locale;
}

const SkillsSection = ({ skills, locale }: SkillsSectionProps) => {
  return (
    <section className="mt-14 md:mt-16 lg:mt-20 xl:mt-32">
      <h1 className="font-bold text-center text-3xl lg:text-5xl">
        {dictionaries[locale].skills}
      </h1>

      <div className="mt-10 md:mt-16 flex gap-2.5 sm:gap-4 md:gap-x-8 md:gap-y-7 justify-center m-auto w-[90%] md:w-[80%] items-center flex-wrap">
        {sortSkills(skills).map((skill, index) => {
          const skillImageUrl = skill.iconUrl
            ? urlFor(skill.iconUrl)?.width(40).height(40).url()
            : null;
          return (
            <div
              key={index}
              className="flex items-center gap-1.5 sm:gap-4 py-1.5 px-2 sm:py-2 sm:px-6 border border-gray-100 rounded-[21.63px] md:rounded-[50px] text-sm sm:text-base lg:text-xl"
            >
              <Image
                src={skillImageUrl ? skillImageUrl : ""}
                width={48}
                height={48}
                className="w-4 h-4 sm:w-5 sm:h-5 md:w-10 md:h-10"
                alt={skill.name}
              />
              <p className="font-normal">{skill.name}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default SkillsSection;

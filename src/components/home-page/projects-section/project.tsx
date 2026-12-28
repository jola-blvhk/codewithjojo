"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import useSound from "use-sound";
import { localePath, type Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { projectCoverUrl, type ProjectCard } from "@/sanity/home";

interface ProjectGridProps {
  projects: ProjectCard[];
  locale: Locale;
}

const ProjectGrid = ({ projects, locale }: ProjectGridProps) => {
  const t = dictionaries[locale];
  const [play] = useSound("/sounds/pop.mp3", { volume: 0.2 });

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-8 md:gap-x-6 md:gap-y-10">
      {projects.map((project, index) => {
        const title = project.title.trim();
        const industry = t.industries[project.subcategory];

        return (
          <Link
            key={project.slug}
            href={localePath(locale, `/project-details/${project.slug}`)}
          >
            <motion.div
              whileHover={{ rotateZ: index % 2 === 0 ? 3 : -3, scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300, damping: 10 }}
              onMouseEnter={() => play()}
            >
              <Image
                src={projectCoverUrl(project) || "/assets/logo.png"}
                width={500}
                height={500}
                loading="eager"
                alt=""
                className="w-full h-auto shadow-2xl dark:shadow-purple-200 rounded-2xl border-[0.5px] dark:border-purple-200"
              />
            </motion.div>
            <h3 className="mt-4 font-semibold text-base md:text-lg">
              {title}
            </h3>
            {industry && (
              <p className="text-sm md:text-base text-gray-500 dark:text-gray-100">
                {industry}
              </p>
            )}
          </Link>
        );
      })}
    </div>
  );
};

export default ProjectGrid;

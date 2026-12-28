"use client";

import { motion } from "framer-motion";
import type { ProjectDetails as Project } from "@/sanity/projects";
import type { Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import Slideshow from "./image-slideshow";

interface ProjectDetailsProps {
  details: Project;
  slides: string[];
  locale: Locale;
}

export default function ProjectDetails({
  details,
  slides,
  locale,
}: ProjectDetailsProps) {
  const t = dictionaries[locale].project;

  return (
    <section className="pt-10 sm:pt-16  mx-auto min-h-screen">
      {slides.length > 0 && <Slideshow images={slides} />}

      <main className="paddingX">
        <section className="maxWidthSection">
          <h1 className="text-center text-2xl  sm:text-3xl md:text-4xl xl:text-6xl mt-2 sm:mt-8 md:mt-12 text-pink-100 font-bold">
            {details.title}
          </h1>

          <p className="text-center text-gray-100 text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-semibold mt-3 lg:mt-7">
            {t.role}: <span>{details.role}</span>{" "}
            {details.technologies && (
              <>
                •{" "}
                {details.technologies.map((technology, index, all) => (
                  <span key={index}>
                    {technology}
                    {index < all.length - 1 && ", "}
                  </span>
                ))}
              </>
            )}
          </p>

          <p className="whitespace-pre-line text-center m-auto lg:w-[80%] text-sm sm:text-base md:text-lg lg:text-xl xl-text-2xl mt-3 lg:mt-5 leading-6 sm:leading-8 md:leading-8 lg:leading-10 ">
            {details.description}
          </p>
          <div className="grid sm:flex gap-2 mt-5 sm:mt-6 justify-center items-center">
            {details.liveDemoLink && (
              <a
                href={details.liveDemoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="grid"
              >
                {" "}
                <motion.button
                  className=" text-white py-[10.36px] px-[25.89px]  sm:py-5 sm:px-6 sm:w-[210px] rounded-lg sm:rounded-[50px] text-sm md:text-base lg:text-lg bg-black m-auto"
                  whileHover={{ scale: 1.05, backgroundColor: "#1a1a1a" }} // Hover effect
                  whileTap={{ scale: 0.95 }} // Click effect (shrink)
                  whileFocus={{
                    boxShadow: "0 0 12px rgba(255,255,255,0.5)",
                  }} // Focus ring effect
                >
                  {t.view}
                </motion.button>
              </a>
            )}
            {details.isPublicRepo && details.github && (
              <a
                href={details.github}
                target="_blank"
                rel="noopener noreferrer"
                className="grid "
              >
                {" "}
                <motion.button
                  className=" text-white   py-[10.36px] px-[25.89px]  sm:py-5 sm:px-6 rounded-lg sm:rounded-[50px] text-sm md:text-base lg:text-lg bg-black m-auto sm:w-[210px]"
                  whileHover={{ scale: 1.05, backgroundColor: "#1a1a1a" }} // Hover effect
                  whileTap={{ scale: 0.95 }} // Click effect (shrink)
                  whileFocus={{
                    boxShadow: "0 0 12px rgba(255,255,255,0.5)",
                  }} // Focus ring effect
                >
                  {t.code}
                </motion.button>
              </a>
            )}
          </div>
        </section>
      </main>
    </section>
  );
}

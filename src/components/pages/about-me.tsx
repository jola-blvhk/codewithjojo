import React from "react";
import Image from "next/image";
import ProfilePicture from "../../../public/assets/profile-picture.webp";
import { MdOutlineCheckroom } from "react-icons/md";
import SkillsSection from "@/components/home-page/skills-section/skills-section";
import Footer from "@/components/footer";
import { getHomeContent } from "@/sanity/home";
import type { Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { RESUME_URL } from "@/lib/links";

const AboutMe = async ({ locale }: { locale: Locale }) => {
  const { about, hero } = dictionaries[locale];
  const { skills } = await getHomeContent();

  return (
    <section className="paddingX py-4 md:py-9">
      <section className="maxWidthSection grid md:flex gap-4 md:gap-8 lg:gap-10">
        <div className="flex gap-5 items-center md:items-start">
          <div className=" w-[60px] sm:w-[90px] md:w-[120px] h-auto md:h-[120px] ">
            <Image
              src={ProfilePicture}
              preload
              width={120}
              height={124}
              alt="Oluremi Bello"
              className="inline md:block w-full h-auto rounded-xl"
            />
          </div>
          <h1 className="md:hidden font-bold mt-3 md:mt-4  text-3xl  sm:text-4xl md:text-5xl xl:text-6xl leading-[70px] sm:leading-[80px] lg:leading-[96px] xl:leading-[96px] ">
            {hero.greeting}
          </h1>
        </div>

        <section className="lg:w-[70%]">
          <h1 className="hidden md:block font-bold mt-9  text-3xl  sm:text-4xl md:text-5xl xl:text-6xl leading-[70px]  ">
            {hero.greeting}
          </h1>
          <div className="md:mt-14  space-y-4 text-sm sm:text-base  md:text-lg md:leading-8">
            {about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-6">
            <h2 className="text-base sm:text-lg md:text-xl font-semibold">
              {about.strengthsTitle}
            </h2>
            <ul className="mt-2 md:mt-4 space-y-2">
              {about.strengths.map((skill, index) => (
                <li
                  key={index}
                  className="flex items-center gap-2 text-sm sm:text-base md:text-lg"
                >
                  <MdOutlineCheckroom className="text-pink-100" />
                  {skill}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs sm:text-sm">
              {about.hobbies}
            </p>
          </div>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            {" "}
            <button className=" text-white mt-4 sm:mt-6 py-2 px-[22.3px]  sm:py-5 sm:px-12 rounded-[50px] text-sm md:text-base lg:text-lg bg-black">
              {about.resume}
            </button>
          </a>
        </section>
      </section>
      <section className="maxWidthSection">
        <SkillsSection skills={skills} locale={locale} />
        <Footer locale={locale} />
      </section>
    </section>
  );
};

export default AboutMe;

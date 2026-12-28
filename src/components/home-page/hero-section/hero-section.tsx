"use client";

import Image from "next/image";
import React from "react";
import GreenLight from "../../../../public/assets/green-light.svg";
import GreenDark from "../../../../public/assets/green-dark.svg";
import ProfilePicture from "../../../../public/assets/profile-picture.webp";
import AnimatedSkills from "./animated-skills";
import AnimatedArrows from "./animated-arrows";
import { motion } from "framer-motion";
import type { Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";

const HeroSection = ({ locale }: { locale: Locale }) => {
  const { hero, sendMail } = dictionaries[locale];

  return (
    <div className="relative pt-4 pb-6 md:py-9 lg:flex justify-between items-center">
      <div className="sm: w-full  lg:w-[95%] xl:w-[60%]">
        <div className=" pl-1.5 pr-2 pb-1 pt-1.5 w-fit  md:pl-3 md:pr-4 text-xs md:text-base  md:py-3  gap-1.5 md:gap-3 border border-gray-100 rounded-[40px] dark:bg-purple-200 flex items-center">
          {/* Swapped with CSS because the server can't know the theme */}
          <Image
            src={GreenLight}
            alt=""
            width={20}
            height={20}
            className="w-3 h-auto md:w-6 dark:hidden"
          />
          <Image
            src={GreenDark}
            alt=""
            width={20}
            height={20}
            className="hidden w-3 h-auto md:w-6 dark:block"
          />
          <p>{hero.availability}</p>
        </div>

        <h1 className="font-bold mt-3 md:mt-4  text-3xl  sm:text-4xl md:text-5xl xl:text-6xl leading-[70px] sm:leading-[80px] lg:leading-[96px] xl:leading-[96px] ">
          <Image
            src={ProfilePicture}
            preload
            width={120}
            height={124}
            alt="Oluremi Bello"
            className="inline mr-5 sm:mr-7  md:mr-10  w-[60px] sm:w-[90px] md:w-[120px] h-auto rounded-xl"
          />{" "}
          {hero.greeting}
          <br />
          {hero.article && (
            <>
              <span className="text-gray-100">{hero.article}</span>{" "}
            </>
          )}
          <span className="text-pink-100 xl:whitespace-nowrap">{hero.job}</span>
        </h1>
        <p className="lg:w-[80%] sm:mt-3 leading-7 text-sm sm:text-base sm:leading-9   md:leading-9 lg:leading-10 lg:text-lg md:text-xl">
          {hero.intro}
        </p>

        <motion.button
          onClick={() =>
            (window.location.href = "mailto:awujoolabello@gmail.com")
          }
          className="text-white mt-2 sm:mt-3 py-2 px-[22.3px] sm:py-5 sm:px-12 rounded-[50px] text-sm md:text-base lg:text-lg bg-black transition-all duration-300 ease-in-out focus:outline-none"
          whileHover={{ scale: 1.05, backgroundColor: "#1a1a1a" }} // Hover effect
          whileTap={{ scale: 0.95 }} // Click effect (shrink)
          whileFocus={{ boxShadow: "0 0 12px rgba(255,255,255,0.5)" }} // Focus ring effect
        >
          {sendMail}
        </motion.button>
      </div>

      <div className="  sm:mt-10 md:mt-16 relative right-12 sm:left-20 md:left-40  lg:left-0 lg:right-0 w-fit gap-8 flex scale-75 sm:scale-100 md:scale-125  lg:scale-95 xl:scale-100 xl:relative xl:right-0 xl:left-0  items-center">
        <div className="relative top-6">
          <AnimatedArrows />
        </div>

        <AnimatedSkills />
      </div>
    </div>
  );
};

export default HeroSection;

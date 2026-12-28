"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import ReactLogo from "../../../../public/assets/skills/react.svg";
import GoLogo from "../../../../public/assets/skills/go.svg";
import NodeLogo from "../../../../public/assets/skills/nodejs.svg";
import PostgresLogo from "../../../../public/assets/skills/postgresql.svg";
import DockerLogo from "../../../../public/assets/skills/docker.svg";
import TypeScriptLogo from "../../../../public/assets/skills/typescript.svg";

const AnimatedSkills = () => {
  return (
    <div className="relative items-center h-[200px] mt-10 w-[300px]">
      {/* First Row - Three Icons */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 5 }}
        whileHover={{ scale: 1.1, rotate: 15 }}
        drag
        dragConstraints={{ left: -50, right: 50, top: -50, bottom: 50 }}
        className="flex justify-between items-center border-gray-100 bg-[#FBFAFA] dark:bg-purple-200 shadow-lg  rounded-full px-6 w-full border h-[74px] transition-all"
      >
        <Image src={GoLogo} alt="Go" width={60} height={60} />
        <Image src={NodeLogo} alt="Node.js" width={44} height={44} />
        <Image src={PostgresLogo} alt="PostgreSQL" width={44} height={44} />
      </motion.div>

      {/* Second Row - Single Icon (Diagonal) */}
      <motion.div
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 5, delay: 0.2 }}
        whileHover={{ scale: 1.1, rotate: -17.52 }}
        drag
        dragConstraints={{ left: -50, right: 50, top: -50, bottom: 50 }}
      >
        <div className="relative flex justify-between left-[50px] items-center gap-3 border-gray-100 bg-[#FBFAFA] dark:bg-purple-200 shadow-lg rounded-full px-6 border rotate-[17.52deg] w-[80%] h-[74px] transition-all">
          <Image
            src={DockerLogo}
            alt="Docker"
            width={50}
            height={50}
            className="-rotate-[17.52deg]"
          />
        </div>
      </motion.div>

      {/* Third Row - Two Icons */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 5, delay: 0.4 }}
        whileHover={{ scale: 1.1, rotate: 15.25 }}
        drag
        dragConstraints={{ left: -50, right: 50, top: -50, bottom: 50 }}
      >
        <div className="flex relative justify-between bottom-[15px] right-[15%] items-center border-gray-100 bg-[#FBFAFA] dark:bg-purple-200 shadow-lg rounded-full px-6 py-3 border -rotate-[15.25deg] h-[74px] w-[115%] transition-all">
          <Image
            src={TypeScriptLogo}
            alt="TypeScript"
            width={168}
            height={40}
            className="rotate-[15.12deg]"
          />
          <Image src={ReactLogo} alt="React" width={40} height={40} />
        </div>
      </motion.div>
    </div>
  );
};

export default AnimatedSkills;

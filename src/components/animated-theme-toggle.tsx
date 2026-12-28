"use client";

import { useTheme } from "next-themes";
import { FaMoon } from "react-icons/fa";
import { TbSunFilled } from "react-icons/tb";
import useSound from "use-sound";

const AnimatedThemeToggle = ({ label }: { label: string }) => {
  const { resolvedTheme, setTheme } = useTheme();
  const [play] = useSound("/sounds/click.mp3", { volume: 2 });

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
    play();
  };

  return (
    <button
      type="button"
      aria-label={label}
      onClick={toggleTheme}
      className="relative w-16 h-10 flex items-center bg-gray-300 dark:bg-purple-100 rounded-full p-1 transition-all"
    >
      <FaMoon size={18} className="absolute left-2 text-black" />
      {/* Sits over the icon that isn't in use */}
      <span className="w-6 h-6 bg-white dark:bg-purple-200 rounded-full shadow-md transition-transform duration-300 translate-x-8 dark:translate-x-0" />
      <TbSunFilled size={18} className="absolute right-2 text-white" />
    </button>
  );
};

export default AnimatedThemeToggle;

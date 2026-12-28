"use client";

import { useTheme } from "next-themes";
import { FaMoon } from "react-icons/fa";
import { TbSunFilled } from "react-icons/tb";

// Both icons are rendered and CSS shows the right one, because the theme isn't
// known on the server.
const ThemeToggle = ({ label }: { label: string }) => {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="grid place-items-center w-12 h-12 rounded-full border border-gray-100 text-purple-100 dark:border-transparent dark:bg-purple-200 dark:text-white"
    >
      <FaMoon size={22} className="dark:hidden" />
      <TbSunFilled size={30} className="hidden dark:block" />
    </button>
  );
};

export default ThemeToggle;

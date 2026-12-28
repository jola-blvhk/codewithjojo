import type { Locale } from "@/i18n/config";

// Drawn as SVG because Windows doesn't display flag emoji.
const UnitedKingdom = () => (
  <>
    <path fill="#012169" d="M0 0h60v40H0z" />
    <path stroke="#fff" strokeWidth="8" d="m0 0 60 40M60 0 0 40" />
    <path stroke="#C8102E" strokeWidth="3" d="m0 0 60 40M60 0 0 40" />
    <path stroke="#fff" strokeWidth="13" d="M30 0v40M0 20h60" />
    <path stroke="#C8102E" strokeWidth="8" d="M30 0v40M0 20h60" />
  </>
);

const Portugal = () => (
  <>
    <path fill="#DA291C" d="M0 0h60v40H0z" />
    <path fill="#046A38" d="M0 0h24v40H0z" />
    <circle cx="24" cy="20" r="8.5" fill="none" stroke="#FFE900" strokeWidth="2.5" />
    <path
      fill="#fff"
      stroke="#DA291C"
      strokeWidth="2.5"
      d="M19 14.5h10V21a5 5 0 0 1-10 0z"
    />
    <path fill="#003DA5" d="M23 16.5h2v2h-2zM23 20h2v2h-2zM23 23.2h2v1.6h-2z" />
  </>
);

const flags = { en: UnitedKingdom, pt: Portugal };

const Flag = ({ locale }: { locale: Locale }) => {
  const Shape = flags[locale];
  return (
    <svg
      viewBox="0 0 60 40"
      aria-hidden="true"
      className="w-6 h-4 shrink-0 rounded-[3px]"
    >
      <Shape />
    </svg>
  );
};

export default Flag;

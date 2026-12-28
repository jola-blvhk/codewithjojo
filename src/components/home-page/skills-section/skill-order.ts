// The order skills appear in on the homepage. Names must match Sanity;
// any skill not listed here is shown at the end.
const SKILL_ORDER = [
  // Back end and infrastructure
  "Go",
  "Node.js",
  "REST APIs",
  "PostgreSQL",
  "Redis",
  "Docker",
  "GitHub Actions (CI/CD)",
  // Languages
  "TypeScript",
  "JavaScript",
  "Python",
  "Java",
  // Front end
  "React",
  "Next JS",
  "React Native",
  "Redux",
  "Tailwind CSS",
  "Material UI",
  "Chakra UI",
  "HTML5",
  "CSS3",
  // Tools
  "Git",
  "PostHog",
];

const position = (name: string) => {
  const index = SKILL_ORDER.indexOf(name.trim());
  return index === -1 ? SKILL_ORDER.length : index;
};

export const sortSkills = <T extends { name: string }>(skills: T[]): T[] =>
  [...skills].sort((a, b) => position(a.name) - position(b.name));

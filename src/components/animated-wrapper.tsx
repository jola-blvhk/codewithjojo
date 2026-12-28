// Fades in with CSS rather than JavaScript, so server-rendered content is
// visible before (or without) hydration.
export default function AnimatedWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="page-fade-in">{children}</div>;
}

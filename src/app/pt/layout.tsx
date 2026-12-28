import SiteLayout, { siteMetadata } from "@/app/site-layout";

export const metadata = siteMetadata("pt");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <SiteLayout locale="pt">{children}</SiteLayout>;
}

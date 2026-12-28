import SiteLayout, { siteMetadata } from "@/app/site-layout";

export const metadata = siteMetadata("en");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <SiteLayout locale="en">{children}</SiteLayout>;
}

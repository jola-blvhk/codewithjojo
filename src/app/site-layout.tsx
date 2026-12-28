import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import ThemeProvider from "./provider";
import React from "react";
import Header from "@/components/header";
import { htmlLang, type Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import AnimatedWrapper from "@/components/animated-wrapper";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Vercel sets this to the site's main domain, so previews follow a custom one
const siteUrl =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "codewithjojo.vercel.app";

export const siteMetadata = (locale: Locale): Metadata => ({
  metadataBase: new URL(`https://${siteUrl}`),
  title: dictionaries[locale].meta.title,
  description: dictionaries[locale].meta.description,
  openGraph: { type: "website", siteName: "Oluremi Bello" },
  twitter: { card: "summary_large_image" },
});

/** The <html> shell that both languages' root layouts share. */
export default function SiteLayout({
  children,
  locale,
}: Readonly<{
  children: React.ReactNode;
  locale: Locale;
}>) {
  return (
    <html lang={htmlLang[locale]} suppressHydrationWarning>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-GV9TX6753D"
          strategy="beforeInteractive"
        />
        <Script id="google-tag" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-GV9TX6753D');
          `}
        </Script>
      </head>
      <body className={` scrollbar-hide ${poppins.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <AnimatedWrapper>
            <Header locale={locale} />
            {children}
          </AnimatedWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}

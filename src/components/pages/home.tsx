import { preconnect } from "react-dom";
import HeroSection from "@/components/home-page/hero-section/hero-section";
import FeaturedWork from "@/components/home-page/featured-work";
import ReviewsSection from "@/components/home-page/reviews-section/reviews-section";
import Snapshot from "@/components/home-page/snapshot";
import Footer from "@/components/footer";
import type { Locale } from "@/i18n/config";
import { getHomeContent } from "@/sanity/home";

export default async function HomePage({ locale }: { locale: Locale }) {
  preconnect("https://cdn.sanity.io");
  const { projects, reviews } = await getHomeContent();

  return (
    <section className="paddingX">
      <section className="maxWidthSection ">
        <HeroSection locale={locale} />
        <Snapshot locale={locale} />
        <FeaturedWork projects={projects} locale={locale} />
        <ReviewsSection reviews={reviews} locale={locale} />
        <Footer locale={locale} />
      </section>
    </section>
  );
}

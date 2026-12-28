"use client";

import React, { useEffect } from "react";
import ReviewCard from "./reviews-card";
import { client } from "@/sanity/client";
import imageUrlBuilder from "@sanity/image-url";
import { SanityImageSource } from "@sanity/image-url/lib/types/types";
import type { Review } from "@/sanity/home";
import type { Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { localizeReview } from "@/i18n/sanity-content";
import "keen-slider/keen-slider.min.css";
import { useKeenSlider } from "keen-slider/react";

const { projectId, dataset } = client.config();

const urlFor = (source: SanityImageSource) =>
  projectId && dataset
    ? imageUrlBuilder({ projectId, dataset }).image(source)
    : null;

interface ReviewsSectionProps {
  reviews: Review[];
  locale: Locale;
}

const ReviewsSection = ({ reviews, locale }: ReviewsSectionProps) => {
  const t = dictionaries[locale].reviews;
  // Keen slider setup
  const [sliderRef, instanceRef] = useKeenSlider(
    {
      loop: true,
      slides: {
        perView: 3,
        spacing: 45,
      },
      mode: "free", // Change 'snap' to 'free' to allow scrolling
      breakpoints: {
        "(max-width: 1200px)": {
          slides: { perView: 2, spacing: 15 },
        },
        "(max-width: 768px)": {
          slides: { perView: 1, spacing: 10 },
        },
      },
      created(s) {
        s.moveToIdx(1, true); // Optional: move to second slide initially
      },
      animationEnded(s) {
        setTimeout(() => s.next(), 5000);
      },
    },
    [],
  );

  // Ensure re-render on screen resize
  useEffect(() => {
    if (instanceRef.current) {
      instanceRef.current.update();
    }
  }, [instanceRef, reviews]);

  return (
    <section className="my-14 md:my-16 lg:my-20 xl:my-32">
      <h1 className="font-bold text-center text-3xl lg:text-5xl">
        {t.title}
      </h1>

      <div ref={sliderRef} className="keen-slider mt-10 md:mt-16">
        {reviews.map((original, index) => {
          const review = localizeReview(original, locale);
          const reviewImageUrl = review.imageUrl
            ? urlFor(review.imageUrl)
                ?.width(120)
                .height(120)
                .auto("format")
                .url()
            : null;

          return (
            <div
              key={index}
              className="keen-slider__slide grid md:flex justify-center snap-center"
            >
              <ReviewCard
                name={review.fullName}
                byline={t.byline(review.Role, review.company)}
                note={review.isTranslated ? t.translated : null}
                text={review.review}
                imageSrc={reviewImageUrl || undefined}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ReviewsSection;

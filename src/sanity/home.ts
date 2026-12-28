import imageUrlBuilder from "@sanity/image-url";
import { client } from "./client";

export interface ProjectCard {
  title: string;
  slug: string;
  subcategory: string;
  imageUrl: string | null;
  imageSize: number | null;
}

export interface Skill {
  name: string;
  iconUrl: string | null;
}

export interface Review {
  fullName: string;
  Role: string;
  company: string;
  review: string;
  imageUrl: string | null;
}

const HOME_QUERY = `{
  "projects": *[_type == "project" && defined(slug.current)]{
    title,
    "slug": slug.current,
    subcategory,
    "imageUrl": image.asset->url,
    "imageSize": image.asset->size
  },
  "skills": *[_type == "skill"]{ name, "iconUrl": icon.asset->url },
  "reviews": *[_type == "review"]{
    fullName,
    Role,
    company,
    review,
    "imageUrl": image.asset->url
  }
}`;

interface HomeContent {
  projects: ProjectCard[];
  skills: Skill[];
  reviews: Review[];
}

// Projects shown first on the homepage, in this order. The rest follow.
const FEATURED_PROJECTS = ["blnk-cloud", "blnk-maps"];

const position = ({ slug }: ProjectCard) => {
  const index = FEATURED_PROJECTS.indexOf(slug);
  return index === -1 ? FEATURED_PROJECTS.length : index;
};

export const getHomeContent = async () => {
  const content = await client.fetch<HomeContent>(
    HOME_QUERY,
    {},
    // Content edited in Sanity shows up on the site within this many seconds.
    { next: { revalidate: 60 } }
  );

  return {
    ...content,
    projects: [...content.projects].sort((a, b) => position(a) - position(b)),
  };
};

const HEAVY_SVG_BYTES = 200_000;

/**
 * Some covers are SVG files with multi-megabyte photos embedded in them, which
 * Sanity serves unchanged unless it's asked for another format. Those become
 * WebP. Light SVGs are left alone, because they load quickly and Sanity can't
 * draw the WebP images inside them.
 */
export const projectCoverUrl = ({ imageUrl, imageSize }: ProjectCard) => {
  if (!imageUrl) return null;
  const image = imageUrlBuilder(client).image(imageUrl).width(900);
  const isHeavySvg =
    imageUrl.endsWith(".svg") && (imageSize ?? 0) > HEAVY_SVG_BYTES;

  return isHeavySvg
    ? image.format("webp").quality(85).url()
    : image.auto("format").url();
};

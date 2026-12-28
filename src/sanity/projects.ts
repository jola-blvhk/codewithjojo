import { cache } from "react";
import imageUrlBuilder from "@sanity/image-url";
import { client } from "./client";

export interface ProjectDetails {
  title: string;
  tagline: string | null;
  description: string;
  role: string | null;
  technologies: string[] | null;
  liveDemoLink: string | null;
  isPublicRepo: boolean | null;
  github: string | null;
  imageUrl: string | null;
  images: string[] | null;
}

// Content edited in Sanity shows up on the site within this many seconds.
const options = { next: { revalidate: 60 } };

const PROJECT_QUERY = `*[_type == "project" && slug.current == $slug][0]{
  title,
  tagline,
  description,
  role,
  technologies,
  liveDemoLink,
  isPublicRepo,
  github,
  "imageUrl": image.asset->url,
  "images": images[defined(asset)].asset->url
}`;

const PROJECT_SLUGS_QUERY = `*[_type == "project" && defined(slug.current)].slug.current`;

// cache() lets the page and its metadata share one request.
export const getProject = cache((slug: string) =>
  client.fetch<ProjectDetails | null>(PROJECT_QUERY, { slug }, options),
);

export const getProjectSlugs = () =>
  client.fetch<string[]>(PROJECT_SLUGS_QUERY, {}, options);

const builder = imageUrlBuilder(client);

export const projectImageUrl = (
  source: string,
  width: number,
  height: number,
) => builder.image(source).width(width).height(height).auto("format").url();

/** JPEG, because some apps don't show WebP images in link previews. */
export const projectShareUrl = (source: string) =>
  builder.image(source).width(1200).height(630).format("jpg").quality(85).url();

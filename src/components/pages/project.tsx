import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetails from "@/components/project-details-page/main-page";
import { alternatesFor, type Locale } from "@/i18n/config";
import { localizeProject } from "@/i18n/sanity-content";
import {
  getProject,
  getProjectSlugs,
  projectImageUrl,
} from "@/sanity/projects";

export const projectStaticParams = async () =>
  (await getProjectSlugs()).map((slug) => ({ slug }));

const getLocalizedProject = async (slug: string, locale: Locale) => {
  const project = await getProject(slug);
  if (!project) notFound();
  return localizeProject(project, slug, locale);
};

export async function projectMetadata(
  slug: string,
  locale: Locale,
): Promise<Metadata> {
  const project = await getLocalizedProject(slug, locale);

  const title = `${project.title.trim()} | Oluremi Bello`;
  const description = project.tagline ?? project.description;
  // Social sites don't display SVG previews
  const preview = [project.imageUrl, ...(project.images ?? [])].find(
    (url) => url && !url.endsWith(".svg"),
  );

  return {
    title,
    description,
    alternates: alternatesFor(locale, `/project-details/${slug}`),
    openGraph: {
      title,
      description,
      type: "website",
      images: preview
        ? [
            {
              url: projectImageUrl(preview, 1200, 630),
              width: 1200,
              height: 630,
            },
          ]
        : undefined,
    },
    twitter: { card: preview ? "summary_large_image" : "summary" },
  };
}

export default async function ProjectPage({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
}) {
  const project = await getLocalizedProject(slug, locale);

  const slides = (project.images ?? []).map((url) =>
    projectImageUrl(url, 750, 380),
  );

  return <ProjectDetails details={project} slides={slides} locale={locale} />;
}

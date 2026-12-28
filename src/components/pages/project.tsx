import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetails from "@/components/project-details-page/main-page";
import type { Locale } from "@/i18n/config";
import { localizeProject } from "@/i18n/sanity-content";
import { pageMetadata } from "@/lib/metadata";
import {
  getProject,
  getProjectSlugs,
  projectImageUrl,
  projectShareUrl,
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

  const name = project.title.trim();
  // Social sites don't display SVG previews
  const preview = [project.imageUrl, ...(project.images ?? [])].find(
    (url) => url && !url.endsWith(".svg"),
  );

  return pageMetadata({
    locale,
    path: `/project-details/${slug}`,
    title: `${name} | Oluremi Bello`,
    description: project.tagline ?? project.description,
    image: preview ? { url: projectShareUrl(preview), alt: name } : undefined,
  });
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

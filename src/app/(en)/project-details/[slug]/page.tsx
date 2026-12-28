import ProjectPage, {
  projectMetadata,
  projectStaticParams,
} from "@/components/pages/project";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = projectStaticParams;

export async function generateMetadata({ params }: ProjectPageProps) {
  return projectMetadata((await params).slug, "en");
}

export default async function ProjectDetailsPage({ params }: ProjectPageProps) {
  return <ProjectPage slug={(await params).slug} locale="en" />;
}

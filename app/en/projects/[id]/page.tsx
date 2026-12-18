import { notFound } from "next/navigation";
import PageContent from "@/components/ProjectContent";
import projects from "@/data/projects";
import { getLocalizedProject } from "@/lib/localized-content";
import { englishMetadata } from "../../metadata";

export function generateStaticParams() {
  return projects.map(({ id }) => ({ id }));
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const source = projects.find(project => project.id === id);
  if (!source) notFound();
  const project = getLocalizedProject(source, "ltr");
  return englishMetadata(project.Title, project.Description, "/projects/" + id, "/api/og?projectId=" + id);
}

export default async function Page({ params }: Props) {
  return <PageContent english id={(await params).id} />;
}

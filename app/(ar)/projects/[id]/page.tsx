import PageContent from "@/components/ProjectContent";
import { notFound } from "next/navigation";

import { createPageMetadata } from "@/config/seo";
import projectsData from "@/data/projects";

interface ProjectDetailsProps {
  params: Promise<{ id: string }>;
}

export const generateMetadata = async ({
  params,
}: ProjectDetailsProps) => {
  const { id } = await params;
  const project = projectsData.find((project) => project.id === id);

  if (!project) {
    notFound();
  }

  const title = project.Title.trim();
  const description = project.metaDescription.trim();
  const path = `/projects/${id}`;
  const metadata = createPageMetadata(
    title,
    description,
    path,
    `/api/og?projectId=${id}`,
  );

  return {
    ...metadata,
    keywords: project.keyWords,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
    },
  };
};


export function generateStaticParams() {
  return projectsData.map((project) => ({ id: project.id }));
}

export default async function Page({ params }: ProjectDetailsProps) {
  return <PageContent id={(await params).id} />;
}

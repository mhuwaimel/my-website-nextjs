import { notFound } from "next/navigation";

import ProjectGallery from "@/components/Projects/project-gallery";
import { createPageMetadata, siteConfig } from "@/config/seo";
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

export default async function ProjectDetails({ params }: ProjectDetailsProps) {
  const { id } = await params;
  const project = projectsData.find((project) => project.id === id);

  if (!project) {
    notFound();
  }

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.Title.trim(),
    description: project.Description_All.trim(),
    url: `${siteConfig.url}/projects/${id}`,
    image: `${siteConfig.url}/api/og?projectId=${id}`,
    keywords: project.keyWords.join(", "),
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "الرئيسية",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "المشاريع",
        item: `${siteConfig.url}/projects`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.Title.trim(),
        item: `${siteConfig.url}/projects/${id}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([projectJsonLd, breadcrumbJsonLd]).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />
      <ProjectGallery projectId={id} />
    </>
  );
}

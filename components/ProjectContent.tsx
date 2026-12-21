import { notFound } from "next/navigation";
import ProjectGallery from "@/components/Projects/project-gallery";
import { siteConfig } from "@/config/seo";
import projectsData from "@/data/projects";
import { getLocalizedProject } from "@/lib/localized-content";

export default function ProjectDetails({ id, english = false }: { id: string; english?: boolean }) {
  const source = projectsData.find((project) => project.id === id);

  if (!source) {
    notFound();
  }

  const project = getLocalizedProject(source, english ? "ltr" : "rtl");
  const base = siteConfig.url + (english ? "/en" : "");
  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    inLanguage: english ? "en" : "ar-SA",
    name: project.Title.trim(),
    description: project.Description_All.trim(),
    url: `${base}/projects/${id}`,
    image: `${siteConfig.url}/api/og?projectId=${id}`,
    dateModified: project.updatedAt,
    keywords: project.keyWords.join(", "),
    author: {
      "@type": "Person",
      "@id": siteConfig.url + "/#person",
      name: english ? "Mohammed AlHuwimmel" : siteConfig.name,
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
        name: english ? "Home" : "الرئيسية",
        item: base,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: english ? "Projects" : "المشاريع",
        item: `${base}/projects`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.Title.trim(),
        item: `${base}/projects/${id}`,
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
      <article><ProjectGallery project={project} english={english} /></article>
    </>
  );
}

import projects from "@/data/projects";
import { siteConfig } from "@/config/seo";
import ProjectsGrid from "@/components/Projects/project-grid";
import { getLocalizedProject } from "@/lib/localized-content";

export default function ProjectsPage({ english = false }: { english?: boolean }) {
  const base = siteConfig.url + (english ? "/en" : "");
  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    url: base + "/projects",
    name: english ? "Software and Education Projects" : "المشاريع التقنية",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map(project => getLocalizedProject(project, english ? "ltr" : "rtl")).map(({ id, Title }, index) => ({
        "@type": "ListItem", position: index + 1, name: Title,
        url: base + "/projects/" + id,
      })),
    },
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(collection).replace(/</g, "\\u003c"),
    }} />
    <ProjectsGrid english={english} />
  </>;
}

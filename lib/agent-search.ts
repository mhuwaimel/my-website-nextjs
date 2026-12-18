import projects from "@/data/projects";
import experiences from "@/data/experience";
import { siteConfig } from "@/config/seo";
import { getLocalizedExperience, getLocalizedProject } from "@/lib/localized-content";
import type { Dir } from "@/lib/i18n";
import type { ExperienceItem } from "@/data/experience";
import type { Project } from "@/data/projects";

export const searchInstructions =
  "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.";
export const searchDocumentation =
  "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/";

type SearchDocument = { title: string; url: string; content: string };

function getProjectDocuments(dir: Dir, prefix: string, lang: "ar" | "en"): SearchDocument[] {
  return (projects as Project[]).map((project) => {
    const localized = getLocalizedProject(project, dir);
    return {
      title: localized.Title,
      url: `${prefix}/projects/${project.id}`,
      content: [
        localized.Title,
        localized.Description,
        localized.Description_All,
        localized.study[lang][0],
        localized.study[lang][1],
        localized.techStack.map(({ name }) => name).join(" "),
        localized.keyWords.join(" "),
      ].filter(Boolean).join(" "),
    };
  });
}

function getExperienceDocuments(dir: Dir, prefix: string): SearchDocument[] {
  return (experiences as ExperienceItem[]).map((experience) => {
    const localized = getLocalizedExperience(experience, dir);
    return {
      title: localized.position.trim(),
      url: `${prefix}/experience`,
      content: [localized.position, localized.Place, localized.Description, localized.Start, localized.EndJob]
        .filter(Boolean).join(" "),
    };
  });
}

function getDocuments(dir: Dir): SearchDocument[] {
  const prefix = dir === "ltr" ? "/en" : "";
  const lang = dir === "ltr" ? "en" : "ar";
  const homeTitle = dir === "ltr" ? "Mohammed AlHuwimmel" : "المهندس محمد الهويمل";

  const documents: SearchDocument[] = [
    {
      title: homeTitle,
      url: `${prefix}/`,
      content: dir === "ltr"
        ? "Software developer and educational supervisor in Saudi Arabia. Explore software projects, experience, GitHub repositories, and contact information."
        : "مطور برمجيات ومشرف تربوي في المملكة العربية السعودية. استكشف المشاريع والخبرات ومستودعات GitHub وبيانات التواصل.",
    },
    {
      title: dir === "ltr" ? "Projects" : "المشاريع",
      url: `${prefix}/projects`,
      content: dir === "ltr"
        ? "Software and education projects including training management, school leadership, educational supervision, learning analytics, OMR grading, and the Sanad learning platform."
        : "مشاريع البرمجيات والتعليم، وتشمل إدارة التدريب والقيادة المدرسية والإشراف التربوي وتحليلات التعليم والتصحيح الآلي ومنصة سند التعليمية.",
    },
    {
      title: dir === "ltr" ? "Professional Experience" : "الخبرات المهنية",
      url: `${prefix}/experience`,
      content: dir === "ltr"
        ? "Professional experience in software development, computer engineering, information systems, computer teaching, educational supervision and school administration."
        : "خبرات مهنية في تطوير البرمجيات وهندسة الحاسب ونظم المعلومات وتعليم الحاسب والإشراف التربوي والإدارة المدرسية.",
    },
    {
      title: dir === "ltr" ? "Contact" : "تواصل",
      url: `${prefix}/contact`,
      content: dir === "ltr"
        ? "Contact Mohammed AlHuwimmel about software development projects and professional collaboration."
        : "تواصل مع محمد العصيمي بشأن مشاريع تطوير البرمجيات والتعاون المهني.",
    },
    {
      title: dir === "ltr" ? "GitHub Projects" : "مشاريع GitHub",
      url: `${prefix}/github`,
      content: dir === "ltr"
        ? "Explore software repositories and open-source projects by Mohammed AlHuwimmel on GitHub."
        : "استكشف مستودعات البرمجيات والمشاريع مفتوحة المصدر لمحمد العصيمي على GitHub.",
    },
  ];

  return documents.concat(getProjectDocuments(dir, prefix, lang), getExperienceDocuments(dir, prefix));
}

export function searchSite(query: string, dir: Dir = "ltr") {
  const terms = query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];

  return getDocuments(dir)
    .map((document, index) => {
      const title = document.title.toLocaleLowerCase();
      const content = document.content.toLocaleLowerCase();
      const score = terms.reduce((total, term) => {
        const titleMatches = title.split(term).length - 1;
        const contentMatches = content.split(term).length - 1;
        return total + titleMatches * 5 + contentMatches;
      }, 0);
      return { ...document, score, index };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, 10)
    .map(({ title, url, content, score }) => ({
      title,
      url: new URL(url, siteConfig.url).href,
      content,
      score,
    }));
}

export function searchEndpointMetadata() {
  return {
    instructions: searchInstructions,
    endpoint: `${siteConfig.url}/.well-known/search?q={query}`,
    method: "GET",
    documentation: searchDocumentation,
  };
}

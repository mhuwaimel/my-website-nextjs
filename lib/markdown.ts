import { searchEndpointMetadata } from "@/lib/agent-search";
import { siteConfig } from "@/config/seo";
import projects from "@/data/projects";
import experiences from "@/data/experience";
import { getLocalizedProject, getLocalizedExperience } from "@/lib/localized-content";
import { dict } from "@/lib/i18n";

const siteName = "Mohammed AlHuwimmel";
const siteUrl = siteConfig.url;
const agent = searchEndpointMetadata();

function getPage(pathname: string): { title: string; description: string; body: string } | null {
  const english = pathname === "/en" || pathname.startsWith("/en/");
  const path = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
  const dir = english ? "ltr" : "rtl";
  const base = siteUrl + (english ? "/en" : "");
  const hero = dict[dir].hero;

  if (path === "/" || path === "") {
    return {
      title: english ? siteName + " | Software Developer and Educational Supervisor" : "محمد الهويمل | مطور برمجيات ومشرف تربوي",
      description: english
        ? "Explore my work in web development, educational supervision, school administration and learning analytics."
        : "تعرف على أعمالي في تطوير الويب والإشراف التربوي والإدارة المدرسية وتحليلات التعلم.",
      body: [`# ${hero.name}`, hero.profession, hero.bio,
        ...(["projects", "experience", "github", "contact"] as const)
          .map(key => `[${dict[dir].pageTitles[key]}](${base}/${key})`)].join("\n\n"),
    };
  }

  if (path === "/projects") {
    return {
      title: english ? "Software and Education Projects" : "المشاريع",
      description: english
        ? "Explore web applications for school leadership, teacher training, automated grading and educational analytics."
        : "مجموعة من مشاريع البرمجيات والتعليم.",
      body: ["# " + dict[dir].pageTitles.projects, ...projects.map(source => {
        const p = getLocalizedProject(source, dir);
        return `- [${p.Title}](${base}/projects/${p.id}) — ${p.Description.trim()}`;
      })].join("\n"),
    };
  }

  if (path.startsWith("/projects/")) {
    const source = projects.find(p => path === "/projects/" + p.id);
    if (!source) return null;
    const p = getLocalizedProject(source, dir);
    const [question, answer] = p.study[english ? "en" : "ar"];
    return {
      title: p.Title, description: english ? p.Description : p.metaDescription,
      body: ["# " + p.Title, p.Description_All.trim(), "## " + question, answer,
        "## " + dict[dir].project.technologies, p.techStack.map(item => item.name).join(", "),
        `[${dict[dir].pageTitles.projects}](${base}/projects)`].join("\n\n"),
    };
  }
  if (path === "/github") {
    const title = dict[dir].sections.ghTitle;
    const description = dict[dir].sections.ghSub;
    return { title, description, body: `# ${title}\n\n${description}\n\n[mhuwaimel](${siteConfig.links.github})` };
  }
  if (path === "/experience") {
    return {
      title: english ? "Experience" : "الخبرات",
      description: english ? "Professional experience in software development and education." : "الخبرات المهنية في تطوير البرمجيات والتعليم.",
      body: ["# " + dict[dir].pageTitles.experience, ...experiences.map(source => {
        const job = getLocalizedExperience(source, dir);
        return ["## " + job.position, job.Place, job.Description].filter(Boolean).join("\n\n");
      })].join("\n\n"),
    };
  }

  if (path === "/contact") {
    return {
      title: english ? "Contact" : "تواصل معي",
      description: english ? "Get in touch with Mohammed AlHuwimmel." : "تواصل مع محمد الهويمل.",
      body: english
        ? `# Contact\n\n[Contact me](${siteUrl}/en/contact)`
        : `# تواصل معي\n\n[أرسل رسالة](${siteUrl}/contact)`,
    };
  }

  return null;
}

export async function renderPageMarkdown(pathname: string): Promise<string | null> {
  const page = getPage(pathname);
  if (!page) return null;

  return `---\ntitle: ${JSON.stringify(page.title)}\ndescription: ${JSON.stringify(page.description)}\nagent:\n  instructions: ${JSON.stringify(agent.instructions)}\n  endpoint: ${JSON.stringify(agent.endpoint)}\n  method: ${agent.method}\n  documentation: ${JSON.stringify(agent.documentation)}\n---\n\n${page.body}\n`;
}

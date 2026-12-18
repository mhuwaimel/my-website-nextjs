import { searchEndpointMetadata } from "@/lib/agent-search";

const siteName = "Mohammed AlHuwimmel";
const siteUrl = "https://mohamed.sa";
const agent = searchEndpointMetadata();

function getPage(pathname: string): { title: string; description: string; body: string } | null {
  const english = pathname === "/en" || pathname.startsWith("/en/");
  const path = pathname.replace(/^\/en/, "") || "/";

  if (path === "/" || path === "") {
    return {
      title: english ? siteName + " | Software Developer and Educational Supervisor" : "محمد الهويمل | مطور برمجيات ومشرف تربوي",
      description: english
        ? "Explore my work in web development, educational supervision, school administration and learning analytics."
        : "تعرف على أعمالي في تطوير الويب والإشراف التربوي والإدارة المدرسية وتحليلات التعلم.",
      body: english
        ? `# ${siteName}\n\nSoftware developer and educational supervisor.\n\n[Explore my projects](${siteUrl}/en/projects) · [Experience](${siteUrl}/en/experience) · [Contact](${siteUrl}/en/contact)`
        : `# محمد الهويمل\n\nمطور برمجيات ومشرف تربوي.\n\n[المشاريع](${siteUrl}/projects) · [الخبرات](${siteUrl}/experience) · [تواصل معي](${siteUrl}/contact)`,
    };
  }

  if (path === "/projects") {
    return {
      title: english ? "Software and Education Projects" : "المشاريع",
      description: english
        ? "Explore web applications for school leadership, teacher training, automated grading and educational analytics."
        : "مجموعة من مشاريع البرمجيات والتعليم.",
      body: english
        ? `# Projects\n\n[View all projects](${siteUrl}/en/projects)`
        : `# المشاريع\n\n[عرض جميع المشاريع](${siteUrl}/projects)`,
    };
  }

  if (path === "/experience") {
    return {
      title: english ? "Experience" : "الخبرات",
      description: english ? "Professional experience in software development and education." : "الخبرات المهنية في تطوير البرمجيات والتعليم.",
      body: english
        ? `# Experience\n\n[View my professional experience](${siteUrl}/en/experience)`
        : `# الخبرات\n\n[استعرض خبراتي المهنية](${siteUrl}/experience)`,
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

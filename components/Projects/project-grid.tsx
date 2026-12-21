import Link from "next/link";
import { ArrowRight } from "lucide-react";
import projects from "@/data/projects";
import ProjectItem from "./ProjectItem";
import { Chapter } from "@/components/Shared/Chapter";
import { dict } from "@/lib/i18n";
import { getLocalizedProject } from "@/lib/localized-content";

export default function ProjectsGrid({ english, preview = false }: { english: boolean; preview?: boolean }) {
  const dir = english ? "ltr" : "rtl";
  const t = dict[dir];
  const list = preview ? projects.filter(p => ["kashif-omr", "sanad-education-platform", "madrasati-analytics"].includes(p.id)).reverse() : projects;
  return (
    <Chapter number={english ? "02" : "٠٢"} label={t.nav.work}>
      <div id="work" className="mb-8">
        {preview ? <h2 className="text-primary">{t.sections.workKicker}</h2> : <h1>{t.sections.workTitle}</h1>}
        <p className="text-muted-foreground">{t.sections.workSub}</p>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        {list.map((p, index) => (
          <ProjectItem key={p.id} project={getLocalizedProject(p, dir)} featured={index === 0}
            english={english} preview={preview} />
        ))}
      </div>
      {preview && <Link className="ink-link mt-8" href={english ? "/en/projects" : "/projects"}>
        {english ? "View all projects" : "استعراض جميع المشاريع"}<ArrowRight className="rtl:rotate-180" size={20} />
      </Link>}
    </Chapter>
  );
}

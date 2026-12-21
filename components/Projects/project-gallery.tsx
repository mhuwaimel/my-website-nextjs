import { getLocalizedProject } from "@/lib/localized-content";
import Link from "next/link";
import projects, { type Project } from "@/data/projects";
import { Chapter } from "@/components/Shared/Chapter";
import { dict } from "@/lib/i18n";
import CoverflowCarousel from "./GalleryCarousel";
import ProjectTechStack from "./ProjectTechStack";

export default function ProjectGallery({ project, english }: { project: Project; english: boolean }) {
  const t = dict[english ? "ltr" : "rtl"];
  const [question, answer] = project.study[english ? "en" : "ar"];
  const prefix = english ? "/en" : "";
  const related = projects.find(p => p.id === project.relatedId);
  const number = english ? project.num : project.num.replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
  return (
    <Chapter number={number} label={t.pageTitles.projects}>
      <nav aria-label={english ? "Breadcrumb" : "مسار التنقل"} className="flex flex-wrap items-center gap-2 text-base text-muted-foreground">
        <Link className="ink-link" href={prefix || "/"}>{t.aria.home}</Link> /
        <Link className="ink-link" href={prefix + "/projects"}>{t.pageTitles.projects}</Link>
        <span className="hidden sm:inline" aria-hidden>/</span>
        <span className="sr-only sm:not-sr-only" aria-current="page">{project.Title}</span>
      </nav>
      <h1 className="mb-2">{project.Title}</h1>
      {project.fullStack && <p className="text-muted-foreground">{english ? "Role — Full Stack Developer" : "دوري في المشروع — تطوير الواجهات والخدمات الخلفية"}</p>}
      <div className="my-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.65fr)]">
        <div>
          <h2 className="mb-2 text-2xl">{t.project.overview}</h2>
          <p>{project.Description_All}</p>
          <h2 className="mt-6 mb-2 border-t pt-5 text-2xl text-accent">{question}</h2>
          <p>{answer}</p>
        </div>
        <div className="order-first min-w-0 lg:sticky lg:top-28 lg:order-last">
          <CoverflowCarousel key={project.id} title={project.Title} images={project.imgs.map(image => ({ src: image.img, alt: image.alt[english ? "en" : "ar"] }))} />
        </div>
      </div>
      <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t pt-5">
        <h2 className="text-2xl">{t.project.technologies}</h2>
        <ProjectTechStack project={project} />
      </div>
      {related && (
        <Link className="ink-link mt-6 inline-block" href={prefix + "/projects/" + related.id}>
          {english ? "Related project · " : "مشروع ذو صلة · "}
          {getLocalizedProject(related, english ? "ltr" : "rtl").Title}
        </Link>
      )}
    </Chapter>
  );
}

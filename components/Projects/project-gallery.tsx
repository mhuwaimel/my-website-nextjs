"use client";

import Link from "next/link";
import projectsData from "@/data/projects";

import GalleryCarousel from "./GalleryCarousel";
import ProjectTechStack from "./ProjectTechStack";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { getLocalizedProject } from "@/lib/localized-content";

const ProjectGallery = ({ projectId }: { projectId: string }) => {
  const { dir, t } = usePreferences();
  const sourceProject = projectsData.find((project) => project.id === projectId);
  if (!sourceProject) return <div>{t.project.notFound}</div>;
  const project = getLocalizedProject(sourceProject, dir);

  const ar = dir === "rtl";
  const [question, answer] = project.study[ar ? "ar" : "en"];
  const prefix = ar ? "" : "/en";
  return (
    <div>
      <div className="container mx-auto">
        <nav aria-label={ar ? "مسار التنقل" : "Breadcrumb"} className="mt-8 flex flex-wrap gap-2 text-sm text-[var(--muted)]">
          <Link href={prefix || "/"}>{t.aria.home}</Link> /
          <Link href={prefix + "/projects"}>{t.pageTitles.projects}</Link> /
          <span aria-current="page">{project.Title}</span>
        </nav>
        <div>
          <h1
            className="md:text-3xl font-bold text-start font-[Cairo] text-xl
         text-primary-dark dark:text-primary-light mt-6 mb-7"
          >
            {project.Title}
          </h1>
          {project.fullStack && <p>{ar ? "دوري في المشروع — تطوير الواجهات والخدمات الخلفية" : "Role — Full Stack Developer"}</p>}
        </div>
        <div className="mt-8 ">
          <div className="w-full ">
            {/* Single project client details */}
            <div className="mb-7">
              <h2 className="mb-2 text-xl font-semibold font-general-regular text-ternary-dark dark:text-ternary-light">
                {t.project.overview}
              </h2>
              <p className="md:text-2xl text-xl font-[tajawal] tracking-tighter text-secondary-dark dark:text-secondary-light">
                {project.Description_All}
              </p>
            </div>
            <section className="mb-7">
              <h2 className="mb-2 text-xl font-semibold">{question}</h2>
              <p className="text-xl leading-relaxed">{answer}</p>
            </section>
            <div className="mb-7">
              <h2 className="mb-2 text-xl font-semibold font-general-regular text-ternary-dark dark:text-secondary-light">
                {t.project.technologies}
              </h2>
              <div className="flex text-xl font-general-regular ">
                <div className="mb-7 min-w-0">
                  <ProjectTechStack project={project} />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Gallery */}
        <GalleryCarousel projectId={projectId} />
        {/* Info */}
      </div>
    </div>
  );
};

export default ProjectGallery;

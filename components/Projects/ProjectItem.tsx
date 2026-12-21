import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { dict } from "@/lib/i18n";

export default function ProjectItem({ project, english, featured, preview }: {
  project: Project; english: boolean; featured: boolean; preview: boolean;
}) {
  const Title = preview ? "h3" : "h2";
  const dir = english ? "ltr" : "rtl";
  return (
    <Link href={(english ? "/en" : "") + "/projects/" + project.id}
      className={featured ? "work-entry group md:col-span-2 lg:grid lg:grid-cols-[1.25fr_1fr] lg:gap-8" : "work-entry group"}>
      <div className="relative aspect-video overflow-hidden bg-muted">
        <Image src={project.Image} alt="" fill preload={featured && !preview}
          sizes={featured ? "(max-width:1023px) 92vw, (max-width:1440px) 43vw, 620px" : "(max-width:767px) 92vw, (max-width:1440px) 42vw, 560px"}
          className="object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-[1.025]" />
      </div>
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-base text-accent">{project.num}</span>
          <Title className="text-2xl text-primary group-hover:underline">{project.Title}</Title>
        </div>
        {featured && <p className="font-semibold text-accent">{project.study[english ? "en" : "ar"][0]}</p>}
        <p className="line-clamp-3 text-muted-foreground">{project.Description}</p>
        <ul className="mt-auto flex flex-wrap gap-2">
          {project.techStack.slice(0,4).map(({ name }) => <li key={name}><Badge variant="tech" dir="ltr">{name}</Badge></li>)}
        </ul>
        <span className="ink-link">{dict[dir].viewProject}<ArrowRight size={18} className="rtl:rotate-180" /></span>
      </div>
    </Link>
  );
}

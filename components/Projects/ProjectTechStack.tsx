"use client";

import Link from "next/link";
import React from "react";
import { Link2 } from "lucide-react";
import type { Project } from "@/data/projects";
import { usePreferences } from "@/components/providers/PreferencesProvider";

function ProjectTechStack({ project }: { project: Project }) {
  const { t } = usePreferences();
  return (
    <ul className="flex flex-wrap items-center gap-2">
      {project.techStack.map((item, index) => {
        const isLast = index === project.techStack.length - 1;
        return (
          <li key={index} className="flex items-center text-muted-foreground">
            <span dir="auto" className="font-mono text-sm font-medium text-primary">
              {item.name}
            </span>
            {!isLast && ","}
            {isLast && project.link && (
              <Link
                target="_blank"
                rel="noopener noreferrer"
                className="ink-link ms-2 shrink-0"
                href={project.link}
                aria-label={t.project.projectLink}
                title={t.project.projectLink}
              >
                <Link2 size={18} aria-hidden="true" />{t.project.projectLink}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default ProjectTechStack;

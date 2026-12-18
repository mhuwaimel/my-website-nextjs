"use client";

import Link from "next/link";
import React from "react";
import { Link2 } from "lucide-react";
import type { Project } from "@/data/projects";
import { usePreferences } from "@/components/providers/PreferencesProvider";

function ProjectTechStack({ project }: { project: Project }) {
  const { t } = usePreferences();
  return (
    <ul className="flex flex-wrap gap-[6px]">
      {project.techStack.map((item, index) => {
        return (
          <li key={index} className="flex mb-2  dark:text-ternary-light ">
            <span className="text-[11.5px] font-bold md:font-light md:text-lg  text-[#6936f5]">
              {item.name}
            </span>
            {index !== project.techStack.length - 1 && ","}
          </li>
        );
      })}
      {project.link && (
        <li>
          <Link
            target="_blank"
            rel="noopener noreferrer"
            className="mr-4 text-left"
            href={project.link}
            aria-label={t.project.projectLink}
            title={t.project.projectLink}
          >
            <Link2 className="text-3xl font-extrabold" />
          </Link>
        </li>
      )}
    </ul>
  );
}

export default ProjectTechStack;

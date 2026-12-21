"use client";

import { ExternalLink, GitFork, Star } from "lucide-react";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { Chapter } from "@/components/Shared/Chapter";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
}

export default function GitHubProjectList({ repositories }: { repositories: GitHubRepo[] }) {
  const { t, isRTL } = usePreferences();
  return (
    <Chapter number={isRTL ? "٠٤" : "04"} label={t.sections.ghKicker}>
      <h1 id="github">{t.sections.ghTitle}</h1>
      <p className="mb-8 text-muted-foreground">{t.sections.ghSub}</p>
      {!repositories.length && (
        <div className="border-y py-8">
          <p role="status" className="text-destructive">{t.repos.error}</p>
          <a className="ink-link" href="https://github.com/mhuwaimel">
            {isRTL ? "تصفح مستودعات محمد الهويمل على GitHub" : "Browse Mohammed’s repositories on GitHub"}
          </a>
          <a className="ink-link block" href={isRTL ? "/projects" : "/en/projects"}>
            {isRTL ? "استعرض دراسات المشاريع" : "Read the project case studies"}
          </a>
        </div>
      )}
      <div className="grid gap-x-10 md:grid-cols-2">
        {repositories.map(repo => (
          <Card key={repo.id}>
            <a href={repo.html_url} target="_blank" rel="noreferrer"
              aria-label={repo.name + " — " + t.viewOnGithub}
              className="group flex h-full flex-col gap-3 py-6">
              <h2 className="flex items-center justify-between gap-4 text-xl text-primary">
                <bdi className="font-mono group-hover:underline" dir="ltr">{repo.name}</bdi>
                <ExternalLink size={20} className="shrink-0 rtl:-scale-x-100" />
              </h2>
              <p dir="auto" className="text-muted-foreground">{repo.description || "—"}</p>
              <div className="mt-auto flex flex-wrap items-center gap-5 text-base">
                {repo.language && <Badge variant="tech" dir="ltr">{repo.language}</Badge>}
                <span className="inline-flex items-center gap-2"><Star size={16} aria-label={isRTL ? "النجوم" : "Stars"} />{repo.stargazers_count}</span>
                <span className="inline-flex items-center gap-2"><GitFork size={16} aria-label={isRTL ? "التفرعات" : "Forks"} />{repo.forks_count}</span>
              </div>
            </a>
          </Card>
        ))}
      </div>
    </Chapter>
  );
}

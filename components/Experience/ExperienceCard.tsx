import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ExperienceItem } from "@/data/experience";
import { Chapter } from "@/components/Shared/Chapter";
import { dict } from "@/lib/i18n";
import { getLocalizedExperience } from "@/lib/localized-content";

export default function ExperienceCard({ resumeData, english = false, preview = false }: {
  resumeData: ExperienceItem[]; english?: boolean; preview?: boolean;
}) {
  const dir = english ? "ltr" : "rtl";
  const t = dict[dir];
  const Title = preview ? "h2" : "h1";
  const Job = preview ? "h3" : "h2";
  return (
    <Chapter number={english ? "03" : "٠٣"} label={t.nav.experience}>
      <Title id="experience" className="mb-6 text-primary">{t.sections.expTitle}</Title>
      <ol>
        {resumeData.map(item => {
          const job = getLocalizedExperience(item, dir);
          return (
            <li key={job.Id} className="grid items-baseline gap-2 border-t py-6 md:grid-cols-[12rem_1fr]">
              <span className="font-mono text-base font-medium text-accent">
                <bdi dir="ltr">{job.Start} – {job.EndJob}</bdi>
              </span>
              <div>
                <Job className="text-2xl">{job.position}</Job>
                <p className="text-muted-foreground">{job.Place && job.Place + " — "}{job.Description}</p>
              </div>
            </li>
          );
        })}
      </ol>
      {preview && <Link className="ink-link" href={english ? "/en/experience" : "/experience"}>
        {english ? "View all experience" : "استعراض جميع الخبرات"}<ArrowRight size={20} className="rtl:rotate-180" />
      </Link>}
    </Chapter>
  );
}

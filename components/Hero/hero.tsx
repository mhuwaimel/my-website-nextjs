import Link from "next/link";
import Image from "next/image";
import AnimatedDownloadButton from "./AnimatedDownloadButton";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Chapter } from "@/components/Shared/Chapter";
import ProjectsGrid from "@/components/Projects/project-grid";
import ExperienceCard from "@/components/Experience/ExperienceCard";
import projects from "@/data/projects";
import resumeData from "@/data/experience";
import { dict } from "@/lib/i18n";

export default function Hero({ english }: { english: boolean }) {
  const t = dict[english ? "ltr" : "rtl"];
  const prefix = english ? "/en" : "";
  const stats = [
    ["17+", t.stats.years, "/experience"],
    [String(resumeData.length), t.stats.roles, "/experience"],
    [String(projects.length), t.stats.projects, "/projects"],
  ];
  return (
    <>
      <Chapter number={english ? "01" : "٠١"} label={t.nav.about}>
        <div className="hero-layout" id="about">
          <div>
            <h1 className="hero-name">{t.hero.name}</h1>
            <p className="mt-5 text-xl font-semibold text-accent lg:text-2xl">{t.hero.profession}</p>
            <p className="mt-4 max-w-[64ch] text-pretty">{t.hero.bio}</p>
            <p className="mt-2 text-muted-foreground">{t.role}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Button variant="ink" size="lg" asChild>
                <Link href={prefix + "/projects"}>{t.viewWork}<ArrowRight className="rtl:rotate-180" /></Link>
              </Button>
              <AnimatedDownloadButton label={t.resume} />
            </div>
          </div>
          <div className="portrait">
            <Image src="/assets/hero.jpg" alt={t.hero.portraitAlt} fill preload
              sizes="(max-width: 465px) 90vw, (max-width: 767px) 416px, (max-width: 1023px) 38vw, (max-width: 1420px) 34vw, 445px"
              className="object-cover object-top" />
          </div>
        </div>
        <div className="stats">
          {stats.map(([value, label, path]) => (
            <Link key={label} href={prefix + path}><strong dir="ltr">{value}</strong>{label}</Link>
          ))}
        </div>
      </Chapter>
      <ProjectsGrid english={english} preview />
      <ExperienceCard resumeData={resumeData.slice(0,3)} english={english} preview />
      <div className="border-t py-8 text-center">
        <Button asChild variant="ink" size="lg">
          <Link href={prefix + "/contact"}>{t.getInTouch}<ArrowRight className="rtl:rotate-180" /></Link>
        </Button>
      </div>
    </>
  );
}

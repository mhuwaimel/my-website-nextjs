import ExperienceCard from "@/components/Experience/ExperienceCard";
import { createPageMetadata } from "@/config/seo";
import resumeData from "@/data/experience";

export const metadata = createPageMetadata(
  "الخبرات المهنية",
  "المسيرة المهنية لمحمد الهويمل في تطوير البرمجيات والتعليم والإشراف التربوي.",
  "/experience",
);

export default function ExperiencePage() {
  return <ExperienceCard resumeData={resumeData} />;
}

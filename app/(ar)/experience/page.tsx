import PageSchema from "@/components/PageSchema";
import ExperienceCard from "@/components/Experience/ExperienceCard";
import { createPageMetadata } from "@/config/seo";
import resumeData from "@/data/experience";

export const metadata = createPageMetadata(
  "خبرات البرمجة والإشراف التربوي",
  "المسيرة المهنية لمحمد الهويمل في تطوير البرمجيات والتعليم والإشراف التربوي.",
  "/experience",
);

export default function ExperiencePage() {
  return (
    <>
      <PageSchema page="experience" />
      <ExperienceCard resumeData={resumeData} />
    </>
  );
}

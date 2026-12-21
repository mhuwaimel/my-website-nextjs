import PageSchema from "@/components/PageSchema";
import { englishMetadata } from "@/app/en/metadata";
import ExperienceCard from "@/components/Experience/ExperienceCard";
import resumeData from "@/data/experience";

export const metadata = englishMetadata(
  "Professional Experience",
  "My career in software development, computer science teaching and educational supervision in Saudi Arabia.",
  "/experience",
);

export default function Page() {
  return (
    <>
      <PageSchema page="experience" english />
      <ExperienceCard resumeData={resumeData} english />
    </>
  );
}

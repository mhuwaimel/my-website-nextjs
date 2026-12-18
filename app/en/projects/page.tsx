import { englishMetadata } from "@/app/en/metadata";
import PageContent from "@/components/ProjectsContent";

export const metadata = englishMetadata(
  "Software and Education Projects",
  "Explore web applications for school leadership, teacher training, automated grading and educational analytics.",
  "/projects",
);

export default function Page() {
  return <PageContent english />;
}

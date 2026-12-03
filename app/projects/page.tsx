import ProjectsGrid from "@/components/Projects/project-grid";
import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata(
  "المشاريع التقنية",
  "استعرض مشاريع محمد الهويمل في تطوير الويب والأنظمة التعليمية وتحليل البيانات.",
  "/projects",
);

export default function ProjectsPage() {
  return <ProjectsGrid />;
}

import PageContent from "@/components/ProjectsContent";
import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata(
  "مشاريع البرمجيات والأنظمة التعليمية",
  "استكشف مشاريع محمد الهويمل في تطوير الويب والأنظمة التعليمية، من إدارة التدريب وزيارات المشرفين إلى تحليل بيانات مدرستي والتصحيح الآلي.",
  "/projects",
);

export default function Page() {
  return <PageContent />;
}

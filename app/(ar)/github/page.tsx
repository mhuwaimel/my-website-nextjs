import PageSchema from "@/components/PageSchema";
import Repositories from "@/components/GitHub/Repositories";
import { createPageMetadata } from "@/config/seo";

export const revalidate = 86_400;

export const metadata = createPageMetadata(
  "مشاريع مفتوحة المصدر على GitHub",
  "مستودعات ومشاريع محمد الهويمل مفتوحة المصدر وأمثلة من أعماله البرمجية.",
  "/github",
);

export default function Page() {
  return (
    <>
      <PageSchema page="github" />
      <Repositories />
    </>
  );
}

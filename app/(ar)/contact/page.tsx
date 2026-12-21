import PageSchema from "@/components/PageSchema";
import ContactForm from "@/components/Contact/Contact-Form";
import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata(
  "التواصل والتعاون المهني",
  "تواصل مع محمد الهويمل بخصوص المشاريع التقنية والتعاون المهني.",
  "/contact",
);

export default function ContactPage() {
  return (
    <>
      <PageSchema page="contact" />
      <ContactForm />
    </>
  );
}

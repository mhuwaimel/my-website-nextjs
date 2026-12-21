import PageSchema from "@/components/PageSchema";
import { englishMetadata } from "@/app/en/metadata";
import ContactForm from "@/components/Contact/Contact-Form";

export const metadata = englishMetadata(
  "Contact",
  "Contact Mohammed AlHuwimmel about software development projects and professional collaboration.",
  "/contact",
);

export default function Page() {
  return (
    <>
      <PageSchema page="contact" english />
      <ContactForm />
    </>
  );
}

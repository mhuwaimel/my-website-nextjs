import { englishMetadata } from "@/app/en/metadata";
import PageContent from "@/app/(ar)/contact/page";

export const metadata = englishMetadata(
  "Contact",
  "Contact Mohammed AlHuwimmel about software development projects and professional collaboration.",
  "/contact",
);

export default function Page() {
  return <PageContent />;
}

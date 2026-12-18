import { englishMetadata } from "@/app/en/metadata";
import PageContent from "@/app/(ar)/experience/page";

export const metadata = englishMetadata(
  "Professional Experience",
  "My career in software development, computer science teaching and educational supervision in Saudi Arabia.",
  "/experience",
);

export default function Page() {
  return <PageContent />;
}

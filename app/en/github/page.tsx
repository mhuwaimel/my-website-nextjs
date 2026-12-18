import { englishMetadata } from "@/app/en/metadata";
import PageContent from "@/app/(ar)/github/page";

export const revalidate = 86_400;

export const metadata = englishMetadata(
  "Open Source Projects on GitHub",
  "Browse public repositories and examples of software projects by Mohammed AlHuwimmel.",
  "/github",
);

export default function Page() {
  return <PageContent />;
}

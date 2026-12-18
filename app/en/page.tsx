import { englishMetadata } from "@/app/en/metadata";
import PageContent from "@/components/HomeContent";

const title = "Mohammed AlHuwimmel | Software Developer and Educational Supervisor";
const home = englishMetadata(
  title,
  "Explore my work in web development, educational supervision, school administration and learning analytics.",
  "/",
);

export const metadata = { ...home, title: { absolute: title } };

export default function Page() {
  return <PageContent english />;
}

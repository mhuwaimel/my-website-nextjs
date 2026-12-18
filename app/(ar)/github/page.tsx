import GitHubProjectList from "@/components/GitHub/ProjectList";
import { createPageMetadata } from "@/config/seo";

export const revalidate = 86_400;

export const metadata = createPageMetadata(
  "مشاريع مفتوحة المصدر على GitHub",
  "مستودعات ومشاريع محمد الهويمل مفتوحة المصدر وأمثلة من أعماله البرمجية.",
  "/github",
);

export default async function GitHubPage() {
  let repositories = [];

  try {
    const response = await fetch(
      "https://api.github.com/users/mhuwaimel/repos?sort=updated&per_page=12",
      { next: { revalidate } },
    );

    if (response.ok) {
      repositories = await response.json();
    }
  } catch {
    // The component renders a stable fallback when GitHub is unavailable.
  }

  return <GitHubProjectList repositories={repositories} />;
}

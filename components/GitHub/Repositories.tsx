import GitHubProjectList from "@/components/GitHub/ProjectList";

export default async function Repositories() {
  let repositories = [];

  try {
    const response = await fetch(
      "https://api.github.com/users/mhuwaimel/repos?sort=updated&per_page=12",
      { next: { revalidate: 86_400 } },
    );

    if (response.ok) {
      repositories = await response.json();
    } else {
      console.warn("Repository list unavailable", response.status);
    }
  } catch {
    console.warn("Could not fetch public repositories");
  }

  return <GitHubProjectList repositories={repositories} />;
}

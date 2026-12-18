import { createPageMetadata, languageLinks } from "@/config/seo";

export function englishMetadata(title: string, description: string, path: string, image?: string) {
  const meta = createPageMetadata(title, description, path, image);
  const alternates = languageLinks(path, true);
  return {
    ...meta, alternates,
    openGraph: {
      ...meta.openGraph, url: alternates.canonical,
      locale: "en_US", siteName: "Mohammed AlHuwimmel",
    },
  };
}

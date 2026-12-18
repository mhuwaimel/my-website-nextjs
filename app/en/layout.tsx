import SiteLayout, { metadata as base } from "@/components/SiteLayout";

export { viewport } from "@/components/SiteLayout";

export const metadata = {
  ...base,
  keywords: null,
  title: { default: "Mohammed AlHuwimmel", template: "%s | Mohammed AlHuwimmel" },
};

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayout english>{children}</SiteLayout>;
}

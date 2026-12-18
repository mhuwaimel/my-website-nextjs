import SiteLayout from "@/components/SiteLayout";

export { metadata, viewport } from "@/components/SiteLayout";

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayout>{children}</SiteLayout>;
}

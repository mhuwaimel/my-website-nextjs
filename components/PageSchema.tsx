import { siteConfig } from "@/config/seo";
import { dict } from "@/lib/i18n";

export default function PageSchema({ page, english = false }: {
  page: "contact" | "experience" | "github"; english?: boolean;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": page === "contact" ? "ContactPage" : "WebPage",
    name: dict[english ? "ltr" : "rtl"].pageTitles[page],
    url: siteConfig.url + (english ? "/en/" : "/") + page,
    inLanguage: english ? "en" : "ar-SA",
    isPartOf: { "@id": siteConfig.url + "/#website" },
    about: { "@id": siteConfig.url + "/#person" },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  }} />;
}

import Hero from "@/components/Hero/hero";
import { siteConfig } from "@/config/seo";

export default function Home({ english = false }: { english?: boolean }) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteConfig.url}/#person`,
    name: english ? "Mohammed AlHuwimmel" : siteConfig.name,
    alternateName: "Mohammed AlHuwimmel",
    url: siteConfig.url,
    image: `${siteConfig.url}/assets/hero.jpg`,
    description: english ? "Software developer and educational supervisor in Saudi Arabia." : siteConfig.description,
    jobTitle: english ? "Software developer and educational supervisor" : "مبرمج ومشرف تربوي",
    sameAs: [
      "https://github.com/mhuwaimel",
      "https://www.linkedin.com/in/mhuwimmel/",
    ],
    knowsAbout: [
      "البرمجة",
      "تطوير الويب",
      "الأنظمة التعليمية",
      "الإشراف التربوي",
    ],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: english ? "Mohammed AlHuwimmel" : siteConfig.name,
    url: siteConfig.url + (english ? "/en" : "/"),
    inLanguage: english ? "en" : "ar-SA",
    publisher: { "@id": `${siteConfig.url}/#person` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([personJsonLd, websiteJsonLd]).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
    </>
  );
}

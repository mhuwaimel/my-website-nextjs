import type { Metadata } from "next";

export const siteConfig = {
  title: "محمد الهويمل",
  name: "محمد عبدالعزيز الهويمل",
  longTitle: "محمد عبدالعزيز الهويمل | مطور برمجيات ومشرف تربوي",
  description:
    "الموقع الشخصي لمحمد عبدالعزيز الهويمل، مطور برمجيات ومشرف تربوي، ويعرض خبراته ومشاريعه في تطوير الويب والأنظمة التعليمية.",
  ogDescription:
    "تعرّف على خبرات ومشاريع محمد عبدالعزيز الهويمل في تطوير البرمجيات والأنظمة التعليمية.",
  ogImageUrl: "/assets/hero.jpg",
  verification: "JLL_fSfCP4IAkq_2ROym3apcpBHo27JnXR0NdDWtedk",
  bingVerification: "9C0D081B10D033EC5667B464D310B54F",
  url: "https://mohamed.sa",
  keywords: [
    "محمد عبدالعزيز الهويمل",
    "محمد الهويمل",
    "مطور برمجيات",
    "أنظمة تعليمية",
    "تطوير الويب",
    "الإشراف التربوي",
    "معرض أعمال محمد الهويمل",
    "موقع شخصي",
    "ال هويمل",
    "تعليم الرين",
    "الهويمل",
    "تعليم القويعية",
  ],
  links: {
    github: "https://github.com/mhuwaimel",
    site: "https://mohamed.sa",
  },
} as const;

export function languageLinks(path: string, english = false) {
  const ar = new URL(path, siteConfig.url).href;
  const en = siteConfig.url + "/en" + (path === "/" ? "" : path);
  return { canonical: english ? en : ar, languages: { ar, en, "x-default": ar } };
}

export function createPageMetadata(
  title: string,
  description: string,
  path: string,
  image = "/api/og",
): Metadata {
  const url = new URL(path, siteConfig.url).toString();

  return {
    title,
    description,
    alternates: languageLinks(path),
    openGraph: {
      type: "website",
      locale: "ar_SA",
      url,
      title,
      description,
      siteName: siteConfig.name,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@mohdaziz_9",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
  };
}

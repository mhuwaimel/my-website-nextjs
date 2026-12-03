import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "محمد عبدالعزيز الهويمل",
    short_name: "محمد الهويمل",
    description: "الموقع الشخصي ومعرض أعمال محمد عبدالعزيز الهويمل.",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f4fb",
    theme_color: "#6936f5",
    lang: "ar",
    dir: "rtl",
    icons: [
      { src: "/assets/web-app-manifest-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/assets/web-app-manifest-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}

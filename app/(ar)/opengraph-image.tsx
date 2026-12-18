import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { siteConfig } from "@/config/seo";

export const runtime = "nodejs";
export const alt = "محمد عبدالعزيز الهويمل — مطور برمجيات ومشرف تربوي";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [font, portrait] = await Promise.all([
    readFile(join(process.cwd(), "public/fonts/Tajawal-Regular.ttf")),
    readFile(join(process.cwd(), "public/assets/hero.jpg"), "base64"),
  ]);

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        position: "relative",
        overflow: "hidden",
        background: "#19112f",
        color: "white",
        fontFamily: "Tajawal",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders PNG */}
      <img alt=""
        src={`data:image/jpeg;base64,${portrait}`}
        width="1200"
        height="630"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 35%" }}
      />
      <div
        style={{
          display: "flex",
          position: "absolute",
          inset: 0,
          background: "linear-gradient(90deg, rgba(25,17,47,0.2) 0%, rgba(25,17,47,0.94) 52%, #19112f 100%)",
        }}
      />
      <div
        dir="rtl"
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          position: "absolute",
          insetInlineEnd: 76,
          top: 0,
          bottom: 0,
          width: 650,
          textAlign: "right",
        }}
      >
        <div style={{ color: "#c4b5fd", fontSize: 28, marginBottom: 22 }}>
          الملف المهني ومعرض الأعمال
        </div>
        <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.25 }}>
          {siteConfig.name}
        </div>
        <div style={{ color: "#e9e4f7", fontSize: 34, marginTop: 18 }}>
          مطور برمجيات ومشرف تربوي
        </div>
        <div style={{ color: "#c4b5fd", fontSize: 26, marginTop: 34 }} dir="ltr">
          mohamed.sa
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [{ name: "Tajawal", data: font, weight: 400, style: "normal" }],
    },
  );
}

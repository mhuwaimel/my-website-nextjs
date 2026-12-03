import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import projectsData from "@/data/projects";
import { siteConfig } from "@/config/seo";

export const runtime = "nodejs";
export const alt = "معاينة مشروع تقني من أعمال محمد عبدالعزيز الهويمل";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projectsData.find((item) => item.id === id);
  if (!project) notFound();

  const imagePath = project.imgs[0]?.img ?? "/assets/hero.jpg";
  const extension = imagePath.toLowerCase().endsWith(".png") ? "png" : "jpeg";
  const [font, image] = await Promise.all([
    readFile(join(process.cwd(), "public/fonts/Tajawal-Regular.ttf")),
    readFile(join(process.cwd(), "public", imagePath.replace(/^\//, "")), "base64"),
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
      <img
        src={`data:image/${extension};base64,${image}`}
        width="1200"
        height="630"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
      />
      <div
        style={{
          display: "flex",
          position: "absolute",
          inset: 0,
          background: "linear-gradient(90deg, rgba(25,17,47,0.2) 0%, rgba(25,17,47,0.95) 52%, #19112f 100%)",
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
        <div style={{ color: "#c4b5fd", fontSize: 25, marginBottom: 22 }}>
          مشاريع {siteConfig.name}
        </div>
        <div style={{ fontSize: 52, fontWeight: 700, lineHeight: 1.3 }}>
          {project.Title.trim()}
        </div>
        <div style={{ color: "#e9e4f7", fontSize: 27, marginTop: 22, lineHeight: 1.5 }}>
          {project.metaDescription?.trim() ?? project.Description.trim()}
        </div>
        <div style={{ color: "#c4b5fd", fontSize: 24, marginTop: 30 }} dir="ltr">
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

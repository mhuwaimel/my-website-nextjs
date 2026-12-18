/* eslint-disable @next/next/no-img-element */
import { ImageResponse } from "@vercel/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

import projectsData from "@/data/projects";

export const GET = async (req: Request) => {
  const { searchParams } = new URL(req.url);
  const projectId = searchParams.get("projectId");

  try {
    const project = projectsData.find((project) => project.id === projectId);

    if (projectId && !project) {
      return new Response("Project not found", { status: 404 });
    }

    const imagePath = project?.imgs[0].img ?? "/assets/hero.jpg";
    const mimeType = imagePath.endsWith(".png") ? "image/png" : "image/jpeg";
    const image = await readFile(join(process.cwd(), "public", imagePath), "base64");

    return new ImageResponse(
      <img
        src={`data:${mimeType};base64,${image}`}
        alt={project?.Title ?? "محمد عبدالعزيز الهويمل"}
        style={{
          height: "100%",
          objectFit: "cover",
          width: "100%",
        }}
      />,
      {
        width: 1200,
        height: 630,
      }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);

    return new Response(`Failed to generate the OG image. Error ${message}`, {
      status: 500,
    });
  }
};

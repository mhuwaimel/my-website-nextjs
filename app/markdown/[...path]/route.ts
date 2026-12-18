import { NextRequest } from "next/server";
import { renderPageMarkdown } from "@/lib/markdown";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const pathname = request.nextUrl.pathname.replace(/^\/markdown/, "") || "/";
  const markdown = await renderPageMarkdown(pathname);

  if (markdown === null) {
    return new Response("Not Found", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8", Vary: "Accept" },
    });
  }

  const headers = new Headers({
    "Content-Type": "text/markdown; charset=utf-8",
    Vary: "Accept",
  });
  headers.set("x-markdown-tokens", String(Math.ceil(new TextEncoder().encode(markdown).length / 4)));

  return new Response(markdown, { headers });
}

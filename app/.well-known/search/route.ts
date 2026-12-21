import { searchSite } from "@/lib/agent-search";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const query = url.searchParams.get("q")?.trim();

  if (!query) {
    return new Response('Missing required query parameter "q".', {
      status: 400,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  if (query.length > 200) {
    return new Response('Query parameter "q" must be 200 characters or fewer.', {
      status: 400,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const dir = /[\u0600-\u06ff]/.test(query) ? "rtl" : "ltr";
  const results = searchSite(query, dir);
  const body = [
    `# Search results for: ${JSON.stringify(query)}`,
    "",
    results.length
      ? results.map((result) => [
          `## [${result.title}](${result.url})`,
          "",
          result.content,
          "",
          `Relevance score: ${result.score}`,
        ].join("\n")).join("\n\n")
      : "No matching pages found.",
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Accept-Query": "q",
      "X-Robots-Tag": "noindex",
      "Cache-Control": "public, max-age=60, s-maxage=300",
    },
  });
}

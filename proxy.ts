import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const legacyProjectSlugs: Record<string, string> = {
  "17b4bb3c-faff-4387-bf32-b1fa0a410527": "e-training-management-system",
  "ff88e45e-0b4b-48e5-a2b0-21c0a7c81f9c": "school-leadership-system",
  "89afb0cd-ee33-46dd-83ce-642ff933590c": "educational-supervisor-visits",
  "58c27c03-ef89-4779-8781-01c5a574f112": "madrasati-analytics",
  "db287f56-a7a2-4b40-ad16-3afea7559793": "supervisory-notes-achievement",
  "c075c1a4-722e-4efb-aab9-fbf2ee715a2e": "django-nextjs-portfolio",
  "b8927016-8f85-480f-a487-1fe185651960": "kashif-omr",
  "16d754d2-62b6-43b0-bc0a-bbe931250e85": "nextjs-portfolio",
  "abf488ec-26b6-4f19-84dd-f3466d4566f2": "sanad-education-platform",
};

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  let shouldRedirect = false;
  const requestHost = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? url.hostname)
    .split(":")[0]
    .toLowerCase();

  const protocol = request.headers.get("x-forwarded-proto") ?? url.protocol.slice(0, -1);
  if (requestHost === "www.mohamed.sa" || (requestHost === "mohamed.sa" && protocol === "http")) {
    url.protocol = "https:";
    url.hostname = "mohamed.sa";
    url.port = "";
    shouldRedirect = true;
  }

  const segments = url.pathname.split("/").filter(Boolean);
  const projectIndex = segments[0] === "en" ? 1 : 0;
  if (segments[projectIndex] === "projects" && segments.length === projectIndex + 2) {
    const legacyId = segments[projectIndex + 1];
    const slug = legacyProjectSlugs[legacyId];
    if (typeof slug === "string") {
      segments[projectIndex + 1] = slug;
      url.pathname = `/${segments.join("/")}`;
      shouldRedirect = true;
    }
  }

  if (shouldRedirect) return NextResponse.redirect(url, 308);

  const page = /^\/(?:en(?:\/|$))?(?:projects(?:\/[a-z0-9-]+)?|experience|contact|github)?$/.test(url.pathname);
  if (!page || !["GET", "HEAD"].includes(request.method)) return NextResponse.next();

  const ranges = (request.headers.get("accept") ?? "").toLowerCase().split(",");
  function quality(type: string) {
    return Math.max(0, ...ranges.map(range => {
      const [mime, ...params] = range.split(";").map(value => value.trim());
      if (mime !== type) return 0;
      const q = params.find(param => param.startsWith("q="));
      const weight = q ? Number(q.slice(2)) : 1;
      return weight >= 0 && weight <= 1 ? weight : 0;
    }));
  }
  const markdown = quality("text/markdown") > quality("text/html");
  if (markdown) url.pathname = "/markdown" + (url.pathname === "/" ? "" : url.pathname);
  const response = markdown ? NextResponse.rewrite(url) : NextResponse.next();
  // App Router can replace Vary on HTML. Require revalidation even in that case.
  response.headers.append("Vary", "Accept");
  if (!markdown) {
    response.headers.set("Cache-Control", "public, max-age=0, must-revalidate");
    response.headers.set("Link", "</markdown" + (url.pathname === "/" ? "" : url.pathname)
      + '>; rel="alternate"; type="text/markdown"'
      + (url.pathname === "/" || url.pathname === "/en" ? ', </llms.txt>; rel="describedby"' : ""));
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};

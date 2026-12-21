// Run with npm run start in a separate terminal after the production build.
import assert from "node:assert/strict";

const origin = process.env.SEO_TEST_ORIGIN || "http://127.0.0.1:3000";
const site = "https://mohamed.sa";
const images = new Set();
const titles = new Set();
const descriptions = new Set();
const errors = [];

async function request(path, status = 200, headers) {
  const response = await fetch(origin + path, { redirect: "manual", headers });
  assert.equal(response.status, status, path + " returned " + response.status);
  return response;
}

const legacyProjects = {
  "17b4bb3c-faff-4387-bf32-b1fa0a410527": "e-training-management-system",
  "58c27c03-ef89-4779-8781-01c5a574f112": "madrasati-analytics",
  "db287f56-a7a2-4b40-ad16-3afea7559793": "supervisory-notes-achievement",
  "c075c1a4-722e-4efb-aab9-fbf2ee715a2e": "django-nextjs-portfolio",
  "abf488ec-26b6-4f19-84dd-f3466d4566f2": "sanad-education-platform",
  "b8927016-8f85-480f-a487-1fe185651960": "kashif-omr",
  "16d754d2-62b6-43b0-bc0a-bbe931250e85": "nextjs-portfolio",
  "ff88e45e-0b4b-48e5-a2b0-21c0a7c81f9c": "school-leadership-system",
  "89afb0cd-ee33-46dd-83ce-642ff933590c": "educational-supervisor-visits",
};
for (const prefix of ["", "/en"]) {
  for (const [id, slug] of Object.entries(legacyProjects)) {
    const path = prefix + "/projects/" + id + "?ref=test";
    for (const accept of ["text/html", "text/markdown"]) {
      const res = await request(path, 308, { accept });
      const target = new URL(res.headers.get("location"), origin);
      assert.equal(target.pathname + target.search, prefix + "/projects/" + slug + "?ref=test");
    }
  }
}

const xml = await (await request("/sitemap.xml")).text();
const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => {
  assert.equal(new URL(url).origin, site);
  return new URL(url).pathname;
});
assert.equal(paths.length, new Set(paths).size);
assert.ok(paths.includes("/") && paths.includes("/en"));
assert.ok((await (await request("/robots.txt")).text()).includes(site + "/sitemap.xml"));

for (const path of paths) {
  try {
    const page = await request(path);
    assert.doesNotMatch(page.headers.get("x-robots-tag") || "", /noindex/i);
    const html = await page.text();
    if (path === "/" || path === "/en") {
      const fonts = (html.match(/<link\b[^>]*>/gi) ?? []).filter(tag => /\bas="font"/i.test(tag));
      if (!fonts.length && !page.headers.get("link")?.includes("as=font")) console.warn("Check font preload", path);
      for (const tag of fonts) {
        const asset = new URL(tag.match(/href="([^"]+)"/)?.[1] ?? "", origin);
        if (asset.origin === new URL(origin).origin) {
          assert.match((await request(asset.pathname)).headers.get("x-robots-tag") ?? "", /noindex/i);
        }
      }
    }
    const en = path === "/en" || path.startsWith("/en/");
    const arPath = en ? path.slice(3) || "/" : path;
    const enPath = "/en" + (arPath === "/" ? "" : arPath);
    assert.ok(paths.includes(arPath) && paths.includes(enPath));
    assert.ok(html.includes('lang="' + (en ? "en" : "ar") + '"'));
    assert.equal((html.match(/<h1\b/g) || []).length, 1);
    assert.doesNotMatch(html, /name="robots" content="[^"]*noindex/);
    const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
    assert.equal(new URL(canonical).href, site + path);
    assert.equal(html.match(/property="og:url" content="([^"]+)"/)?.[1], canonical);
    if (path === "/projects" || path === "/en/projects") {
      for (const project of paths.filter(p => p.startsWith(path + "/"))) {
        assert.ok(html.includes('href="' + project + '"'), "Missing link to " + project);
      }
    }
    for (const [lang, route] of [["ar", arPath], ["en", enPath], ["x-default", arPath]]) {
      const url = html.match(new RegExp('hreflang="' + lang + '" href="([^"]+)"', "i"))?.[1];
      assert.equal(new URL(url).href, site + route);
    }
    for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(json);
    for (const tag of html.match(/<img [^>]+>/g) || []) assert.match(tag, / alt="/);
    for (const [, url] of html.matchAll(/(?:property="og:image"|name="twitter:image") content="([^"]+)"/g)) {
      assert.equal(new URL(url).origin, site);
      images.add(url.slice(site.length));
    }
    assert.match(html, /property="og:image" content="https:/);
    assert.match(html, /name="twitter:image" content="https:/);
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    const description = html.match(/name="description" content="([^"]+)"/)?.[1];
    assert.ok(title && !titles.has(title), "Duplicate or missing title " + title);
    assert.ok(description && !descriptions.has(description), "Duplicate or missing description " + description);
    titles.add(title);
    descriptions.add(description);
  } catch (error) { errors.push([path, error.message]); }
}
for (const path of images) {
  try {
    const image = await request(path);
    assert.equal(image.headers.get("x-robots-tag"), "noindex");
    const bytes = Buffer.from(await image.arrayBuffer());
    assert.equal(bytes.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
    assert.equal(bytes.readUInt32BE(16), 1200);
    assert.equal(bytes.readUInt32BE(20), 630);
  } catch (error) { errors.push([path, error.message]); }
}
for (const path of ["/projects/missing-test", "/en/projects/missing-test", "/missing-test"]) {
  try { await request(path, 404); } catch (error) { errors.push([path, error.message]); }
}
const pages = new Map();
const clean = html => html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "")
  .replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
for (const path of paths) {
  try {
    const htmlResponse = await request(path, 200, { accept: "text/html" });
    // Next may overwrite Vary with RSC fields. In that case require a stale
    // response on every use, plus a separately addressable Markdown resource.
    if (!htmlResponse.headers.get("vary")?.split(",").some(v => v.trim().toLowerCase() === "accept")) {
      const controls = (htmlResponse.headers.get("cache-control") ?? "").split(",").map(value => value.trim());
      assert.ok(controls.includes("no-store") ||
        (controls.includes("max-age=0") && controls.includes("must-revalidate")), "Cache revalidation");
    }
    assert.ok(htmlResponse.headers.get("link")?.includes("</markdown" + (path === "/" ? "" : path) + ">"));
    const html = await htmlResponse.text();
    const md = await request(path, 200, { accept: "text/markdown" });
    assert.match(md.headers.get("content-type"), /^text\/markdown/);
    assert.match(md.headers.get("vary"), /\bAccept\b(?!-)/i);
    assert.ok(md.headers.get("link")?.includes("<" + site + path + '>; rel="canonical"'));
    assert.match(md.headers.get("cache-control"), /no-store/);
    const body = await md.text();
    assert.match(body, /^---\n[\s\S]*# /);
    const direct = await request("/markdown" + (path === "/" ? "" : path));
    assert.equal(await direct.text(), body, "Direct and negotiated Markdown must agree");
    const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .flatMap(match => JSON.parse(match[1]));
    const english = /^\/en(\/|$)/.test(path);
    const local = path.replace(/^\/en(?=\/|$)/, "") || "/";
    const detail = local.startsWith("/projects/");
    const type = detail ? "CreativeWork" : local === "/" ? "ProfilePage" :
      local === "/projects" ? "CollectionPage" : local === "/contact" ? "ContactPage" : "WebPage";
    assert.ok(ld.some(item => item["@type"] === type && new URL(item.url).href === site + path), type);
    const alternate = english ? local : "/en" + (path === "/" ? "" : path);
    assert.ok((html.match(/<a\b[^>]*>/gi) ?? []).some(tag =>
      /hreflang=/i.test(tag) && tag.includes('href="' + alternate + '"')), "language link");
    if (!detail) continue;
    assert.match(local, /^\/projects\/[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(ld.some(item => item["@type"] === "BreadcrumbList" && item.itemListElement.length === 3));
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
    const alts = [...main.matchAll(/<img\b[^>]*\balt="([^"]*)"/g)].map(m => m[1]);
    assert.ok(alts.length && alts.every(alt => alt.length > 10 && !/gallery image|صورة من المشروع/i.test(alt)));
    assert.equal(alts.length, new Set(alts).size);
    const links = [...main.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(m => m[1]);
    assert.ok(links.some(href => href.startsWith((english ? "/en" : "") + "/projects/") &&
      href !== path && paths.includes(href)), "related project");
    const words = clean(main).toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
    assert.ok(words.length && body.includes(ld.find(item => item["@type"] === type).name));
    pages.set(path, { english, words });
  } catch (error) { errors.push([path, error.message]); }
}
for (const [path, {english, words}] of pages) {
  const pool = new Set([...pages].flatMap(([other, row]) =>
    other !== path && english === row.english ? row.words : []));
  const unique = Math.round(100 * words.filter(word => !pool.has(word)).length / words.length);
  console.log(path, words.length, "tokens,", unique + "% exclusive", unique < 40 ? "(review)" : "");
}
for (const accept of ["text/markdown;q=0", "text/html, text/markdown;q=0.3"]) {
  assert.match((await request("/", 200, { accept })).headers.get("content-type"), /^text\/html/);
}
for (const path of ["/robots.txt", "/sitemap.xml", "/manifest.webmanifest"]) {
  assert.doesNotMatch((await request(path, 200, { accept: "text/markdown" })).headers.get("content-type"), /markdown/);
}
for (const [q, expected] of [["STEP", "Sanad"], ["computer%20vision", "Kashif"]]) {
  const response = await request("/.well-known/search?q=" + q);
  assert.match(response.headers.get("x-robots-tag"), /noindex/);
  assert.ok((await response.text()).includes(expected));
}
await request("/.well-known/search", 400);
await request("/projects/missing-test", 404, { accept: "text/markdown" });
const invalid = await fetch(origin + "/api/email", {
  method: "POST", headers: { "content-type": "application/json" }, body: "{}",
});
assert.equal(invalid.status, 400);
assert.equal((await invalid.json()).ok, false);
console.log({ pages: paths.length, images: images.size, errors });
if (errors.length) process.exitCode = 1;

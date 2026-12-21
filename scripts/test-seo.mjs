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
    if (path === "/") {
      const font = html.match(/href="([^"]+\.ttf)" as="font"/)?.[1];
      assert.ok(font);
      assert.equal((await request(font)).headers.get("x-robots-tag"), "noindex");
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
console.log({ pages: paths.length, images: images.size, errors });
if (errors.length) process.exitCode = 1;

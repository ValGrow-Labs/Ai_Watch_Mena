import test from "node:test";
import assert from "node:assert/strict";
import {
  CMS_SITE,
  DEFAULT_CATEGORY,
  createAiWatchCms,
  getCmsArticles,
  getCmsArticle,
  toNewsArticle,
  mapCategory,
  inferCountry,
  formatPublishDate,
  mergeArticles,
  isCmsArticle,
  toJsonLd,
} from "../src/lib/cms.ts";

const BASE = "https://cms.test";
const quiet = () => {};

/** One article as the CMS public API returns it (fields the client ignores are left out). */
function apiArticle(over = {}) {
  return {
    id: "0b45e252-70ac-4569-ac64-39f4fba13cbb",
    title: "Cooler Master and Aleria partner on liquid cooling for AI factories in the UAE",
    slug: "cooler-master-and-aleria-partner-on-liquid-cooling",
    excerpt: "Cooler Master and Aleria signed a partnership at GITEX GLOBAL 2026 in Dubai.",
    content:
      '<p>Cooler Master and Aleria have agreed a <strong>strategic partnership</strong>.</p><h2>What it covers</h2><ul><li>cooling</li><li>racks</li></ul><p>Source: <a href="https://www.tahawultech.com/x">TahawulTech</a></p>',
    featured_image: null,
    image_alt: null,
    author: "AI Watch MENA Staff",
    seo_title: "Cooler Master and Aleria Partner on AI Data Centre Cooling",
    meta_description: "Cooler Master and Aleria signed a deal at GITEX GLOBAL 2026.",
    published_at: "2026-12-11T13:48:18.291151+00:00",
    updated_at: "2026-12-11T12:20:29.965574+00:00",
    category: { id: "c1", name: "AI in Business", slug: "ai-in-business" },
    tags: [],
    ...over,
  };
}

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

/** A fake fetch that answers from a list of API articles and records every call. */
function fakeCms(articles) {
  const calls = [];
  const fetchImpl = async (url, init) => {
    calls.push({ url, init });
    const u = new URL(url);
    if (u.pathname === "/api/public/articles") return json({ articles });
    const slug = u.pathname.replace("/api/public/articles/", "");
    const found = articles.find((a) => a.slug === slug);
    return found ? json({ article: found }) : json({ error: "not found" }, 404);
  };
  return { calls, fetchImpl };
}

/** A minimal site article (the fields merge and cards use). */
function siteArticle(slug, publishDate, over = {}) {
  return {
    id: slug,
    slug,
    title: slug,
    subtitle: "",
    excerpt: "",
    content: [],
    keyTakeaways: [],
    category: "Investment",
    country: "Saudi Arabia",
    author: { name: "Desk", role: "Writer" },
    publishDate,
    readTime: "5 min read",
    imageUrl: "https://images.unsplash.com/x",
    tags: [],
    ...over,
  };
}

test("the site's CMS slug is ai-watch-mena and Next.js fetches revalidate every 60 s", async () => {
  assert.equal(CMS_SITE, "ai-watch-mena");
  const { calls, fetchImpl } = fakeCms([apiArticle()]);
  const cms = createAiWatchCms({ baseUrl: BASE, fetchImpl, log: quiet });
  await cms.getCmsArticles();
  assert.equal(calls.length, 1);
  const url = new URL(calls[0].url);
  assert.equal(url.origin, BASE);
  assert.equal(url.pathname, "/api/public/articles");
  assert.equal(url.searchParams.get("website"), "ai-watch-mena");
  assert.deepEqual(calls[0].init.next, { revalidate: 60 });
});

test("a CMS article maps to the site's NewsArticle with sensible defaults", async () => {
  const { fetchImpl } = fakeCms([apiArticle()]);
  const cms = createAiWatchCms({ baseUrl: BASE, fetchImpl, log: quiet });
  const [a] = await cms.getCmsArticles();
  assert.equal(a.id, "cms-0b45e252-70ac-4569-ac64-39f4fba13cbb");
  assert.equal(a.slug, "cooler-master-and-aleria-partner-on-liquid-cooling");
  assert.equal(a.title, "Cooler Master and Aleria partner on liquid cooling for AI factories in the UAE");
  assert.equal(a.excerpt, "Cooler Master and Aleria signed a partnership at GITEX GLOBAL 2026 in Dubai.");
  assert.equal(a.subtitle, a.excerpt);
  assert.deepEqual(a.content, [
    "Cooler Master and Aleria have agreed a strategic partnership.",
    "What it covers",
    "• cooling\n• racks",
    "Source: TahawulTech",
  ]);
  assert.deepEqual(a.keyTakeaways, []);
  assert.equal(a.category, "Technology");
  assert.equal(a.country, "United Arab Emirates");
  assert.deepEqual(a.author, { name: "AI Watch MENA Staff", role: "News Desk", location: "MENA" });
  assert.equal(a.publishDate, "December 11, 2026");
  assert.equal(a.readTime, "1 min read");
  assert.equal(a.imageUrl, "");
  assert.deepEqual(a.tags, []);
  assert.equal(a.industry, undefined);
  assert.equal(a.isHeroFeatured, undefined);
  assert.equal(a.isTopStory, undefined);
  assert.equal(isCmsArticle(a), true);
});

test("a CMS image and tags are kept", () => {
  const raw = apiArticle({
    featured_image: "https://media.cms.test/cooling.jpg",
    image_alt: "Racks",
    tags: [{ id: "t1", name: "Data Centres", slug: "data-centres" }],
  });
  const { fetchImpl } = fakeCms([raw]);
  return createAiWatchCms({ baseUrl: BASE, fetchImpl, log: quiet })
    .getCmsArticles()
    .then(([a]) => {
      assert.equal(a.imageUrl, "https://media.cms.test/cooling.jpg");
      assert.deepEqual(a.tags, ["Data Centres"]);
    });
});

test("toNewsArticle works on a client CmsArticle directly", () => {
  const a = toNewsArticle({
    id: "u1",
    slug: "s",
    title: "Qatar sets AI rules",
    excerpt: "e",
    blocks: [{ type: "p", inlines: [{ text: "Body." }] }],
    author: "Staff",
    publishedAt: "2026-12-01T23:30:00.000Z",
    updatedAt: null,
    category: { slug: "policy-regulation", name: "Policy & Regulation" },
    tags: [],
    imageUrl: null,
    imageAlt: null,
    seoTitle: "Qatar sets AI rules",
    metaDescription: "e",
    readMinutes: 3,
    source: null,
  });
  assert.equal(a.id, "cms-u1");
  assert.equal(a.category, "Government & Policy");
  assert.equal(a.country, "Qatar");
  assert.equal(a.publishDate, "December 1, 2026");
  assert.equal(a.readTime, "3 min read");
  assert.deepEqual(a.content, ["Body."]);
});

test("CMS categories map to the nearest NewsCategory, anything else to the default", () => {
  assert.equal(mapCategory("ai-in-business"), "Technology");
  assert.equal(mapCategory("generative-ai"), "AI Innovation");
  assert.equal(mapCategory("policy-regulation"), "Government & Policy");
  assert.equal(DEFAULT_CATEGORY, "Technology");
  assert.equal(mapCategory("something-new"), DEFAULT_CATEGORY);
  assert.equal(mapCategory(undefined), DEFAULT_CATEGORY);
  assert.equal(mapCategory(null), DEFAULT_CATEGORY);
});

test("the country comes from the title or tags when exactly one is named, otherwise Regional", () => {
  assert.equal(inferCountry("Cooler Master and Aleria partner on AI factories in the UAE", []), "United Arab Emirates");
  assert.equal(inferCountry("Dubai Business Women Council and Oracle announce sAIdaty", []), "United Arab Emirates");
  assert.equal(inferCountry("Riyadh hosts AI week", []), "Saudi Arabia");
  assert.equal(inferCountry("ServiceNow and KPMG discuss AI partnership in the Middle East", []), "Regional");
  assert.equal(inferCountry("Saudi Arabia and Qatar sign AI pact", []), "Regional");
  assert.equal(inferCountry("A new model for every woman", []), "Regional");
  assert.equal(inferCountry("New AI model released", ["Egypt"]), "Egypt");
  assert.equal(inferCountry("Saudi fund backs UAE start-up", []), "Regional");
});

test("publish dates are shown like the site's own, in UTC", () => {
  assert.equal(formatPublishDate("2026-12-11T13:48:18.291Z"), "December 11, 2026");
  assert.equal(formatPublishDate("2026-11-30T23:59:59.000Z"), "November 30, 2026");
});

test("merge: newest first, and the site's own article wins a slug clash", () => {
  const site = [
    siteArticle("site-new", "November 26, 2026"),
    siteArticle("shared-slug", "November 20, 2026"),
    siteArticle("site-old", "November 14, 2026"),
  ];
  const cms = [
    siteArticle("cms-latest", "December 11, 2026", { id: "cms-1" }),
    siteArticle("cms-same-day", "December 11, 2026", { id: "cms-2" }),
    siteArticle("shared-slug", "December 10, 2026", { id: "cms-3" }),
    siteArticle("cms-mid", "November 22, 2026", { id: "cms-4" }),
  ];
  const merged = mergeArticles(site, cms);
  assert.deepEqual(
    merged.map((a) => a.id),
    ["cms-1", "cms-2", "site-new", "cms-4", "shared-slug", "site-old"]
  );
  assert.equal(merged.find((a) => a.slug === "shared-slug").id, "shared-slug");
});

test("merge: on the same day the site's article stays ahead of a CMS one", () => {
  const site = [siteArticle("site", "December 11, 2026")];
  const cms = [siteArticle("cms", "December 11, 2026", { id: "cms-x" })];
  assert.deepEqual(mergeArticles(site, cms).map((a) => a.slug), ["site", "cms"]);
});

test("merge: with no CMS articles the site's list is returned as it was", () => {
  const site = [siteArticle("b", "November 1, 2026"), siteArticle("a", "November 26, 2026")];
  assert.equal(mergeArticles(site, []), site);
});

test("off when CENTRAL_CMS_URL is unset: no requests, empty list, no article", async () => {
  let called = 0;
  const fetchImpl = async () => {
    called++;
    throw new Error("must not be called");
  };
  const cms = createAiWatchCms({ baseUrl: undefined, fetchImpl, log: quiet });
  assert.equal(cms.enabled, false);
  assert.deepEqual(await cms.getCmsArticles(), []);
  assert.equal(await cms.getCmsArticle("anything"), null);
  assert.equal(called, 0);

  const saved = process.env.CENTRAL_CMS_URL;
  delete process.env.CENTRAL_CMS_URL;
  try {
    assert.deepEqual(await getCmsArticles(), []);
    assert.equal(await getCmsArticle("anything"), null);
  } finally {
    if (saved !== undefined) process.env.CENTRAL_CMS_URL = saved;
  }
});

test("an unreachable CMS gives an empty list and no article, without throwing", async () => {
  const fetchImpl = async () => {
    throw new TypeError("fetch failed");
  };
  const cms = createAiWatchCms({ baseUrl: "http://127.0.0.1:9", fetchImpl, log: quiet });
  assert.deepEqual(await cms.getCmsArticles(), []);
  assert.equal(await cms.getCmsArticle("cooler-master-and-aleria-partner-on-liquid-cooling"), null);
});

test("one article: the mapped article plus the blocks, source and SEO fields for its page", async () => {
  const { calls, fetchImpl } = fakeCms([apiArticle()]);
  const cms = createAiWatchCms({ baseUrl: BASE, fetchImpl, log: quiet });
  const a = await cms.getCmsArticle("cooler-master-and-aleria-partner-on-liquid-cooling");
  assert.ok(a);
  assert.equal(new URL(calls[0].url).searchParams.get("website"), "ai-watch-mena");
  assert.equal(a.id, "cms-0b45e252-70ac-4569-ac64-39f4fba13cbb");
  assert.equal(a.category, "Technology");
  assert.deepEqual(a.cms.blocks[0], {
    type: "p",
    inlines: [{ text: "Cooler Master and Aleria have agreed a " }, { text: "strategic partnership", bold: true }, { text: "." }],
  });
  assert.deepEqual(a.cms.blocks[2], { type: "ul", items: [[{ text: "cooling" }], [{ text: "racks" }]] });
  assert.deepEqual(a.cms.source, { name: "TahawulTech", url: "https://www.tahawultech.com/x" });
  assert.equal(a.cms.seoTitle, "Cooler Master and Aleria Partner on AI Data Centre Cooling");
  assert.equal(a.cms.metaDescription, "Cooler Master and Aleria signed a deal at GITEX GLOBAL 2026.");
  assert.equal(a.cms.publishedAt, "2026-12-11T13:48:18.291Z");
  assert.equal(a.cms.updatedAt, "2026-12-11T12:20:29.965Z");
  assert.equal(a.cms.imageAlt, null);
  assert.equal(await cms.getCmsArticle("no-such-article"), null);
});

test("JSON-LD text cannot close its script tag", () => {
  const out = toJsonLd({ headline: "</script><script>alert(1)</script>", n: 1 });
  assert.ok(!out.includes("<"));
  assert.deepEqual(JSON.parse(out), { headline: "</script><script>alert(1)</script>", n: 1 });
  assert.equal(toJsonLd({ a: "Saudi & UAE" }), JSON.stringify({ a: "Saudi & UAE" }));
});

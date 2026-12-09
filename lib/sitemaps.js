import fs from "node:fs";
import path from "node:path";
import { getAllPosts, getTotalPages, getPageHref } from "@/lib/blog";
import { absoluteUrl } from "@/lib/siteUrl";
import { SITE_PAGES } from "@/lib/sitePages";

/* sitemap.xml is an index that lists two sitemaps:
     /pages-sitemap.xml  every public page (lib/sitePages.js)
     /blog-sitemap.xml   blog index, its pagination and every published post
                         (read from the database on each request, so new posts
                         appear without a deploy)
   The pages sitemap's date is the day of the last build (BUILD_DATE, set in
   next.config.mjs), so it refreshes on every deploy. */

const esc = (v) => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const day = (v) => {
  const d = v ? new Date(v) : null;
  return d && !Number.isNaN(d.getTime()) ? d.toISOString().slice(0, 10) : "";
};
const buildDay = () => day(process.env.BUILD_DATE) || day(new Date());

export const xmlResponse = (body) =>
  new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}\n`, {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=3600" },
  });

const tag = (name, value) => (value ? `<${name}>${esc(value)}</${name}>` : "");

// If the database is unreachable, fall back to the WordPress snapshot so the blog sitemap is never empty.
function snapshotPosts() {
  try {
    const file = path.join(process.cwd(), "data", "blog-posts.json");
    return JSON.parse(fs.readFileSync(file, "utf8")).posts.map((p) => ({
      slug: p.slug,
      modified: p.modified,
      seo: { index: !(p.seo && p.seo.index === false) },
    }));
  } catch {
    return [];
  }
}

async function indexablePosts() {
  let posts;
  try {
    posts = await getAllPosts();
  } catch (error) {
    console.error("[sitemap] database unavailable, using data/blog-posts.json:", error.message);
    posts = snapshotPosts();
  }
  return posts.filter((p) => p.seo?.index !== false);
}

const latestOf = (posts) => posts.map((p) => day(p.modified)).filter(Boolean).sort().pop() || buildDay();

export async function sitemapIndexXml() {
  const lastmod = latestOf(await indexablePosts());
  const item = (loc, mod) => `<sitemap>${tag("loc", absoluteUrl(loc))}${tag("lastmod", mod)}</sitemap>`;
  return `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${item("/pages-sitemap.xml", buildDay())}${item("/blog-sitemap.xml", lastmod)}</sitemapindex>`;
}

export function pagesSitemapXml() {
  const lastmod = buildDay();
  const urls = SITE_PAGES.map(
    (p) =>
      `<url>${tag("loc", absoluteUrl(p))}${tag("lastmod", lastmod)}${tag("changefreq", p === "/" ? "daily" : "monthly")}${tag("priority", p === "/" ? "1.0" : "0.8")}</url>`,
  );
  return `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>`;
}

export async function blogSitemapXml() {
  const posts = await indexablePosts();
  const latest = latestOf(posts);
  const urls = [];
  const totalPages = getTotalPages(posts);
  for (let page = 1; page <= totalPages; page++) {
    urls.push(`<url>${tag("loc", absoluteUrl(getPageHref(page)))}${tag("lastmod", latest)}${tag("changefreq", page === 1 ? "daily" : "weekly")}${tag("priority", page === 1 ? "0.8" : "0.4")}</url>`);
  }
  for (const p of posts) {
    urls.push(`<url>${tag("loc", absoluteUrl(`/blog/${p.slug}/`))}${tag("lastmod", day(p.modified))}${tag("changefreq", "monthly")}${tag("priority", "0.7")}</url>`);
  }
  return `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>`;
}

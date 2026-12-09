import { sitemapIndexXml, xmlResponse } from "@/lib/sitemaps";

// Served at /sitemap.xml (rewrite in next.config.mjs). Index of /pages-sitemap.xml and /blog-sitemap.xml. Built on request.
export const dynamic = "force-dynamic";

export async function GET() {
  return xmlResponse(await sitemapIndexXml());
}

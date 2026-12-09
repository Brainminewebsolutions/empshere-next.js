import { blogSitemapXml, xmlResponse } from "@/lib/sitemaps";

// Built on request so new/deleted posts show up without a rebuild.
export const dynamic = "force-dynamic";

export async function GET() {
  return xmlResponse(await blogSitemapXml());
}

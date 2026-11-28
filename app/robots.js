import { IS_PRODUCTION, SITE_URL } from "@/lib/siteUrl";

// Production: everything is crawlable, points at the sitemap. Pages that must stay out of search
// results (/admin, /thank-you) send noindex, which crawlers can only see if they may fetch them.
// Staging (NEXT_PUBLIC_SITE_ENV=staging): blocked.
export default function robots() {
  if (!IS_PRODUCTION) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

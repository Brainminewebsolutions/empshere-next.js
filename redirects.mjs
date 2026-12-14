/* Old WordPress URLs -> closest new page. Each is a single hop (Next sends 308,
   which Google treats as a permanent 301). Sources are written without a
   trailing slash; trailingSlash:true makes them match both forms.
   Query strings (gclid, utm_*) are passed through to the destination.
   `npm run redirects:csv` regenerates redirects-map.csv from this list. */

export const redirectRules = [
  // Renamed or merged pages
  { source: "/clms-contract-employee-masters", destination: "/clms-contractor-contract-employee-masters/", reason: "Renamed page (was indexable on WordPress)" },
  { source: "/contract-labour-management-software", destination: "/contract-labour-management-system-software/", reason: "Old page merged into the CLMS page (was indexable)" },
  { source: "/contract-labor-management-software", destination: "/contract-labour-management-system-software/", reason: "Old 404, closest topic page" },
  { source: "/contract-labour-employee-management-system-software", destination: "/contract-labour-management-system-software/", reason: "Old 404, closest topic page" },
  { source: "/leave-management-system", destination: "/blog/leave-management-system/", reason: "WordPress canonicalised this page to the blog post" },
  { source: "/visitor-management-software", destination: "/visitor-management-system/", reason: "Existing WordPress 301" },
  { source: "/canteen-management-solution", destination: "/canteen-management-system/", reason: "Existing WordPress 301" },
  { source: "/hrms", destination: "/human-resource-management-system/", reason: "Existing WordPress 301" },
  { source: "/empay-management-solution", destination: "/payroll-management-solution/", reason: "emPay page moved (was a meta refresh)" },
  { source: "/time-and-attendance-management-software", destination: "/clms-attendance-shift-overtime-management/", reason: "Old 404 still linked from blog posts, closest topic page" },
  { source: "/e-on-time-i-time-and-attendance-management-software", destination: "/clms-attendance-shift-overtime-management/", reason: "Old 404, closest topic page" },
  { source: "/are-you-facing-challenges-while-managing-contract-resources", destination: "/blog/are-you-facing-challenges-while-managing-contract-resources/", reason: "Blog post linked without /blog/" },

  // Old WordPress pages from the post-migration 404 report
  { source: "/help-center", destination: "/contact-us/", reason: "Old help page, no equivalent; contact page is closest" },
  { source: "/hrms-integration", destination: "/integrations/", reason: "Old HRMS integration page" },
  { source: "/ai-led-onboarding", destination: "/clms-onboarding-gatepass-management/", reason: "Old onboarding page" },
  { source: "/time-and-attendance-management-so", destination: "/clms-attendance-shift-overtime-management/", reason: "Truncated link to the attendance page" },
  { source: "/workforce-management-software-biometric-time-attendance", destination: "/workforce-management-system/", reason: "Old biometric attendance page" },
  { source: "/home", destination: "/", reason: "WordPress /home/ alias" },
  { source: "/benefits-of-attendance-management-system", destination: "/blog/benefits-of-attendance-management-system/", reason: "Blog post linked without /blog/" },
  { source: "/need-of-human-resource-management-system", destination: "/blog/need-of-human-resource-management-system/", reason: "Blog post linked without /blog/" },
  { source: "/need-of-head-count-system", destination: "/blog/need-of-head-count-system-in-a-company/", reason: "Old slug of the headcount blog post" },
  { source: "/index.php", destination: "/", reason: "WordPress index.php" },
  { source: "/index.php/:path*", destination: "/blog/", reason: "WordPress index.php permalink, post not migrated" },

  // WordPress custom post types (portfolio, support, mega menu) and post feeds
  { source: "/blog/portfolio/:path*", destination: "/blog/", reason: "WordPress portfolio items, no equivalent" },
  { source: "/blog/support/:path*", destination: "/blog/", reason: "WordPress support/FAQ items and their feeds, no equivalent" },
  { source: "/blog/mega_menu/:path*", destination: "/blog/", reason: "WordPress mega menu items, not content" },
  { source: "/blog/:slug/feed", destination: "/blog/:slug/", reason: "WordPress post feed" },

  // More WordPress leftovers from the Search Console reports
  { source: "/blog/footers/:path*", destination: "/blog/", reason: "WordPress footer builder items, not content" },
  { source: "/blog/job/:path*", destination: "/careers/", reason: "WordPress job posts, careers page is closest" },
  { source: "/portfolio/:path*", destination: "/blog/", reason: "WordPress portfolio, no equivalent" },
  { source: "/contract-labour-management-software-natcon2023", destination: "/contract-labour-management-system-software/", reason: "Old event page, closest topic page" },
  { source: "/game-solutions", destination: "/", reason: "Old unrelated page" },
  { source: "/pricing", destination: "/contact-us/", reason: "No public pricing; contact page is closest" },
  { source: "/service/:path*", destination: "/", reason: "Old WordPress theme demo page" },

  // WordPress archives with no equivalent -> blog index
  { source: "/blog/category/:path*", destination: "/blog/", reason: "WordPress category archive" },
  { source: "/blog/tag/:path*", destination: "/blog/", reason: "WordPress tag archive" },
  { source: "/category/:path*", destination: "/blog/", reason: "WordPress category archive" },
  { source: "/tag/:path*", destination: "/blog/", reason: "WordPress tag archive" },
  { source: "/author/:path*", destination: "/blog/", reason: "WordPress author archive" },

  // WordPress feeds and sitemaps
  { source: "/feed", destination: "/blog/", reason: "WordPress feed" },
  { source: "/comments/feed", destination: "/blog/", reason: "WordPress comments feed" },
  { source: "/blog/feed", destination: "/blog/", reason: "WordPress blog feed" },
  { source: "/sitemap_index.xml", destination: "/sitemap.xml", reason: "Yoast/Rank Math sitemap index" },
  { source: "/wp-sitemap.xml", destination: "/sitemap.xml", reason: "WordPress core sitemap" },
  { source: "/post-sitemap.xml", destination: "/sitemap.xml", reason: "Old post sitemap" },
  { source: "/page-sitemap.xml", destination: "/sitemap.xml", reason: "Old page sitemap" },
];

// emsphere.com/* -> https://www.emsphere.com/* in one hop, so only the www copy
// of each page is crawled (non-www pages were 200s canonicalised to www).
// Pages keep their trailing slash (trailingSlash: true); files (last segment
// has a dot, e.g. /sitemap.xml) do not.
const nonWww = [{ type: "host", value: "emsphere.com" }];
const wwwRedirects = [
  { source: "/", has: nonWww, destination: "https://www.emsphere.com/", permanent: true },
  { source: "/:path((?:.*/)?[^/.]+)", has: nonWww, destination: "https://www.emsphere.com/:path/", permanent: true },
  { source: "/:path(.*)", has: nonWww, destination: "https://www.emsphere.com/:path", permanent: true },
];

export const redirects = [
  ...wwwRedirects,
  ...redirectRules.map(({ source, destination }) => ({
    source,
    destination,
    permanent: true,
  })),
];

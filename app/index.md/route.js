import fs from "node:fs";
import path from "node:path";

// Markdown version of the home page for AI agents, served at /index.md and for
// "Accept: text/markdown" on / (see next.config.mjs). The content is
// public/llms.txt, so there is only one summary to keep up to date.
export const dynamic = "force-static";
export const revalidate = 300;

export function GET() {
  const markdown = fs.readFileSync(path.join(process.cwd(), "public", "llms.txt"), "utf8");
  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      // The HTML page is the one search engines should index.
      "X-Robots-Tag": "noindex",
    },
  });
}

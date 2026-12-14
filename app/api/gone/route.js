import { GONE_HTML } from '@/lib/goneHtml';

// 410 Gone for removed WordPress/spam URLs (see goneRewrites in next.config.mjs),
// shown with the same design as the 404 page.
const headers = { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex' };
const gone = () => new Response(GONE_HTML, { status: 410, headers });
const goneHead = () => new Response(null, { status: 410, headers });

export const GET = gone;
export const HEAD = goneHead;
export const POST = gone;

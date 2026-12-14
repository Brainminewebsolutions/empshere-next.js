// 410 Gone for removed WordPress/spam URLs (see goneRewrites in next.config.mjs).
const gone = () =>
  new Response('Gone', {
    status: 410,
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex' },
  });

export const GET = gone;
export const HEAD = gone;
export const POST = gone;

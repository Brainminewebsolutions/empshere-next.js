import { NOT_FOUND_CSS } from "./notFoundCss.js";

// Full HTML page for the 410 Gone response (app/api/gone). Same design as the
// 404 page (app/not-found.jsx), but a route handler cannot render the site
// layout, so it is a standalone document with plain links.
const SPHERE = `<svg class="not-found-sphere-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" > <defs> <radialGradient id="sphereGrad" cx="38%" cy="38%" r="62%"> <stop offset="0%" stop-color="#ffd85e" /> <stop offset="50%" stop-color="#efb000" /> <stop offset="100%" stop-color="#d69e00" /> </radialGradient> <linearGradient id="orbitGradBlue" x1="0%" y1="0%" x2="100%" y2="100%"> <stop offset="0%" stop-color="#0077c2" stop-opacity="0.85" /> <stop offset="100%" stop-color="#02183f" stop-opacity="0.35" /> </linearGradient> </defs> <circle cx="60" cy="60" r="54" stroke="#efb000" stroke-width="1.5" stroke-dasharray="5 5" opacity="0.35" /> <ellipse cx="60" cy="60" rx="52" ry="22" transform="rotate(-28 60 60)" stroke="url(#orbitGradBlue)" stroke-width="2.5" /> <circle cx="60" cy="60" r="32" fill="url(#sphereGrad)" /> <circle cx="51" cy="51" r="10" fill="#ffffff" opacity="0.4" /> <ellipse cx="60" cy="60" rx="46" ry="18" transform="rotate(35 60 60)" stroke="#ffffff" stroke-width="1.8" opacity="0.75" /> <circle cx="95" cy="42" r="4.5" fill="#0077c2" stroke="#ffffff" stroke-width="1.5" /> </svg>`;

export const GONE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>410 - Page Removed | Emsphere Technologies</title>
<meta name="robots" content="noindex, follow">
<style>body{margin:0;display:flex;flex-direction:column;min-height:100vh}${NOT_FOUND_CSS}</style>
</head>
<body>
<main class="emsphere-not-found">
<div class="not-found-glow-gold" aria-hidden="true"></div>
<div class="not-found-glow-blue" aria-hidden="true"></div>
<div class="not-found-card">
<div class="not-found-badge"><span class="not-found-badge-dot"></span><span>Error 410 &bull; Page Removed</span></div>
<div class="not-found-hero-row" aria-label="410 Error"><span class="not-found-digit">4</span><span class="not-found-digit">1</span><div class="not-found-sphere-wrap">${SPHERE}</div></div>
<h1 class="not-found-title">This page has been removed</h1>
<p class="not-found-desc">The page you are looking for no longer exists and will not come back. Let&#39;s get you back to where you need to be.</p>
<div class="not-found-cta-group">
<a href="/" class="not-found-btn-home"><span>Go to Home</span></a>
<a href="/contact-us/" class="not-found-btn-secondary"><span>Contact Us</span></a>
</div>
</div>
</main>
</body>
</html>`;

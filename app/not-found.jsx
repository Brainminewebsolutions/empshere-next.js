"use client";

import Link from "next/link";
import { NOT_FOUND_CSS } from "@/lib/notFoundCss";
import { Instrument_Sans, Inter } from "next/font/google";

// Self-hosted by next/font (no request to Google Fonts at runtime).
const instrumentSans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument-sans" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const fontVariables = `${instrumentSans.variable} ${inter.variable}`;


function HomeIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-5h-4v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z" />
    </svg>
  );
}

function ArrowRightIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.167 10h11.666M10.833 5l5 5-5 5" />
    </svg>
  );
}


export default function NotFound() {
  return (
    <main className={`emsphere-not-found ${fontVariables}`}>
      <title>404 - Page Not Found | Emsphere Technologies</title>
      <meta name="robots" content="noindex, follow" />
      <style>{NOT_FOUND_CSS}</style>

      {/* Decorative ambient glowing accents */}
      <div className="not-found-glow-gold" aria-hidden="true" />
      <div className="not-found-glow-blue" aria-hidden="true" />

      <div className="not-found-card">
        {/* Top Status Pill */}
        <div className="not-found-badge">
          <span className="not-found-badge-dot" />
          <span>Error 404 • Page Not Found</span>
        </div>

        {/* 404 Hero Display with animated emSphere central globe */}
        <div className="not-found-hero-row" aria-label="404 Error">
          <span className="not-found-digit">4</span>
          <div className="not-found-sphere-wrap">
            <svg
              className="not-found-sphere-svg"
              viewBox="0 0 120 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="sphereGrad" cx="38%" cy="38%" r="62%">
                  <stop offset="0%" stopColor="#ffd85e" />
                  <stop offset="50%" stopColor="#efb000" />
                  <stop offset="100%" stopColor="#d69e00" />
                </radialGradient>
                <linearGradient id="orbitGradBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0077c2" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#02183f" stopOpacity="0.35" />
                </linearGradient>
              </defs>

              {/* Dashed outer orbit ring */}
              <circle
                cx="60"
                cy="60"
                r="54"
                stroke="#efb000"
                strokeWidth="1.5"
                strokeDasharray="5 5"
                opacity="0.35"
              />

              {/* Tilted orbital ring 1 (blue) */}
              <ellipse
                cx="60"
                cy="60"
                rx="52"
                ry="22"
                transform="rotate(-28 60 60)"
                stroke="url(#orbitGradBlue)"
                strokeWidth="2.5"
              />

              {/* Glowing emSphere sphere */}
              <circle cx="60" cy="60" r="32" fill="url(#sphereGrad)" />

              {/* Specular glass reflection */}
              <circle cx="51" cy="51" r="10" fill="#ffffff" opacity="0.4" />

              {/* Tilted orbital ring 2 (gold/white highlight) */}
              <ellipse
                cx="60"
                cy="60"
                rx="46"
                ry="18"
                transform="rotate(35 60 60)"
                stroke="#ffffff"
                strokeWidth="1.8"
                opacity="0.75"
              />

              {/* Orbiting connect node */}
              <circle
                cx="95"
                cy="42"
                r="4.5"
                fill="#0077c2"
                stroke="#ffffff"
                strokeWidth="1.5"
              />
            </svg>
          </div>
          <span className="not-found-digit">4</span>
        </div>

        {/* Message */}
        <h1 className="not-found-title">Oops! Page Not Found</h1>
        <p className="not-found-desc">
          The page you are looking for might have been moved, renamed, or is temporarily
          unavailable. Let&apos;s get you back to where you need to be.
        </p>

        {/* CTA Buttons */}
        <div className="not-found-cta-group">
          <Link href="/" className="not-found-btn-home">
            <HomeIcon />
            <span>Go to Home</span>
          </Link>
          <Link href="/contact-us" className="not-found-btn-secondary">
            <span>Contact Us</span>
            <ArrowRightIcon />
          </Link>
        </div>
      </div>
    </main>
  );
}

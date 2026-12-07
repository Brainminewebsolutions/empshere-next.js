import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import DemoModal from "@/components/DemoModal";
import SiteOnly from "@/components/SiteOnly";
import WebMcpTools from "@/components/WebMcpTools";
import { DEFAULT_OG_IMAGE, TWITTER_SITE } from "@/lib/seo";
import { IS_PRODUCTION, SITE_URL as ENV_SITE_URL } from "@/lib/siteUrl";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = ENV_SITE_URL;
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-MZCM5M6";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Workforce and Labor Management System - Emsphere",
    template: "%s | Emsphere Technologies",
  },
  description:
    "Digitalize your HR Processes and Workflow for all environments with our modern HR suites using the latest technology, powered by Emsphere Pune.",
  alternates: {
    canonical: "https://www.emsphere.com/",
  },
  robots: { index: true, follow: true },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
    : undefined,
  openGraph: {
    title: "Workforce and Labor Management System - Emsphere",
    description:
      "Digitalize your HR Processes and Workflow for all environments with our modern HR suites using the latest technology, powered by Emsphere Pune.",
    url: "https://www.emsphere.com/",
    siteName: "Emsphere Technologies",
    locale: "en_US",
    images: [DEFAULT_OG_IMAGE],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: TWITTER_SITE,
    title: "Workforce and Labor Management System - Emsphere",
    description:
      "Digitalize your HR Processes and Workflow for all environments with our modern HR suites using the latest technology, powered by Emsphere Pune.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Google Tag Manager: plain tags in the static <head> so the GTM extension detects them on every page. */}
        {IS_PRODUCTION && <SiteOnly>
          <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}></script>
          <script
            dangerouslySetInnerHTML={{
              __html:
                "window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());",
            }}
          />
        </SiteOnly>}
      </head>
      <body className="flex min-h-full flex-col">
        <SiteOnly>
          <SmoothScroll />
          <Header />
        </SiteOnly>
        {children}
        <SiteOnly>
          <Footer />
          <DemoModal />
          <WebMcpTools />
        </SiteOnly>
      </body>
    </html>
  );
}

"use client";

import { useEffect, useRef, useState, Fragment } from "react";
import TestimonialsSlider from "@/components/TestimonialsSlider";
import TrustedLogos from "@/components/TrustedLogos";
import { homePageJsonLd, jsonLdScript } from "@/lib/schema";
import { TESTIMONIALS } from "@/lib/testimonials";
import BackToTop from "@/components/BackToTop";
import StopwatchCounter from "@/components/StopwatchCounter";
import FlagshipProducts from "@/components/FlagshipProducts";
import "./HomePage.css";
import { Brain, ChartLineUp, ChatsCircle, CloudCheck, Code, Cpu, CurrencyInr, GearSix, Handshake, MagicWand, Medal, PlugsConnected, SealCheck, Sparkle, ThumbsUp } from "@phosphor-icons/react/ssr";

/* --------------------------------------------------------------------
   Images — every image the home page uses lives in app/images/homeimages
   and is imported here by name. To swap a picture, replace the file in
   that folder (keep the same name) or point the import at a new file.
   -------------------------------------------------------------------- */

// Hero
import heroSlide1 from "@/app/images/homeimages/hero-hr-tech-reimagined-ai-hologram.webp";
import heroSlide2 from "@/app/images/homeimages/hero-connected-hr-team-collaboration.webp";
import heroSlide3 from "@/app/images/homeimages/hero-adaptive-integrated-industrial-workers.webp";

// Enhance Workforce and Labor Management
import workforceBuilding from "@/app/images/homeimages/emsphere-corporate-office-building.webp";
import workforceEngineers from "@/app/images/homeimages/emsphere-site-engineers-reviewing-plans.webp";

// Shop floor / Corporate team
import shopFloorTeam from "@/app/images/homeimages/shop-floor-workforce-management-team.webp";
import corporateTeam from "@/app/images/homeimages/corporate-hr-team-collaboration.webp";

// Change from legacy system

// Latest Blogs
import blogContractLabour from "@/app/images/homeimages/blog-contract-labour-management-guide.webp";
import blogPayroll from "@/app/images/homeimages/blog-payroll-management-automation.webp";
import blogVisitorManagement from "@/app/images/homeimages/blog-visitor-management-system-security.webp";
import { Instrument_Sans, Inter } from "next/font/google";

// Self-hosted by next/font (no request to Google Fonts at runtime).
const instrumentSans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument-sans" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const fontVariables = `${instrumentSans.variable} ${inter.variable}`;


/* --------------------------------------------------------------------
   Content data — edit copy, numbers, and labels here.
   -------------------------------------------------------------------- */

const HERO_SLIDES = [
  {
    image: heroSlide1,
    title: "HR Tech Re-imagined",
    text: "A holistic suite of HR Tech products \nto systematically Acquire, Manage, \nDevelop and Engage Your Employees.",
    cta: "Request Demo",
  },
  {
    image: heroSlide2,
    title: "Connected HR",
    text: "A new age modern system, for an\nenterprise which is inclusive, engages\nemployees and seamlessly connect teams.",
    cta: "Request Demo",
  },
  {
    image: heroSlide3,
    title: "Adaptive & Integrated",
    text: "Our CLMS is an end to end, AI powered \nsystem covering all aspects of large scale \nlabour management.",
    cta: "Request Demo",
  },
];

const HERO_STATS = [
  { value: "500", suffix: "+", label: "Happy Client" },
  { value: "15", suffix: "+", label: "Years of Experience" },
  { value: "10,00,000", suffix: "+", label: "Users" },
  { value: "10", suffix: "+", label: "Industries" },
];

const WORKFORCE_FEATURES = [
  { icon: Code, label: "In-house developed\nproducts" },
  { icon: Handshake, label: "Customer centric \napproach" },
  { icon: Brain, label: "Intelligent" },
  { icon: ChartLineUp, label: "Insight Driven" },
  { icon: GearSix, label: "Automation" },
  { icon: Sparkle, label: "AI Driven" },
];

const DIVISIONS = [
  {
    image: shopFloorTeam,
    title: "Shop floor team",
    text: "Businesses with a large labour workforce in multiple locations and shop floors face a different bunch of challenges, mostly due to unorganized structure.",
    hoverText:
      "Businesses with a large labour workforce in multiple locations and shop floors face a different bunch of challenges, mostly due to unorganized structure. A world-class organization would use automation to empower large contract labour workforce HR teams, Operations and Management, aligning them with the production goals.",
  },
  {
    image: corporateTeam,
    title: "Corporate team",
    text: "Modern organization are employee centric, and an HRMS covering all aspects of a team member is a necessity in today’s hybrid environment.",
    hoverText:
      "Modern organization are employee centric, and an HRMS covering all aspects of a team member is a necessity in today’s hybrid environment. Tasks and workflows to make it easy for HR teams. Analytics for data driven employee centric decisions!",
  },
];

const REASONS = [
  { icon: MagicWand, label: "Intuitive With AI" },
  { icon: PlugsConnected, label: "ERP Integration" },
  { icon: SealCheck, label: "ISO/IEC 27001:2022" },
  { icon: Cpu, label: "Hardware Partnership" },
  { icon: CloudCheck, label: "Data On Cloud" },
  { icon: ChatsCircle, label: "Consultative \nImplementation" },
  { icon: CurrencyInr, label: "Competitive Costing" },
  { icon: ThumbsUp, label: "Developed On \nUser Feedback" },
];

const FALLBACK_BLOGS = [
  {
    slug: "contract-labour-management-indian-principal-employers",
    title: "Contract And Labor Management",
    excerpt:
      "One System, Zero Compliance Gaps: The Complete Guide to Contract Labour Management for Indian Principal Employers",
    featuredImage: {
      src: blogContractLabour.src,
      width: blogContractLabour.width,
      height: blogContractLabour.height,
      alt: "Contract And Labor Management",
    },
  },
  {
    slug: "payroll-management-system-compliance-india",
    title: "In Payroll Management",
    excerpt:
      "Payroll Without the Pain: How Emsphere’s Payroll Management System Automates Compliance for Indian Enterprises",
    featuredImage: {
      src: blogPayroll.src,
      width: blogPayroll.width,
      height: blogPayroll.height,
      alt: "In Payroll Management",
    },
  },
  {
    slug: "visitor-management-system-business-security-investment",
    title: "Visitor Management System",
    excerpt:
      "Why a Visitor Management System Is Now a Business-Critical Security Investment",
    featuredImage: {
      src: blogVisitorManagement.src,
      width: blogVisitorManagement.width,
      height: blogVisitorManagement.height,
      alt: "Visitor Management System",
    },
  },
];

/* --------------------------------------------------------------------
   Small inline icons (kept local so this page has zero UI-kit deps)
   -------------------------------------------------------------------- */

function ArrowRightIcon(props) {
  return (
    <svg viewBox="0 0 15 12" fill="none" aria-hidden="true" {...props}>
      <path
        d="M14.86 6.315c.09-.087.14-.204.14-.327c0-.122-.05-.239-.14-.326L9.115.124a.5.5 0 0 0-.69.724L13.02 5.53H.5a.5.5 0 0 0 0 1h12.52l-4.595 4.68a.5.5 0 0 0 .69.723z"
        fill="currentColor"
      />
    </svg>
  );
}


/* --------------------------------------------------------------------
   Page
   -------------------------------------------------------------------- */

// latestBlogs: the newest published posts from the database (see app/page.jsx).
export default function LandingPage({ latestBlogs = [] }) {
  const [heroIndex, setHeroIndex] = useState(0);

  const [activeDivision, setActiveDivision] = useState(null);
  const divisionCardRefs = useRef([]);

  const blogsList = latestBlogs && latestBlogs.length > 0 ? latestBlogs : FALLBACK_BLOGS;
  const visibleBlogs = blogsList.slice(0, 3);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((current) => (current + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".home-page .reveal-on-scroll").forEach((el) => {
        el.classList.add("reveal-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    const elements = document.querySelectorAll(".home-page .reveal-on-scroll");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Toggled imperatively (not via className) so re-rendering a division card
  // never overwrites the "reveal-visible" class the observer above added.
  useEffect(() => {
    divisionCardRefs.current.forEach((el, i) => {
      if (el) el.classList.toggle("divisionCardActive", activeDivision === i);
    });
  }, [activeDivision]);

  return (
    <div className={`home-page ${fontVariables}`}>
      {/* Title, description and canonical come from app/layout.js metadata. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(homePageJsonLd)} />

      {/* Hero */}
      <section className="hero">
        {/* The only H1 on the page; slide titles below are rotating taglines. */}
        <h1 className="sr-only">Workforce and Labor Management System - Emsphere Technologies</h1>
        <div className="heroSlides">
          {HERO_SLIDES.map((slide, index) => (
            <div
              key={slide.title}
              className={`heroSlide ${index === heroIndex ? "heroSlideActive" : ""}`}
            >
              <img
                className="heroSlideBg"
                src={slide.image.src}
                alt={slide.title}
                width={slide.image.width}
                height={slide.image.height}
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : undefined}
              />
              <div className="heroSlideContent">
                <p className="heroTitle">{slide.title}</p>
                <p className="heroText">{slide.text}</p>
                <a className="goldButton heroCta" href="/contact-us/" data-request-demo>
                  {slide.cta.toUpperCase()}
                  <ArrowRightIcon className="buttonIcon" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="heroStatsWrap">
          <div className="heroDots">
            {HERO_SLIDES.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                aria-label={`Show slide: ${slide.title}`}
                className={`heroDot ${index === heroIndex ? "heroDotActive" : ""}`}
                onClick={() => setHeroIndex(index)}
              />
            ))}
          </div>

          <div className="heroStats">
            {HERO_STATS.map((stat, index) => (
              <Fragment key={stat.label}>
                {index > 0 && <span className="heroStatDivider" aria-hidden="true" />}
                <div className="heroStat">
                  <span className="heroStatValue">
                    <StopwatchCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      delay={index * 90}
                      className="heroStopwatchNumber"
                    />
                  </span>
                  <span className="heroStatLabel">{stat.label}</span>
                </div>
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted by leading organizations */}
      <TrustedLogos id="clients" title="500+ Smiling Customers" subtitle="Join the 2 Million+ Business Users Worldwide." />

      {/* Enhance Workforce and Labor Management */}
      <section className="workforce">
        <div className="container">
          <div className="workforceGrid">
            {/* Each layer reveals on its own (wrapper) so the entrance never
                fights the hover / float transforms on the inner element. */}
            <div className="workforceMedia">
              <span className="workforceDots reveal-on-scroll reveal-zoom-in" aria-hidden="true" />
              <div className="workforceMediaMainWrap reveal-on-scroll reveal-fade-right">
                <img
                  className="workforceMediaMain"
                  src={workforceBuilding.src}
                  alt="Emsphere Technologies corporate office building"
                  width={workforceBuilding.width}
                  height={workforceBuilding.height}
                  loading="lazy"
                />
              </div>
              <div
                className="workforceMediaOverlayWrap reveal-on-scroll reveal-fade-up"
                style={{ transitionDelay: "180ms" }}
              >
                <img
                  className="workforceMediaOverlay"
                  src={workforceEngineers.src}
                  alt="Site engineers reviewing workforce management plans"
                  width={workforceEngineers.width}
                  height={workforceEngineers.height}
                  loading="lazy"
                />
              </div>
              <div
                className="workforceBadgeWrap reveal-on-scroll reveal-zoom-in"
                style={{ transitionDelay: "360ms" }}
              >
                <div className="workforceBadge">
                  <span className="workforceBadgeIcon" aria-hidden="true">
                    <Medal weight="fill" />
                  </span>
                  <span className="workforceBadgeNumber">15+</span>
                  <span className="workforceBadgeLabel">Years of Experience</span>
                </div>
              </div>
            </div>

            <div className="workforceContent">
              <h2 className="workforceTitle reveal-on-scroll reveal-fade-up">
                {"Enhance Workforce and Labor\nManagement with Our Solutions"}
              </h2>
              <p className="workforceText reveal-on-scroll reveal-fade-up" style={{ transitionDelay: "90ms" }}>
                {
                  "Digitalize your HR Processes and Workflow for all environments \nwith our modern HR suites using the latest technology."
                }
              </p>

              <ul className="workforceFeatures">
                {WORKFORCE_FEATURES.map((feature, index) => (
                  <li
                    className="workforceFeatureItem reveal-on-scroll reveal-fade-up"
                    style={{ transitionDelay: `${160 + index * 70}ms` }}
                    key={feature.label}
                  >
                    <div className="workforceFeatureCard">
                      <span className="workforceFeatureIconWrap">
                        <feature.icon className="workforceFeatureIcon" weight="fill" aria-hidden="true" />
                      </span>
                      <span className="workforceFeatureLabel">{feature.label}</span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="reveal-on-scroll reveal-fade-up" style={{ transitionDelay: "520ms" }}>
                <a className="goldButton" href="/contract-labour-management-system-software/">
                  LEARN MORE<span className="sr-only"> about our contract labour management system</span>
                  <ArrowRightIcon className="buttonIcon" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop floor / Corporate team */}
      <section className="divisions">
        <div className="container">
          <div className="sectionHead reveal-on-scroll reveal-fade-up">
            <h2 className="sectionTitle">Serving the HR and Industrial Relations</h2>
            <p className="sectionSubtitle">
              Get a 360-degree view of both your corporate as well as shop floor workforce with
              our path breaking HR Systems and solutions.
            </p>
          </div>
          <div className="divisionsGrid">
            {DIVISIONS.map((division, index) => (
              <article
                className="divisionCard reveal-on-scroll reveal-fade-up"
                style={{ transitionDelay: `${index * 150}ms` }}
                key={division.title}
                ref={(el) => {
                  divisionCardRefs.current[index] = el;
                }}
                onClick={() =>
                  setActiveDivision((prev) => (prev === index ? null : index))
                }
                tabIndex={0}
                role="region"
                aria-label={division.title}
              >
                <div className="divisionCardInner">
                  <div className="divisionCardFront">
                    <img
                      className="divisionImage"
                      src={division.image.src}
                      alt={division.title}
                      width={division.image.width}
                      height={division.image.height}
                      loading="lazy"
                    />
                    <h3 className="divisionTitle">{division.title}</h3>
                    <p className="divisionText">{division.text}</p>
                  </div>

                  <div className="divisionCardBack" aria-hidden="true">
                    <p className="divisionHoverTitle">{division.title}</p>
                    <span className="divisionHoverDivider" />
                    <p className="divisionHoverText">{division.hoverText}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Our Flagship Products */}
      <FlagshipProducts id="home-products-heading" />

      {/* Change from legacy system */}
      <section className="reasons">
        <div className="container">
          <div className="sectionHead reveal-on-scroll reveal-fade-up">
            <h2 className="sectionTitle">Change From legacy system</h2>
            <p className="sectionSubtitle">Reasons why enterprises change to emSphere.</p>
          </div>
          <ul className="reasonsGrid">
            {REASONS.map((reason, index) => (
              <li
                className="reasonItem reveal-on-scroll reveal-fade-up"
                style={{ transitionDelay: `${index * 70}ms` }}
                key={reason.label}
              >
                <div className="reasonCard">
                  <span className="reasonNum" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="reasonIcon" aria-hidden="true">
                    <reason.icon weight="fill" />
                  </span>
                  <span className="reasonLabel">{reason.label}</span>
                  <span className="reasonBar" aria-hidden="true" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What Our Clients Say */}
      <section className="testimonials" id="testimonials">
        <span className="testimonialsQuoteMark testimonialsQuoteLeft" aria-hidden="true">
          &ldquo;
        </span>
        <span className="testimonialsQuoteMark testimonialsQuoteRight" aria-hidden="true">
          &rdquo;
        </span>
        <div className="container">
          <div className="sectionHead reveal-on-scroll reveal-fade-up">
            <h2 className="sectionTitle">What Our Clients Say</h2>
            <p className="sectionSubtitle">
              We enjoyed each implementation and are fully vested in our relations forever.
            </p>
          </div>

          <TestimonialsSlider testimonials={TESTIMONIALS} />
        </div>
      </section>

      {/* Latest Blogs */}
      <section className="blogs">
        <div className="container">
          <div className="blogsRow">
            <div className="blogsHeading reveal-on-scroll reveal-fade-up">
              <h2 className="blogsTitle">Latest Blogs</h2>
              <p className="blogsText">
                {
                  "HR Teams learn the latest in the \nHRTech world through our blogs!"
                }
              </p>
              <a className="goldButton" href="/blog/">
                DISCOVER MORE
                <ArrowRightIcon className="buttonIcon" />
              </a>
            </div>

            <div className="blogsGrid">
              {visibleBlogs.map((post, index) => {
                const postHref = post.slug ? `/blog/${post.slug}/` : "/blog/";
                const imageSrc = post.featuredImage?.src || blogContractLabour.src;
                const imageAlt = post.featuredImage?.alt || post.title;
                const imageWidth = post.featuredImage?.width || 600;
                const imageHeight = post.featuredImage?.height || 400;

                return (
                  <article
                    className="blogCard reveal-on-scroll reveal-fade-up"
                    style={{ transitionDelay: `${index * 120}ms` }}
                    key={post.slug || post.title || index}
                  >
                    <a href={postHref} className="blogImageLink" aria-label={post.title}>
                      <img
                        className="blogImage"
                        src={imageSrc}
                        alt={imageAlt}
                        width={imageWidth}
                        height={imageHeight}
                        loading="lazy"
                      />
                    </a>
                    <div className="blogBody">
                      <h3 className="blogTitle">
                        <a href={postHref} className="blogTitleLink">
                          {post.title}
                        </a>
                      </h3>
                      <p className="blogExcerpt">{post.excerpt}</p>
                      <a href={postHref} className="learnMore">
                        Learn More<span className="sr-only">: {post.title}</span>
                        <ArrowRightIcon />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Ready to talk? / Want to know more? */}
      <section className="cta">
        <div className="container">
          <div className="ctaRow">
            <div className="ctaCol reveal-on-scroll reveal-fade-right">
              <h2 className="ctaTitle">Ready to talk?</h2>
              <a className="goldButton" href="/contact-us/" data-request-demo>
                Talk to Sale
              </a>
            </div>
            <span className="ctaDivider" />
            <div className="ctaCol reveal-on-scroll reveal-fade-left">
              <h2 className="ctaTitle">Want to know more?</h2>
              <a className="goldButton" href="/contact-us/" data-request-demo>
                Book Demo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* No <main> on this page, so point the button at the hero directly. */}
      <BackToTop trigger=".home-page > .hero" />
    </div>
  );
}

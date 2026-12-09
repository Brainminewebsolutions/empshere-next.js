import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import BackToTop from "@/components/BackToTop";
import FaqSection from "@/components/FaqSection";
import ScrollReveal from "@/components/ScrollReveal";
import BlogCard, { PostImage } from "@/components/blog/BlogCard";
import BlogCta from "@/components/blog/BlogCta";
import { ArrowRightIcon, CalendarIcon, ChevronIcon, ClockIcon, HomeIcon } from "@/components/blog/BlogIcons";
import ReadingProgress from "@/components/blog/ReadingProgress";
import {
  SITE_NAME,
  SITE_URL,
  formatDate,
  getAdjacentPosts,
  getPostHref,
  getPostUrl,
  getRelatedPosts,
} from "@/lib/blog-shared";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { getRedirectTarget } from "@/lib/posts";
import { buildAllSchemas, serializeJsonLd } from "@/lib/post-schema";
import { DEFAULT_OG_IMAGE, TWITTER_SITE } from "@/lib/seo";

// Posts come from the database (edited in /admin). The post itself is cached
// and refreshed whenever it is saved, so the page is rendered on request.
export const dynamic = "force-dynamic";

// A renamed post keeps working: its old slug redirects to the new one.
async function loadPost(slug) {
  const post = await getPostBySlug(slug);
  if (post) return post;
  const target = await getRedirectTarget(slug);
  if (target) permanentRedirect(target);
  return null;
}

function absoluteUrl(url) {
  return url && url.startsWith("/") ? `${SITE_URL}${url}` : url;
}

const GENERIC_AUTHORS = new Set(["admin", "administrator", "emsphere", ""]);

function getAuthor(post) {
  const isGeneric = GENERIC_AUTHORS.has(post.author.trim().toLowerCase());
  return { name: isGeneric ? "Emsphere Team" : post.author, isOrganization: isGeneric };
}

function getKeywords(post) {
  if (post.seo?.keywords?.length) return post.seo.keywords;
  return [...post.categories, ...post.tags].map((t) => t.name).filter((name) => name !== "Uncategorized");
}

// Title, description, robots and social tags come from the SEO panel of the
// post in /admin; the post's own title and excerpt are only the fallback.
export async function generateMetadata({ params }) {
  const post = await loadPost((await params).slug);
  if (!post) return {};

  const seo = post.seo || {};
  const url = seo.canonical || getPostUrl(post);
  const title = seo.title || post.title;
  const description = seo.description || post.excerpt;
  const featuredSrc = absoluteUrl(post.featuredImage?.src);
  const imageUrl = seo.ogImage || featuredSrc || DEFAULT_OG_IMAGE.url;
  const isFeatured = imageUrl && imageUrl === featuredSrc;
  const author = getAuthor(post);
  const keywords = getKeywords(post);
  const index = seo.index !== false;
  const follow = seo.follow !== false;

  return {
    title: { absolute: title },
    description,
    keywords,
    authors: [{ name: author.name }],
    alternates: { canonical: url },
    robots: {
      index,
      follow,
      googleBot: { index, follow, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    openGraph: {
      type: "article",
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      title: seo.ogTitle || title,
      description: seo.ogDescription || description,
      publishedTime: post.date,
      modifiedTime: post.modified,
      section: post.primaryCategory?.name,
      tags: keywords,
      authors: [author.name],
      images: [
        {
          url: imageUrl,
          alt: seo.ogImageAlt || post.featuredImage?.alt || post.title,
          ...(isFeatured ? { width: post.featuredImage.width, height: post.featuredImage.height } : {}),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: TWITTER_SITE,
      title: seo.twitterTitle || seo.ogTitle || title,
      description: seo.twitterDescription || seo.ogDescription || description,
      images: [imageUrl],
    },
  };
}

// WordPress body images sometimes ship with alt=""; fall back to the post title.
function fillEmptyAlts(html, title) {
  const alt = title.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  return html.replace(/<img\b[^>]*>/g, (tag) =>
    /\balt\s*=\s*"\s*"/.test(tag)
      ? tag.replace(/\balt\s*=\s*"\s*"/, `alt="${alt}"`)
      : /\balt\s*=/.test(tag)
        ? tag
        : tag.replace(/^<img\b/, `<img alt="${alt}"`),
  );
}

// Article + breadcrumb (+ FAQ and any custom blocks) built by lib/schema.ts, the
// same builder the admin's schema preview uses.
function buildSchemas(post) {
  return buildAllSchemas(post.schemaSource, post.customSchemas || []);
}

function TableOfContents({ toc }) {
  return (
    <ol className="blog-toc mt-3 space-y-0.5">
      {toc.map((item) => (
        <li key={item.id}>
          <a href={`#${item.id}`}>{item.text}</a>
        </li>
      ))}
    </ol>
  );
}

function SidebarCta() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#fff1c9] to-[#fffaf0] p-6 shadow-[inset_0_0_0_1.5px_#f6dfa0,0_18px_36px_-22px_rgba(176,125,0,0.45)]">
      <div aria-hidden="true" className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#efb000]/15" />
      <p className="blog-label relative text-[12px] font-bold uppercase tracking-[0.1em] text-[#b07d00]">Free demo</p>
      <p className="relative mt-2 text-[22px] font-bold leading-tight text-black">See Emsphere in action</p>
      <p className="blog-label relative mt-2 text-[14px] font-medium leading-relaxed text-black/65">
        HRMS, CLMS, payroll, visitor &amp; canteen management — on one connected platform.
      </p>
      <Link href="/contact-us/" data-request-demo className="blog-btn blog-btn-blue relative mt-5 w-full">
        BOOK A DEMO
        <ArrowRightIcon />
      </Link>
    </div>
  );
}

export default async function BlogPostPage({ params }) {
  const post = await loadPost((await params).slug);
  if (!post) notFound();

  const allPosts = await getAllPosts();
  const author = getAuthor(post);
  const related = getRelatedPosts(allPosts, post, 3);
  const { newer, older } = getAdjacentPosts(allPosts, post);
  const hasToc = post.toc.length >= 3;
  const wasUpdated = new Date(post.modified) - new Date(post.date) > 1000 * 60 * 60 * 24;
  const tagList = [...post.categories, ...post.tags].filter(
    (t, i, all) => t.slug !== "uncategorized" && all.findIndex((x) => x.slug === t.slug) === i
  );

  return (
    <main className="animated-page blog-page flex-1 bg-[#FFFFFA]">
      <ScrollReveal root=".animated-page" />
      <ReadingProgress target="#article-body" />
      {buildSchemas(post).map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
      ))}

      {/* Header */}
      <section className="relative isolate overflow-hidden bg-[#FFFFFA]">
        <div className="mx-auto max-w-[900px] px-5 pb-10 pt-10 text-center sm:px-6 sm:pb-12 sm:pt-14 lg:pt-16">
          <nav aria-label="Breadcrumb" className="reveal-on-scroll reveal-fade-down blog-label text-[13px] font-medium text-black/55">
            <ol className="flex flex-wrap items-center justify-center gap-1.5">
              <li>
                <Link href="/" className="inline-flex items-center gap-1.5 transition-colors hover:text-[#b07d00]">
                  <HomeIcon className="h-4 w-4" />
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronIcon className="h-3.5 w-3.5 text-black/35" />
              </li>
              <li>
                <Link href="/blog/" className="transition-colors hover:text-[#b07d00]">
                  Blog
                </Link>
              </li>
              <li aria-hidden="true" className="hidden sm:block">
                <ChevronIcon className="h-3.5 w-3.5 text-black/35" />
              </li>
              <li aria-current="page" className="hidden max-w-[320px] truncate text-black/80 sm:block">
                {post.title}
              </li>
            </ol>
          </nav>

          {post.primaryCategory && (
            <p className="reveal-on-scroll reveal-fade-up mt-6">
              <span className="blog-label inline-block rounded-full bg-[#efb000] px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.08em] text-white shadow-[0_8px_18px_-8px_rgba(239,176,0,0.7)]">
                {post.primaryCategory.name}
              </span>
            </p>
          )}

          <h1
            className="reveal-on-scroll reveal-fade-up mt-5 text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#1a1a1a] sm:text-[38px] lg:text-[46px]"
            style={{ transitionDelay: "80ms" }}
          >
            {post.title}
          </h1>

          <div
            className="reveal-on-scroll reveal-fade-up blog-label mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-[14px] font-medium text-black/60"
            style={{ transitionDelay: "160ms" }}
          >
            <span className="inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#f8bb18] to-[#d69e00] text-[14px] font-bold text-white"
              >
                {author.name.charAt(0)}
              </span>
              <span>
                By <span className="font-semibold text-black/85">{author.name}</span>
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarIcon className="h-4 w-4 text-[#efb000]" />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </span>
            {wasUpdated && (
              <span className="inline-flex items-center gap-1.5">
                Updated <time dateTime={post.modified}>{formatDate(post.modified)}</time>
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <ClockIcon className="h-4 w-4 text-[#efb000]" />
              {post.readingMinutes} min read
            </span>
          </div>
        </div>

        {post.featuredImage && (
          <div className="mx-auto max-w-[900px] px-5 sm:px-6">
            {/* Natural aspect ratio — never cropped. The frame hugs the image,
                and tall images are capped in height instead of cut. */}
            <figure className="reveal-on-scroll reveal-zoom-in mx-auto w-fit max-w-full overflow-hidden rounded-2xl shadow-[0_24px_60px_-20px_rgba(0,0,0,0.35)] ring-[3px] ring-[#f6dfa0]">
              <PostImage
                post={post}
                eager
                sizes="(min-width: 900px) 860px, 100vw"
                className="block h-auto max-h-[600px] w-auto max-w-full"
              />
            </figure>
          </div>
        )}
      </section>

      {/* Body */}
      <section className="bg-[#FFFFFA] pb-16 pt-10 sm:pb-20 sm:pt-14">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-5 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-14">
          <div className="min-w-0">
            {hasToc && (
              <details className="blog-toc-mobile reveal-on-scroll reveal-fade-up mb-8 rounded-xl bg-[#fff8e6] px-5 py-4 shadow-[inset_0_0_0_2px_#f6dfa0] lg:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between text-[16px] font-bold text-[#1f1f1f]">
                  In this article
                  <ChevronIcon direction="down" className="blog-toc-chevron h-5 w-5 transition-transform duration-300" />
                </summary>
                <TableOfContents toc={post.toc} />
              </details>
            )}

            <article
              id="article-body"
              className="blog-prose mx-auto max-w-[760px]"
              dangerouslySetInnerHTML={{ __html: fillEmptyAlts(post.contentHtml, post.title) }}
            />

            <div className="mx-auto mt-12 max-w-[760px] space-y-8 border-t border-black/10 pt-8">
              {tagList.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="blog-label mr-1 text-[13px] font-bold uppercase tracking-[0.08em] text-black/50">Topics</span>
                  {tagList.map((tag) => (
                    <span
                      key={tag.slug}
                      className="blog-label rounded-full bg-[#fff8e6] px-3.5 py-1.5 text-[13px] font-semibold text-[#9a7400] shadow-[inset_0_0_0_1.5px_#f6dfa0]"
                    >
                      {tag.name}
                    </span>
                  ))}
                </div>
              )}

              {(newer || older) && (
                <nav aria-label="More articles" className="grid gap-4 sm:grid-cols-2">
                  {older ? (
                    <Link
                      href={getPostHref(older)}
                      className="group rounded-xl bg-[#f7f7f7] p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-[#fff8e6] hover:shadow-[inset_0_0_0_2px_#f6dfa0]"
                    >
                      <span className="blog-label inline-flex items-center gap-1 text-[12px] font-bold uppercase tracking-[0.08em] text-[#b07d00]">
                        <ChevronIcon direction="left" className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                        Previous article
                      </span>
                      <span className="mt-2 line-clamp-2 block text-[16px] font-bold leading-snug text-[#1a1a1a] group-hover:text-[#b07d00]">
                        {older.title}
                      </span>
                    </Link>
                  ) : (
                    <span className="hidden sm:block" />
                  )}
                  {newer && (
                    <Link
                      href={getPostHref(newer)}
                      className="group rounded-xl bg-[#f7f7f7] p-5 text-right transition-all duration-300 hover:-translate-y-1 hover:bg-[#fff8e6] hover:shadow-[inset_0_0_0_2px_#f6dfa0]"
                    >
                      <span className="blog-label inline-flex items-center gap-1 text-[12px] font-bold uppercase tracking-[0.08em] text-[#b07d00]">
                        Next article
                        <ChevronIcon direction="right" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                      <span className="mt-2 line-clamp-2 block text-[16px] font-bold leading-snug text-[#1a1a1a] group-hover:text-[#b07d00]">
                        {newer.title}
                      </span>
                    </Link>
                  )}
                </nav>
              )}
            </div>
          </div>

          {/* Sidebar (desktop) */}
          <aside className="hidden lg:block">
            <div className="sticky top-[112px] flex max-h-[calc(100vh-136px)] flex-col gap-6">
              {hasToc && (
                <div className="reveal-on-scroll reveal-fade-left flex min-h-[140px] flex-col rounded-2xl bg-white p-6 shadow-[0_0_24px_-9px_rgba(0,0,0,0.25)] ring-1 ring-black/5">
                  <p className="shrink-0 text-[16px] font-bold text-[#1a1a1a]">In this article</p>
                  <nav aria-label="Table of contents" className="min-h-0 flex-1 overflow-y-auto pr-1">
                    <TableOfContents toc={post.toc} />
                  </nav>
                </div>
              )}
              <div className="reveal-on-scroll reveal-fade-left shrink-0" style={{ transitionDelay: "100ms" }}>
                <SidebarCta />
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* FAQs (added in the admin; the FAQPage schema is emitted above) */}
      {post.faqs.length > 0 && <FaqSection faqs={post.faqs} name="blog-faq" />}

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-[#efb000] py-16 sm:py-20">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-6">
            <div className="reveal-on-scroll reveal-fade-up flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
              <div>
                <h2 className="text-[30px] font-bold text-black sm:text-[38px]">Related Articles</h2>
                <p className="blog-label mt-2 text-[15px] font-medium text-black/75">
                  Keep exploring HRTech trends, insights and innovations.
                </p>
              </div>
              <Link href="/blog/" className="blog-btn blog-btn-blue shrink-0">
                VIEW ALL BLOGS
                <ArrowRightIcon />
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3 lg:gap-8">
              {related.map((item, index) => (
                <BlogCard key={item.slug} post={item} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Mobile CTA (desktop has it in the sidebar) */}
      <div className="px-5 pt-14 sm:px-6 lg:hidden">
        <div className="mx-auto max-w-[560px]">
          <SidebarCta />
        </div>
      </div>

      <BlogCta />
      <BackToTop trigger=".blog-page > section" />
    </main>
  );
}

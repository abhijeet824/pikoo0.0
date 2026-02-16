import Link from "next/link";
import { Metadata } from "next";

import BlogListClient from "@/components/BlogListClient"; // New client component
import Header from "@/components/AgentComponents/Header";
import Footer from "@/components/AgentComponents/NewFooter";

export const metadata: Metadata = {
  title: "All Blog Posts | pikoo AI",
  description:
    "Explore our latest blog posts covering various topics. Stay updated with insightful articles and tips.",
  keywords: ["blog", "posts", "articles", "pikoo ai", "news"],
  alternates: {
    canonical: "https://pikoo.ai/blog",
  },
  openGraph: {
    title: "All Blog Posts | pikoo AI",
    description: "Explore our latest blog posts covering various topics.",
    url: "https://pikoo.ai/blog",
    type: "website",
    images: [
      {
        url: "https://pikoo.ai/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Blog Posts",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "All Blog Posts | pikoo AI",
    description: "Explore our latest blog posts covering various topics.",
    images: ["https://pikoo.ai/og-image.jpg"],
  },
};

// --- Helpers (same as before) --------------------------------------------
function decodeHtmlEntities(str: string): string {
  if (!str) return "";
  return str
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(parseInt(dec, 10)))
    .replace(/&#x([\da-fA-F]+);/g, (_, hex) =>
      String.fromCharCode(parseInt(hex, 16))
    )
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ");
}

function stripHtml(html: string): string {
  if (!html) return "";
  const withoutTags = html.replace(/<[^>]+>/g, "");
  return decodeHtmlEntities(withoutTags);
}

function createExcerpt(html: string, maxLength = 160): string {
  const clean = stripHtml(html).trim();
  if (clean.length <= maxLength) return clean;
  return clean.slice(0, maxLength).trimEnd() + "…";
}

// --- Server Component ----------------------------------------------------
export default async function PostsPage() {
  const res = await fetch(
    `https://blogs.pikoo.ai/wp-json/wp/v2/posts?_embed&per_page=50`,
    { next: { revalidate: 60 } }
  );

  const rawPosts = await res.json();

  // Pre-process posts on server (title, excerpt, image, categories, etc.)
  const posts = Array.isArray(rawPosts)
    ? rawPosts.map((post: any) => {
        const title = stripHtml(post?.title?.rendered || "") || "Untitled Post";
        const excerpt = createExcerpt(post?.excerpt?.rendered || "");
        const date = post?.date
          ? new Date(post.date).toLocaleDateString("en-IN", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })
          : "";

        const featuredImage =
          post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
          post._embedded?.["wp:featuredmedia"]?.[0]?.media_details?.sizes?.large
            ?.source_url ||
          null;

        const imageAlt =
          post._embedded?.["wp:featuredmedia"]?.[0]?.alt_text ||
          post._embedded?.["wp:featuredmedia"]?.[0]?.title?.rendered ||
          title;

        // Extract categories (names only)
        const categories =
          post._embedded?.["wp:term"]?.[0]?.map((term: any) => term.name) || [];

        return {
          id: post.id,
          slug: post.slug,
          title,
          excerpt,
          date,
          featuredImage,
          imageAlt,
          categories,
        };
      })
    : [];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-50 text-slate-900 pt-24 pb-16">
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Header (static, server-rendered) */}
          <header className="relative isolate overflow-hidden bg-linear-to-br from-indigo-50 via-white to-purple-50 py-16 sm:py-24 lg:py-32 rounded-3xl -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 mb-16">
            <div className="absolute inset-0 -z-10">
              <div className="absolute inset-y-0 left-0 w-1/2 bg-linear-to-r from-indigo-100/50 to-transparent" />
              <div className="absolute inset-y-0 right-0 w-1/2 bg-linear-to-l from-purple-100/50 to-transparent" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-indigo-300/20 rounded-full blur-3xl -z-10" />
            </div>

            <div className="max-w-5xl mx-auto text-center">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/80 backdrop-blur-sm border border-indigo-200 px-5 py-2 text-sm font-medium uppercase tracking-wider text-indigo-700 shadow-lg mb-8">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
                </span>
                Pikoo AI Blog
              </p>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 animate-linear-x">
                All Posts
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                Explore insights, product updates, and stories from the{" "}
                <span className="font-semibold text-indigo-600">Pikoo AI</span>{" "}
                team.
              </p>
            </div>
          </header>

          {/* Interactive Part - Client Component */}
          <BlogListClient initialPosts={posts} />
        </section>
      </main>
      <Footer />
    </>
  );
}

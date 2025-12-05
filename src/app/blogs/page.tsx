"use client"

import Link from "next/link";
import { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// export const metadata: Metadata = {
//   title: "All Blog Posts | Chaotix AI",
//   description:
//     "Explore our latest blog posts covering various topics. Stay updated with insightful articles and tips.",
//   keywords: ["blog", "posts", "articles", "chaotix ai", "news"],
//   alternates: {
//     canonical: "https://chaotix.ai/blogs",
//   },
//   openGraph: {
//     title: "All Blog Posts | Chaotix AI",
//     description: "Explore our latest blog posts covering various topics.",
//     url: "https://chaotix.ai/blogs",
//     type: "website",
//     images: [
//       {
//         url: "https://chaotix.ai/og-image.jpg",
//         width: 1200,
//         height: 630,
//         alt: "Blog Posts",
//       },
//     ],
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "All Blog Posts | Chaotix AI",
//     description: "Explore our latest blog posts covering various topics.",
//     images: ["https://chaotix.ai/og-image.jpg"],
//   },
// };

// --- Helpers ------------------------------------------------------------

function decodeHtmlEntities(str: string): string {
  if (!str) return "";

  return (
    str
      // numeric decimal entities: &#8220;
      .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(parseInt(dec, 10)))
      // numeric hex entities: &#x201C;
      .replace(/&#x([\da-fA-F]+);/g, (_, hex) =>
        String.fromCharCode(parseInt(hex, 16))
      )
      // common named entities
      .replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&nbsp;/g, " ")
  );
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

// --- Page ---------------------------------------------------------------

export default async function PostsPage() {
  const res = await fetch(
    `https://blogs.pikoo.ai/wp-json/wp/v2/posts?_embed=wp:featuredmedia`,
    {
      next: { revalidate: 60 },
    }
  );

  const data = await res.json();

  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-50 text-slate-900 pt-24 pb-16">
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page header */}
          <header className="relative isolate overflow-hidden bg-linear-to-br from-indigo-50 via-white to-purple-50 py-16 sm:py-24 lg:py-32 rounded-3xl -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 mb-16">
            {/* Background decoration */}
            <div className="absolute inset-0 -z-10">
              <div className="absolute inset-y-0 left-0 w-1/2 bg-linear-to-r from-indigo-100/50 to-transparent" />
              <div className="absolute inset-y-0 right-0 w-1/2 bg-linear-to-l from-purple-100/50 to-transparent" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-indigo-300/20 rounded-full blur-3xl -z-10" />
            </div>

            <div className="max-w-5xl mx-auto text-center">
              {/* Badge */}
              <p className="inline-flex items-center gap-2 rounded-full bg-white/80 backdrop-blur-sm border border-indigo-200 px-5 py-2 text-sm font-medium uppercase tracking-wider text-indigo-700 shadow-lg mb-8">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
                </span>
                Pikoo AI Blog
              </p>

              {/* Main Heading */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 animate-linear-x">
                All Posts
              </h1>

              {/* Subheading */}
              <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                Explore insights, product updates, and stories from the{" "}
                <span className="font-semibold text-indigo-600">
                  Pikoo AI
                </span>{" "}
                team.
              </p>

              {/* Search Bar */}
              <div className="mt-10 max-w-2xl mx-auto">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search posts..."
                    className="w-full rounded-2xl border border-slate-200 bg-white/90 backdrop-blur-md py-4 pl-14 pr-6 text-base shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-500/30 focus:border-indigo-400 transition-all duration-300 placeholder-slate-400"
                    onChange={(e) => {
                      // Optional: Add live search filtering here later
                      console.log("Search:", e.target.value);
                    }}
                  />
                  <svg
                    className="absolute left-5 top-1/2 -translate-y-1/2 h-6 w-6 text-slate-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
              </div>

              {/* Category Tags (Optional - you can fetch real categories later) */}
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                {[
                  "All Posts",
                  "AI",
                  "Updates",
                  "Tutorials",
                  "News",
                  "Behind the Scenes",
                ].map((tag, i) => (
                  <button
                    key={i}
                    className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                      i === 0
                        ? "bg-indigo-600 text-white border-indigo-600 shadow-md"
                        : "bg-white/80 backdrop-blur border-slate-300 text-slate-700 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-700"
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </header>

          {/* Posts grid */}
          {Array.isArray(data) && data.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:gap-10">
              {data.map((post: any) => {
                const title =
                  stripHtml(post?.title?.rendered || "") || "Untitled Post";
                const excerpt = createExcerpt(post?.excerpt?.rendered || "");
                const date = post?.date
                  ? new Date(post.date).toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })
                  : "";

                // Featured image URL
                const featuredImage =
                  post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
                  post._embedded?.["wp:featuredmedia"]?.[0]?.media_details
                    ?.sizes?.large?.source_url ||
                  null;

                const imageAlt =
                  post._embedded?.["wp:featuredmedia"]?.[0]?.alt_text ||
                  post._embedded?.["wp:featuredmedia"]?.[0]?.title?.rendered ||
                  title;

                return (
                  <article
                    key={post.id}
                    className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                  >
                    <Link
                      href={`/blogs/${post.slug}`}
                      prefetch={true}
                      className="block"
                    >
                      {/* Featured Image */}
                      {featuredImage ? (
                        <div className="aspect-w-16 aspect-h-9 relative overflow-hidden bg-slate-100">
                          <img
                            src={featuredImage}
                            alt={imageAlt}
                            className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                      ) : (
                        <div className="bg-linear-to-br from-indigo-100 to-purple-100 h-48 flex items-center justify-center">
                          <span className="text-slate-400 text-lg font-medium">
                            Pikoo AI
                          </span>
                        </div>
                      )}

                      {/* Card Content */}
                      <div className="flex flex-col flex-1 p-6">
                        <div className="flex items-center justify-between mb-3">
                          <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium uppercase tracking-wider text-indigo-700">
                            Article
                          </span>
                          {date && (
                            <time className="text-xs text-slate-500">
                              {date}
                            </time>
                          )}
                        </div>

                        <h2 className="text-xl font-semibold text-slate-900 group-hover:text-indigo-600 line-clamp-2 transition-colors duration-200 mt-1">
                          {title}
                        </h2>

                        <p className="mt-3 text-sm text-slate-600 line-clamp-3 flex-1">
                          {excerpt || "No description available yet."}
                        </p>

                        <div className="mt-5 inline-flex items-center text-sm font-semibold text-indigo-600">
                          <span>Read more</span>
                          <span className="ml-2 transition-transform duration-200 group-hover:translate-x-2">
                            →
                          </span>
                        </div>
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mt-16 text-center">
              <div className="inline-flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-10 py-16 shadow-sm">
                <p className="text-lg font-medium text-slate-700">
                  No posts published yet.
                </p>
                <p className="mt-3 text-sm text-slate-500 max-w-md">
                  Check back soon for fresh stories, updates, and insights from
                  the Pikoo AI team.
                </p>
              </div>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}

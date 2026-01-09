"use client";

import Link from "next/link";
import { useState, useMemo } from "react";

type Post = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  featuredImage: string | null;
  imageAlt: string;
  categories: string[];
};

export default function BlogListClient({ initialPosts }: { initialPosts: Post[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("All Posts");

  // Get unique categories + "All Posts"
  const allTags = useMemo(() => {
    const tags = new Set<string>(["All Posts"]);
    initialPosts.forEach((post) => post.categories.forEach((cat) => tags.add(cat)));
    return Array.from(tags);
  }, [initialPosts]);

  // Filter posts
  const filteredPosts = useMemo(() => {
    return initialPosts.filter((post) => {
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesTag =
        selectedTag === "All Posts" || post.categories.includes(selectedTag);

      return matchesSearch && matchesTag;
    });
  }, [initialPosts, searchQuery, selectedTag]);

  return (
    <>
      {/* Search Bar */}
      <div className="max-w-2xl mx-auto mb-10">
        <div className="relative">
          <input
            type="text"
            placeholder="Search posts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-white/90 backdrop-blur-md py-4 pl-14 pr-6 text-base shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-500/30 focus:border-indigo-400 transition-all duration-300 placeholder-slate-400"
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

      {/* Category Tags */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
              selectedTag === tag
                ? "bg-indigo-600 text-white border-indigo-600 shadow-md"
                : "bg-white/80 backdrop-blur border-slate-300 text-slate-700 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-700"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Posts Grid */}
      {filteredPosts.length > 0 ? (
        <div className="grid gap-8 md:grid-cols-2 lg:gap-10">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <Link href={`/blog/${post.slug}`} prefetch={true} className="block">
                {post.featuredImage ? (
                  <div className="aspect-w-16 aspect-h-12 relative overflow-hidden bg-slate-100">
                    <img
                      src={post.featuredImage}
                      alt={post.imageAlt}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                ) : (
                  <div className="bg-linear-to-br from-indigo-100 to-purple-100 h-48 flex items-center justify-center">
                    <span className="text-slate-400 text-lg font-medium">Pikoo AI</span>
                  </div>
                )}

                <div className="flex flex-col flex-1 p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium uppercase tracking-wider text-indigo-700">
                      Article
                    </span>
                    {post.date && (
                      <time className="text-xs text-slate-500">{post.date}</time>
                    )}
                  </div>

                  <h2 className="text-xl font-semibold text-slate-900 group-hover:text-indigo-600 line-clamp-2 transition-colors duration-200 mt-1">
                    {post.title}
                  </h2>

                  <p className="mt-3 text-sm text-slate-600 line-clamp-3 flex-1">
                    {post.excerpt || "No description available yet."}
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
          ))}
        </div>
      ) : (
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-10 py-16 shadow-sm">
            <p className="text-lg font-medium text-slate-700">No posts found.</p>
            <p className="mt-3 text-sm text-slate-500 max-w-md">
              Try adjusting your search or category filter.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
// app/blogs/[slug]/page.tsx
import Footer from "@/app/components/Footer";
import Header from "@/app/components/header";
import { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const res = await fetch(`https://blogs.qrksee.com/wp-json/wp/v2/posts?_fields=slug`, {
    next: { revalidate: 3600 },
  });
  const posts = await res.json();
  return posts.map((post: { slug: string }) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);
  if (!post) return { title: "Post Not Found" };

  const yoast = post.yoast_head_json;
  const featuredMedia = post._embedded?.["wp:featuredmedia"]?.[0];

  const ogImage = yoast.og_image?.[0] || featuredMedia;

  return {
    title: yoast.title,
    description: yoast.description,

    robots: {
      index: yoast.robots.index === "index",
      follow: yoast.robots.follow === "follow",
    },

    alternates: { canonical: yoast.canonical || post.link },

    openGraph: {
      title: yoast.og_title || yoast.title,
      description: yoast.og_description || yoast.description,
      url: post.link,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.modified,
      images: ogImage
        ? [
            {
              url: ogImage.url,
              width: ogImage.width || 1200,
              height: ogImage.height || 630,
              alt: ogImage.alt || post.title.rendered,
            },
          ]
        : undefined,
    },

    twitter: {
      card: "summary_large_image",
      title: yoast.twitter_title || yoast.title,
      description: yoast.twitter_description || yoast.description,
      images: ogImage?.url,
    },
  };
}

// Reusable helper — fetches post only once
async function getPostBySlug(slug: string) {
  const res = await fetch(
    `https://blogs.qrksee.com/wp-json/wp/v2/posts?slug=${slug}&_embed`,
    { next: { revalidate: 3600 } }
  );

  if (!res.ok) return null;
  const posts = await res.json();
  return posts[0] || null;
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);

  if (!post) notFound();

  // Clean internal IPs from content
  const contentHtml = post.content.rendered.replace(
    /http:\/\/(13\.204\.16\.124|13\.235\.23\.113)/g,
    "https://blogs.qrksee.com"
  );

  const featuredMedia = post._embedded?.["wp:featuredmedia"]?.[0];
  const featuredImage = featuredMedia?.source_url || null;
  const imageAlt = featuredMedia?.alt_text || featuredMedia?.title?.rendered || post.title.rendered;

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 text-gray-900 pt-24 pb-16">
        <article className="max-w-4xl mx-auto px-6 lg:px-8 text-black">
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              {post.title.rendered}
            </h1>

            {featuredImage && (
              <div className="relative mt-10 w-full h-96 md:h-[500px] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src={featuredImage}
                  alt={imageAlt}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 1200px"
                />
              </div>
            )}
          </header>

          <div
            className="prose prose-lg max-w-none text-black prose-headings:font-semibold prose-a:text-indigo-600 hover:prose-a:underline prose-img:rounded-xl prose-blockquote:border-l-indigo-500 prose-blockquote:bg-indigo-50"
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          />
        </article>
      </main>
      <Footer />
    </>
  );
}
// app/blog/[slug]/page.tsx   ← Make sure folder is "blog", not "blogs"

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const res = await fetch(
    `https://blogs.pikoo.ai/wp-json/wp/v2/posts?_fields=slug`,
    {
      next: { revalidate: 3600 },
    }
  );
  const posts = await res.json();
  console.log(`Generating static params for ${posts.length} posts.`);
  return posts.map((post: { slug: string }) => ({ slug: post.slug }));
}

async function getPostBySlug(slug: string) {
  const res = await fetch(
    `https://blogs.pikoo.ai/wp-json/wp/v2/posts?slug=${slug}&_embed`,
    { next: { revalidate: 3600 } }
  );
  if (!res.ok) return null;
  const posts = await res.json();
  return posts[0] || null;
}

// Critical Fix #1: Await params!
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>; // params is a Promise now
}): Promise<Metadata> {
  const { slug } = await params; // ← You MUST await it
  const post = await getPostBySlug(slug);

  if (!post) return { title: "Post Not Found" };

  const yoast = post.yoast_head_json;
  const featuredMedia = post._embedded?.["wp:featuredmedia"]?.[0];

  const ogImage = yoast?.og_image?.[0] || featuredMedia;

  return {
    title: yoast?.title || post.title.rendered,
    description: yoast?.description,
    // ... rest of metadata
    openGraph: {
      title: yoast?.og_title || yoast?.title || post.title.rendered,
      description: yoast?.og_description || yoast?.description,
      url: post.link,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.modified,
      images: ogImage
        ? [
            {
              url: ogImage.url || featuredMedia?.source_url,
              width: ogImage.width || 1200,
              height: ogImage.height || 630,
              alt: ogImage.alt || post.title.rendered,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: yoast?.twitter_title || yoast?.title || post.title.rendered,
      description: yoast?.twitter_description || yoast?.description,
      images: ogImage?.url || featuredMedia?.source_url || undefined,
    },
  };
}

// Critical Fix #2: Await params in the page too!
export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>; // This is now a Promise
}) {
  const { slug } = await params; // ← THIS IS THE KEY FIX
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  const contentHtml = post.content.rendered.replace(
    /http:\/\/(3\.110\.252\.159)/g,
    "https://blogs.pikoo.ai"
  );

  const featuredMedia = post._embedded?.["wp:featuredmedia"]?.[0];
  const featuredImage = featuredMedia?.source_url || null;
  const imageAlt =
    featuredMedia?.alt_text ||
    featuredMedia?.title?.rendered ||
    post.title.rendered;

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
            className="prose prose-lg max-w-none text-black 
             prose-headings:font-bold 
             prose-h1:text-4xl prose-h1:mb-8 prose-h1:mt-12
             prose-h2:text-3xl prose-h2:mb-6 prose-h2:mt-10
             prose-h3:text-2xl prose-h3:mb-4 prose-h3:mt-8
             prose-a:text-indigo-600 hover:prose-a:underline 
             prose-img:rounded-xl prose-blockquote:border-l-indigo-500 prose-blockquote:bg-indigo-50"
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          />
        </article>
      </main>
      <Footer />
    </>
  );
}

// app/blog/[slug]/page.tsx 

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";          // ← Add this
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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) return { title: "Post Not Found" };

  const yoast = post.yoast_head_json;
  const featuredMedia = post._embedded?.["wp:featuredmedia"]?.[0];
  const ogImage = yoast?.og_image?.[0] || featuredMedia;

  return {
    title: yoast?.title || post.title.rendered,
    description: yoast?.description,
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

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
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

  // Breadcrumb JSON-LD Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.pikoo.ai",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "blog",
        item: "https://www.pikoo.ai/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title.rendered.replace(/&amp;/g, "&"), // Clean HTML entities
        item: `https://www.pikoo.ai/blog/${slug}`,
      },
    ],
  };

  return (
    <>
      {/* JSON-LD Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Header />

      {/* Visual Breadcrumbs */}
      <nav className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 py-4">
          <ol className="flex items-center space-x-2 text-sm text-gray-600">
            <li>
              <Link href="/" className="hover:text-indigo-600 transition">
                Home
              </Link>
            </li>
            <li className="flex items-center">
              <span className="mx-2">/</span>
              <Link href="/blog" className="hover:text-indigo-600 transition">
                Blog
              </Link>
            </li>
            <li className="flex items-center">
              <span className="mx-2">/</span>
              <span className="text-gray-900 font-medium truncate max-w-md">
                {post.title.rendered.replace(/&amp;/g, "&")}
              </span>
            </li>
          </ol>
        </div>
      </nav>

      <main className="min-h-screen bg-gray-50 text-gray-900 pt-8 pb-16">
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
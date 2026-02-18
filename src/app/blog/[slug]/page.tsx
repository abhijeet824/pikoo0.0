// app/blog/[slug]/page.tsx

import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Home } from "lucide-react"; // Import for consistent icons
import {
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaTiktok,
  FaFacebookF,
} from "react-icons/fa";
import Header from "@/components/SharedComponents/Header";
import Footer from "@/components/SharedComponents/Footer";

export async function generateStaticParams() {
  const res = await fetch(
    `https://blogs.pikoo.ai/wp-json/wp/v2/posts?_fields=slug`,
    {
      next: { revalidate: 3600 },
    }
  );
  const posts = await res.json();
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
    alternates: {
      canonical: `https://www.pikoo.ai/blog/${slug}`,
    },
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
        name: "Blog",
        item: "https://www.pikoo.ai/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title.rendered.replace(/&amp;/g, "&"),
        item: `https://www.pikoo.ai/blog/${slug}`,
      },
    ],
  };

  const AUTHOR_DATA = {
    name: "Pikoo AI Team",
    role: "AI Research & Content Team",
    bio: "We are a passionate team of AI researchers, developers, and content creators dedicated to making AI accessible and practical for everyone. With years of experience in machine learning, natural language processing, and software engineering, we share insights from the forefront of AI innovation.",
    image: "/images/author-pikoo-team.jpg", // Add your author image here
    social: {
      twitter: "https://twitter.com/pikoo_ai",
      linkedin: "https://linkedin.com/company/pikoo-ai",
    },
  };

  const SOCIAL_LINKS = [
    { Icon: FaInstagram, url: "https://www.instagram.com/pikoo.ai" },
    { Icon: FaTwitter, url: "https://x.com/PikooAi" },
    { Icon: FaYoutube, url: "https://www.youtube.com/@PikooAI" },
    { Icon: FaTiktok, url: "https://www.tiktok.com/@pikooai?lang=en" },
    { Icon: FaFacebookF, url: "https://www.facebook.com/pikooai" },
  ];

  return (
    <>
      {/* <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      /> */}

      <Header />

      {/* Main Container with pt-32 to clear the fixed header */}
      <main className="min-h-screen bg-white text-slate-900 pt-32 pb-16">
        <article className="max-w-4xl mx-auto px-6 lg:px-8">
          {/* Visual Breadcrumbs - Now safely below header inside main */}
          <nav
            className="flex items-center gap-2 text-sm text-slate-500 mb-8"
            aria-label="Breadcrumb"
          >
            <Link
              href="/"
              className="hover:text-[#155dfc] transition-colors flex items-center gap-1"
            >
              <Home size={14} /> Home
            </Link>
            <ChevronRight size={14} className="text-slate-300" />
            <Link
              href="/blog"
              className="hover:text-[#155dfc] transition-colors"
            >
              Blog
            </Link>
            <ChevronRight size={14} className="text-slate-300" />
            <span className="font-medium text-[#155dfc] truncate max-w-[200px] md:max-w-md">
              {post.title.rendered.replace(/&amp;/g, "&")}
            </span>
          </nav>

          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-tight tracking-tighter">
              {post.title.rendered}
            </h1>

            <div className="flex items-center gap-4 mt-6 text-sm text-slate-500 font-medium">
              <span className="bg-blue-50 text-[#155dfc] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                Pikoo AI Blog
              </span>
              <span>•</span>
              <time>
                {new Date(post.date).toLocaleDateString("en-IN", {
                  dateStyle: "medium",
                })}
              </time>
            </div>

            {featuredImage && (
              <div className="relative mt-10 w-full h-96 md:h-[550px] rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-100">
                <Image src={featuredImage} alt={imageAlt} fill priority />
              </div>
            )}
          </header>

          {/* Article Body */}
          <div
            className="prose prose-lg max-w-none text-slate-800 
             prose-headings:text-slate-900 prose-headings:font-black prose-headings:tracking-tight
             prose-h1:text-4xl prose-h1:mb-8 prose-h1:mt-12
             prose-h2:text-3xl prose-h2:mb-6 prose-h2:mt-10
             prose-h3:text-2xl prose-h3:mb-4 prose-h3:mt-8
             prose-p:leading-relaxed prose-p:text-slate-600
             prose-a:!text-blue-600 prose-a:underline prose-a:!font-normal hover:prose-a:!text-blue-800
             prose-img:rounded-4xl prose-img:shadow-lg
             prose-blockquote:border-l-[#155dfc] prose-blockquote:bg-blue-50/50 prose-blockquote:rounded-r-2xl prose-blockquote:py-2 prose-blockquote:px-6
             prose-strong:text-slate-900"
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          />
        </article>
        <section className="mt-24 pt-20 border-t border-slate-200">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-start gap-6">
              <div className="shrink-0">
                <div className="w-20 h-20 rounded-2xl overflow-hidden ring-2 ring-slate-200 bg-linear-to-br from-blue-50 to-indigo-50">
                  <Image
                    src="/logo.png"
                    alt={AUTHOR_DATA.name}
                    width={80}
                    height={80}
                  
                  />
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-2xl font-black text-slate-900 mb-2">
                  {AUTHOR_DATA.name}
                </h3>
                <p className="text-slate-600 text-sm font-medium mb-4">
                  {AUTHOR_DATA.role}
                </p>
                <p className="text-slate-600 leading-relaxed mb-6">
                  {AUTHOR_DATA.bio}
                </p>

                <div className="flex items-center gap-3">
                  {SOCIAL_LINKS.map(({ Icon, url }, i) => (
                    <a
                      key={i}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white hover:text-[#155dfc] transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                      aria-label="Social Link"
                    >
                      <Icon size={18} color="black" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
import type { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Your existing static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: 'https://www.pikoo.ai',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: 'https://www.pikoo.ai/about-us',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.8,
    },
    {
      url: 'https://www.pikoo.ai/blog',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: 'https://www.pikoo.ai/ai-game-generator',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: 'https://www.pikoo.ai/ai-video-game-generator',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: 'https://www.pikoo.ai/privacy-policy',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.8,
    },
    {
      url: 'https://www.pikoo.ai/terms-and-services',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.8,
    },
    {
      url: 'https://www.pikoo.ai/csae',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.8,
    },
  ];

  // Fetch blog posts dynamically from WP API (same as your generateStaticParams)
  const res = await fetch(
    `https://blogs.pikoo.ai/wp-json/wp/v2/posts?_fields=slug,modified&per_page=50`,
    { next: { revalidate: 3600 } } // Cache for 1 hour; adjust as needed
  );
  const posts = await res.json();

  // Generate sitemap entries for each blog post
  const blogPosts: MetadataRoute.Sitemap = Array.isArray(posts)
    ? posts.map((post: { slug: string; modified: string }) => ({
        url: `https://www.pikoo.ai/blog/${post.slug}`,
        lastModified: new Date(post.modified), // Use WP modified date for accuracy
        changeFrequency: 'weekly', // Or 'monthly' if updates are less frequent
        priority: 0.7, // Slightly lower than main pages; adjust based on importance
      }))
    : [];

  // Combine static pages + blog posts
  return [...staticPages, ...blogPosts];
}
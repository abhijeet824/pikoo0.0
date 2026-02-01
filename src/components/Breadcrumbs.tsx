'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs() {
  const pathname = usePathname();

  if (pathname === '/' || pathname === '') {
    return null;
  }

  const pathSegments = pathname.split('/').filter(Boolean);

  const crumbs = pathSegments.map((segment, index) => {
    const href = '/' + pathSegments.slice(0, index + 1).join('/');
    let label = segment
      .replace(/-/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());

    // Your special cases
    if (segment === 'ai-game-generator') label = 'AI Game Generator';
    if (segment === 'ai-video-game-generator') label = 'AI Video Game Generator';
    if (segment === 'privacy-policy') label = 'Privacy Policy';
    if (segment === 'terms-and-services') label = 'Terms & Services';
    if (segment === 'about-us') label = 'About Us';
    if (segment === 'blog') label = 'Blog';

    return { href, label };
  });

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.pikoo.ai",
      },
      ...crumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: crumb.label,
        item: `https://www.pikoo.ai${crumb.href}`,
      })),
    ],
  };

  return (
    <div className="w-full bg-white flex items- justify-center">
      <nav
        aria-label="Breadcrumb"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-sm text-gray-600"
      >
        <Link
          href="/"
          className="hover:text-blue-600 flex items-center gap-1 transition-colors"
        >
          <Home size={14} /> Home
        </Link>

        {crumbs.map((crumb, index) => (
          <span key={index} className="flex items-center gap-2">
            <ChevronRight size={14} className="text-gray-400" />
            {index === crumbs.length - 1 ? (
              <span className="font-medium text-gray-900 truncate max-w-[180px] sm:max-w-60 md:max-w-md">
                {crumb.label}
              </span>
            ) : (
              <Link
                href={crumb.href}
                className="hover:text-blue-600 transition-colors"
              >
                {crumb.label}
              </Link>
            )}
          </span>
        ))}
      </nav>

      {/* Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </div>
  );
}
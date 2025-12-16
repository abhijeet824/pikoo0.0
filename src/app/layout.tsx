import type { Metadata } from "next";
import { Martian_Mono } from "next/font/google";
import Script from "next/script";

import "./globals.css";

const martianMono = Martian_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.pikoo.ai"), // Important: Set your base URL here
  alternates: {
    canonical: "./", // This adds <link rel="canonical" href="current-page-url" /> on every page
  },
  title: "Make Your Own AI Game Generated From Text for Free with Pikoo.ai",
  description:
    "Create your own game for free with Pikoo.ai. Turn text into playable games instantly using our powerful AI game generator. No coding required — it’s easy, fast, and fun.",
  // Add other metadata if needed
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Pikoo.ai",
  url: "https://www.pikoo.ai",
  logo: "https://www.pikoo.ai/logo.png", // Replace with your actual logo URL if available
  sameAs: [
    // Add your social profiles here, e.g.:
    "https://www.instagram.com/pikoo.ai",
    "https://x.com/PikooAi",
    "https://www.youtube.com/@PikooAI",
    "https://www.tiktok.com/@pikooai?lang=en",
    "https://www.facebook.com/pikooai",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Organization Schema (JSON-LD) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />

        <script type="text/javascript">
          {`
              (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "umbsxcsybv");
          `}
        </script>

        {/* Google tag (gtag.js) */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-C8GJWDXE2X"
        />
        <Script id="google-analytics">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-C8GJWDXE2X');
          `}
        </Script>

        <meta
          name="google-site-verification"
          content="VZ8ok6y_UZ43XmfsaJmlj921bjtD1WLr1pZumg0ybhQ"
        />
      </head>

      <body className={martianMono.className}>{children}</body>
    </html>
  );
}

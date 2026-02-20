import type { Metadata } from "next";
import { Inter, Martian_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import AuthInitializer from "@/components/AuthInitializer";
import MixpanelInitializer from "@/components/MixpanelInitializer"; // ✅ Add this import

import FloatingGenerateButton from "@/components/FloatingButton";
import Breadcrumbs from "@/components/Breadcrumbs";

const martianMono = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.pikoo.ai"),
  alternates: {
    canonical: "./",
  },
  title: "Make Your Own AI Game Generated From Text for Free with Pikoo.ai",
  description:
    "Create your own game for free with Pikoo.ai. Turn text into playable games instantly using our powerful AI game generator. No coding required — it's easy, fast, and fun.",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Pikoo.ai",
  url: "https://www.pikoo.ai",
  logo: "https://www.pikoo.ai/logo.png",
  sameAs: [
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

      <body className={martianMono.className}>
        {/* Initialize Firebase auth listener */}
        <AuthInitializer />
        
        {/* ✅ Initialize Mixpanel with autocapture */}
        <MixpanelInitializer />
        
        {children}
      
        <Script
          src="https://cdn.platform.openai.com/deployments/chatkit/chatkit.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
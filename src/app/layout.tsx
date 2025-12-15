import type { Metadata } from "next";
import { Martian_Mono } from "next/font/google";
import Script from "next/script";      // ✅ add this
import "./globals.css";
import Head from 'next/head'

const martianMono = Martian_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Make Your Own AI Game Generated From Text for Free with Pikoo.ai",
  description: "Create your own game for free with Pikoo.ai. Turn text into playable games instantly using our powerful AI game generator. No coding required — it’s easy, fast, and fun.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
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

      <body className={martianMono.className}>
        {children}
      </body>
    </html>
  );
}


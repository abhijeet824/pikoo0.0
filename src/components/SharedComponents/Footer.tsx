"use client";

import Link from "next/link";
import {
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaTiktok,
  FaFacebookF
} from "react-icons/fa";

const SIDEBAR_WIDTH = 205;
const SIDEBAR_OUTER_PX = 8;
const SIDEBAR_ITEM_PX = 10;
const ALIGN_LEFT = SIDEBAR_OUTER_PX + SIDEBAR_ITEM_PX;
const ALIGN_RIGHT = ALIGN_LEFT;

const SOCIAL_LINKS = [
  { Icon: FaInstagram, url: "https://www.instagram.com/pikoo.ai" },
  // { Icon: FaTwitter, url: "https://x.com/PikooAi" },
  { Icon: FaYoutube, url: "https://www.youtube.com/@PikooAI" },
  { Icon: FaTiktok, url: "https://www.tiktok.com/@pikooai?lang=en" },
  { Icon: FaFacebookF, url: "https://www.facebook.com/pikooai" },
];

export default function Footer() {
  return (
    <footer className="w-full border-t border-neutral-200 bg-white">
      {/* Desktop Layout */}
      <div
        className="hidden lg:grid items-center h-20"
        style={{ gridTemplateColumns: `${SIDEBAR_WIDTH}px 1fr` }}
      >
        {/* Left */}
        <div className="flex items-center">
          <div style={{ paddingLeft: ALIGN_LEFT }}>
            <Link href="/" className="text-black text-2xl font-bold">
              Pikoo
            </Link>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center justify-end">
          <div
            className="flex items-center gap-10"
            style={{ paddingRight: ALIGN_RIGHT }}
          >
            {/* Links */}
            <div className="flex items-center gap-8">
              <Link
                href="/blog"
                className="text-black text-base font-medium hover:opacity-70 transition"
              >
                Blog
              </Link>
              <Link
                href="/explore"
                className="text-black text-base font-medium hover:opacity-70 transition"
              >
                Explore
              </Link>
              <Link
                href="/"
                className="text-black text-base font-medium hover:opacity-70 transition"
              >
                Contact
              </Link>
               <Link href="/privacy-policy" className="text-black font-medium">
            Privacy Policy
          </Link>
          <Link href="/terms-and-services" className="text-black font-medium">
            Terms of Service
          </Link>
              
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4">
              {SOCIAL_LINKS.map(({ Icon, url }, index) => (
                <a
                  key={index}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-10 h-10 flex items-center justify-center
                             rounded-lg
                             border border-black
                             hover:bg-black
                             transition-all duration-200"
                >
                  <Icon
                    size={18}
                    className="text-black group-hover:text-white transition-colors duration-200"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="lg:hidden px-4 py-8 flex flex-col gap-6">
        <Link href="/" className="text-black text-xl font-bold">
          Pikoo
        </Link>

        <div className="flex flex-col gap-3">
          <Link href="/explore" className="text-black font-medium">
            Explore
          </Link>
          <Link href="/blog" className="text-black font-medium">
            Blog
          </Link>
          <Link href="" className="text-black font-medium">
            Contact
          </Link>
           <Link href="/privacy-policy" className="text-black font-medium">
            Privacy Policy
          </Link>
          <Link href="/terms-and-services" className="text-black font-medium">
            Terms of Service
          </Link>
          
          
        </div>

        <div className="flex flex-wrap gap-3">
          {SOCIAL_LINKS.map(({ Icon, url }, index) => (
            <a
              key={index}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-10 h-10 flex items-center justify-center
                         rounded-lg
                         border border-black
                         hover:bg-black
                         transition-all duration-200"
            >
              <Icon
                size={18}
                className="text-black group-hover:text-white transition-colors duration-200"
              />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

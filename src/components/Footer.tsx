import React from "react";
import Image from "next/image";
import {
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaTiktok,
  FaFacebookF,
} from "react-icons/fa";
const Footer = () => {
  return (
    <>
      {/* Final CTA / Footer Section */}
      <section className="pt-14 lg:pb-18 bg-blue-500 w-full text-white">
        <div className="max-w-11/12 mx-auto px-6 sm:px-8 lg:px-10">
          <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-8 lg:gap-0">
            <div className="text-center lg:text-left">
              <h2 className="text-3xl sm:text-5xl lg:text-8xl leading-tight">
                Let the <br />
                creativity begin!
              </h2>
              <p className="mt-4">
                Get the app and start building your AI game generator
                masterpiece today.
              </p>
            </div>

            <div className="flex justify-center">
              <Image
                src="/fig7.png"
                width={527}
                height={748}
                alt="Mobile man"
                className="w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[527px] h-auto"
              />
            </div>
          </div>

          <hr className="mt-10 border-white/40" />

           <div className="">
              <nav className="md:hidden flex items-center justify-center  space-x-12 pt-6 ">
                {[
                  {
                    Icon: FaInstagram,
                    url: "https://www.instagram.com/pikoo.ai",
                  },
                  { Icon: FaTwitter, url: "https://x.com/PikooAi" },
                  { Icon: FaYoutube, url: "https://www.youtube.com/@PikooAI" },
                  {
                    Icon: FaTiktok,
                    url: "https://www.tiktok.com/@pikooai?lang=en",
                  },
                  {
                    Icon: FaFacebookF,
                    url: "https://www.facebook.com/pikooai",
                  },
                ].map(({ Icon, url }, i) => (
                  <a
                    key={i}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-gray-300 transition transform hover:scale-110"
                  >
                    <Icon size={26} />
                  </a>
                ))}
              </nav>
            </div>

          <div className="flex flex-col lg:flex-row items-center justify-between w-full mt-10 sm:mt-14 gap-6 lg:gap-0">
            <div className="flex justify-center lg:justify-start">
              <Image
                src="/logowhite.png"
                width={97}
                height={748}
                alt="Pikoo logo white"
                className="w-[90px] h-auto"
              />
            </div>

            <div>
              <nav className="hidden md:flex items-center space-x-10">
                {[
                  { label: "Features", href: "/#features" },
                  { label: "What Pikoo can do", href: "/#what-pikoo-can-do" },
                  { label: "FAQs", href: "/#faqs" },
                  { label: "Blog", href: "/blog" },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="text-white hover:text-gray-200 font-medium transition"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="">
              <nav className="hidden md:flex items-center  space-x-12 ">
                {[
                  {
                    Icon: FaInstagram,
                    url: "https://www.instagram.com/pikoo.ai",
                  },
                  { Icon: FaTwitter, url: "https://x.com/PikooAi" },
                  { Icon: FaYoutube, url: "https://www.youtube.com/@PikooAI" },
                  {
                    Icon: FaTiktok,
                    url: "https://www.tiktok.com/@pikooai?lang=en",
                  },
                  {
                    Icon: FaFacebookF,
                    url: "https://www.facebook.com/pikooai",
                  },
                ].map(({ Icon, url }, i) => (
                  <a
                    key={i}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-gray-300 transition transform hover:scale-110"
                  >
                    <Icon size={26} />
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Footer;

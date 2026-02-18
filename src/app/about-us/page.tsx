// src/app/about-us/page.tsx
import Image from "next/image";

import type { Metadata } from "next";
import Header from "@/components/SharedComponents/Header";
import Footer from "@/components/SharedComponents/Footer";

export const metadata: Metadata = {
  title: "About us - pikoo.ai",
  description:
    "pikoo.ai combines creativity and AI innovation to transform how games are made. Explore our journey and commitment to empowering creators worldwide.",
  openGraph: {
    type: "website",
    url: "https://pikoo.ai/about-us",
    title: "About us - pikoo.ai",
    description:
      "pikoo.ai combines creativity and AI innovation to transform how games are made. Explore our journey and commitment to empowering creators worldwide.",
    images: [
      {
        url: "https://pikoo.ai/og-image-about-us.jpg",
        width: 1200,
        height: 630,
        alt: "About us - pikoo.ai",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "About us - pikoo.ai",
    description:
      "pikoo.ai combines creativity and AI innovation to transform how games are made. Explore our journey and commitment to empowering creators worldwide.",
    images: ["https://pikoo.ai/twitter-image-aboutus.jpg"],
  },
  alternates: {
    canonical: "https://pikoo.ai/about-us",
  },
};

const AboutUsPage = () => {
  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <section className="bg-white overflow-hidden">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="w-full md:w-3/5 px-6 py-12 md:px-18 md:py-0">
            <h1 className="text-5xl md:text-7xl lg:text-9xl text-black font-medium leading-tight">
              Create Games Instantly With AI
            </h1>
            <p className="text-base text-black max-w-sm mt-8 md:mt-16">
              Turn your ideas into playable games — and add your friends as
              characters using Pikoo AI’s magic.
            </p>
          </div>
          <div className="w-full md:w-2/5">
            <Image
              src="/about-header.png"
              alt="About Us Hero"
              width={764}
              height={1028}
              className="w-full h-auto object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-white px-6 py-16 md:px-18 md:py-32">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="text-black w-full md:w-1/2">
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-medium">About Pikoo</h2>
            <p className="text-base max-w-2xl mt-6 md:mt-10">
              Pikoo is based on a simple idea: anyone should be able to take a
              wild idea and create a playable game in seconds. No coding, no
              tools, and no “I’ll learn this someday.” Just type, tap, play. At
              Pikoo, we believe that game development should not be like doing
              your homework, but more like hanging out.
            </p>
          </div>
          <div className="w-full md:w-1/2 flex items-center justify-center md:justify-end">
            <Image
              src="/about-retro-lovers.png"
              alt="About Us Mission"
              width={850}
              height={576}
              className="w-full max-w-[850px] h-auto"
            />
          </div>
        </div>
      </section>

      {/* Mission Section (Reversed on Desktop) */}
      <section className="bg-white px-6 py-16 md:px-18 md:py-32">
        <div className="flex flex-col md:flex-row-reverse items-center justify-between gap-12">
          <div className="text-black w-full md:w-1/2 flex items-center justify-start md:justify-center">
            <div>
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-medium">Our Mission</h2>
              <p className="text-base max-w-2xl mt-6 md:mt-10">
                To make game development as enjoyable and straightforward as
                sending a message.
              </p>
            </div>
          </div>
          <div className="w-full md:w-1/2 flex items-center justify-center">
            <Image
              src="/about-splash.png"
              alt="About Us Mission"
              width={428}
              height={450}
              className="w-2/3 md:w-[428px] h-auto"
            />
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="bg-white px-6 py-16 md:px-18 md:py-32">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="text-black w-full md:w-1/2 flex items-center justify-start md:justify-center">
            <div>
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-medium">Our Vision</h2>
              <p className="text-base max-w-2xl mt-6 md:mt-10">
                To create a world in which everyone, not just the studio can
                create the games we play, share, and enjoy. Pikoo marks the
                beginning of the next creative internet, one game at a time.
              </p>
            </div>
          </div>
          <div className="w-full md:w-1/2 flex items-center justify-center">
            <Image
              src="/about-plant.png"
              alt="About Us Vision"
              width={428}
              height={450}
              className="w-2/3 md:w-[428px] h-auto"
            />
          </div>
        </div>
      </section>
      
      <Footer />
    </>
  );
};

export default AboutUsPage;
// src/app/about-us/page.tsx
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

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
        url: "https://pikoo.ai/og-image-about-us.jpg", // Update with a specific image if available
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
    images: ["https://pikoo.ai/twitter-image-aboutus.jpg"], // Update with a specific image if available
  },
  alternates: {
    canonical: "https://pikoo.ai/about-us",
  },
};

const AboutUsPage = () => {
  return (
    <>
      <Header />
      <section className="bg-white">
        <div className="flex items-center justify-between">
          <div className="w-3/5 h-full px-18">
            <h1 className="text-9xl text-black font-medium">
              Create Games Instantly With AI
            </h1>
            <p className="text-base text-black max-w-sm mt-16">
              Turn your ideas into playable games — and add your friends as
              characters using Pikoo AI’s magic.
            </p>
          </div>
          <div className="w-2/5 h-full">
            <Image
              src="/about-header.png"
              alt="About Us Hero"
              width={764}
              height={1028}
              className="w-[764px] h-[1028px]"
            />
          </div>
        </div>
      </section>
      <section className="bg-white px-18 py-32">
        <div className="flex items-center justify-between">
          <div className="text-black w-1/2">
            <h2 className="text-8xl font-medium">About Pikoo</h2>
            <p className="text-base max-w-2xl mt-10">
              Pikoo is based on a simple idea: anyone should be able to take a
              wild idea and create a playable game in seconds. No coding, no
              tools, and no “I’ll learn this someday.” Just type, tap, play. At
              Pikoo, we believe that game development should not be like doing
              your homework, but more like hanging out. You can create games,
              add goofy characters, amp up the levels, and share with your
              friends. We’re focused on creating a place that 100% has the vibe.
            </p>
          </div>
          <div className="w-1/2 flex items-center justify-end">
            <Image
              src="/about-retro-lovers.png"
              alt="About Us Mission"
              width={850}
              height={576}
              className="w-[850px] h-[576px]"
            />
          </div>
        </div>
      </section>
      <section className="bg-white px-18 py-32">
        <div className="flex flex-row-reverse items-center justify-between">
          <div className="text-black w-1/2 flex items-center justify-center">
            <div>
              <h2 className="text-8xl font-medium">Our Mission</h2>
              <p className="text-base max-w-2xl mt-10">
                To make game development as enjoyable and straightforward as
                sending a message.
              </p>
            </div>
          </div>
          <div className="w-1/2 flex items-center justify-center">
            <Image
              src="/about-splash.png"
              alt="About Us Mission"
              width={428}
              height={450}
              className="w-[428px] h-[450px]"
            />
          </div>
        </div>
      </section>
      <section className="bg-white px-18 py-32">
        <div className="flex  items-center justify-between">
          <div className="text-black w-1/2 flex items-center justify-center">
            <div>
              <h2 className="text-8xl font-medium">Our Vision</h2>
              <p className="text-base max-w-2xl mt-10">
                To create a world in which everyone, not just the studio can
                create the games we play, share, and enjoy.  Pikoo marks the
                beginning of the next creative internet, one game at a time.
              </p>
            </div>
          </div>
          <div className="w-1/2 flex items-center justify-center">
            <Image
              src="/about-plant.png"
              alt="About Us Vision"
              width={428}
              height={450}
              className="w-[428px] h-[450px]"
            />
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default AboutUsPage;

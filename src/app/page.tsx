"use client";

import Header from "@/components/Header";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Header />

      <section className="relative min-h-screen bg-white overflow-hidden">
        {/* Image layer – centered, behind content */}
        <div className="hidden lg:flex absolute inset-0 items-start justify-center pointer-events-none pt-30">
          <Image
            src="/hero-image-tall.png"
            alt="Pikoo AI"
            width={764}
            height={1028}
            className="w-[764px] h-auto"
          />
        </div>

        {/* Hero Section */}
        <div className="relative max-w-11/12 mx-auto px-8 pt-36 lg:pt-[345px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left: Headline */}
            <div className="lg:col-span-9 relative z-10">
              <div className="max-w-6xl">
                <h1 className="text-7xl sm:text-6xl lg:text-[100px]  leading-36  text-black font-medium ">
                  Create Games
                  <br />
                  With Your
                  <br />
                  Friends in
                  <br />
                  Seconds
                </h1>

                <p className="mt-28 text-md lg:text-lg text-black/80 font-medium leading-relaxed max-w-sm">
                  Turn your wild ideas into real playable games. Add your
                  friends as characters using Pikoo AI’s magic.
                </p>
              </div>
            </div>

            {/* Right: Stats + card */}
            <div className="lg:col-span-3 flex flex-col justify-end space-y-20 relative z-10">
              <div className="flex items-center gap-5">
                <p className="text-sm flex font-martian-mono text-black/60 uppercase tracking-wider">
                  <span className="text-6xl font-bold">20K+</span>{" "}
                  <span> creators already building</span>
                </p>
              </div>

              <Image
                src="/heroimg1.png"
                width={400}
                height={300}
                alt="Create games with friends"
              />

              <div>
                <h3 className="text-3xl text-black font-martian-mono">
                  In addition to fast game creation
                </h3>
                <p className="text-sm text-black/60 mt-3">
                  Pikoo empowers anyone to customize worlds, add characters, and
                  create unique stories. No coding, no rules — just creativity
                  turned into a real game.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 lg:py-48 bg-white">
        <div className="max-w-11/12 mx-auto px-8 lg:px-16">
          <h2 className="text-center text-5xl lg:text-7xl  tracking-tighter mb-24 lg:mb-32 font-martian-mono text-black">
            Creating with Pikoo is easy
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-24">
            {/* Left Column */}
            <div className="space-y-16 text-center">
              <div className="flex flex-col items-start justify-start">
                <Image
                  src="/feature1.png"
                  width={230}
                  height={268}
                  alt="Describe your game"
                  className=""
                />
                <h3 className="mt-8 text-3xl lg:text-4xl text-black font-martian-mono text-left font-bold">
                  Describe Your Game
                </h3>
                <p className="mt-4 text-lg text-black/70 text-left">
                  Type any idea you want — from “a ghost chasing my friends in
                  school” to “a racing game on Mars.” Pikoo turns your text into
                  a real playable game.
                </p>
              </div>
              <div className="flex flex-col items-start justify-start">
                <Image
                  src="/feature3.png"
                  width={230}
                  height={268}
                  alt="Describe your game"
                  className=""
                />
                <h3 className="mt-8 text-3xl lg:text-4xl text-black font-martian-mono text-left font-bold">
                  Add Your Friends as Characters
                </h3>
                <p className="mt-4 text-lg text-black/70 text-left">
                  Upload photos of your friends and Pikoo instantly converts
                  them into funny, cute, or heroic game avatars.{" "}
                </p>
              </div>
            </div>

            {/* Center Big Message */}
            <div className="flex flex-col items-center justify-center text-center lg:scale-110">
              <Image
                src="/feature5.png"
                alt="Plus Icon"
                width={527}
                height={748}
                className="mb-8"
              />
            </div>

            {/* Right Column */}
            <div className="space-y-16 text-center flex-col justify-between">
              <div className="flex flex-col items-start justify-between">
                <Image
                  src="/feature2.png"
                  width={230}
                  height={268}
                  alt="Describe your game"
                  className=""
                />
                <h3 className="mt-8 text-3xl lg:text-4xl text-black font-martian-mono text-left font-bold">
                  Edit & Personalize
                </h3>
                <p className="mt-4 text-lg text-black/70 text-left">
                  Move objects, change levels, tweak characters, add power-ups —
                  no coding needed.Make the game truly yours.
                </p>
              </div>
              <div className="flex flex-col items-start justify-end pt-24">
                <Image
                  src="/feature4.png"
                  width={230}
                  height={268}
                  alt="Describe your game"
                  className=""
                />
                <h3 className="mt-8 text-3xl lg:text-4xl text-black font-martian-mono text-left font-bold">
                  Share the Game{" "}
                </h3>
                <p className="mt-4 text-lg text-black/70 text-left">
                  Send your game to your group chat, challenge your squad, and
                  see who scores the highest. More plays = more creator credits
                  for you!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-32 lg:pb-48 bg-white w-full h-full">
        <div className="max-w-11/12 mx-auto px-8 lg:px-16">
          <h2 className="text-center text-5xl lg:text-7xl leading-24 mb-18 lg:mb-20  text-black font-medium">
            What You Can Make <br /> With Pikoo
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-24">
            {/* Left Column */}
            <div className="space-y-2 flex flex-col items-end justify-end w-full h-full">
              <div className="flex flex-col items-end justify-end w-full">
                <Image
                  src="/fig2.png"
                  width={200}
                  height={200}
                  alt="Describe your game"
                />
              </div>

              <div className="flex flex-col items-end justify-end w-full">
                <Image
                  src="/fig3.png"
                  width={422}
                  height={422}
                  alt="Describe your game"
                />
              </div>
            </div>

            {/* Center Big Message */}
            <div className="flex flex-col items-center justify-between text-center lg:scale-110 text-black">
              <div className="pt-40">
                <h2 className="text-4xl font-medium pb-10">Adventure Games</h2>
                <p className="text-center ">
                  Create a story, add your friends as characters, and explore a
                  world generated from your ideas.
                </p>
                <div className="flex items-center justify-center  my-8">
                  <Image
                    src="/arrows.png"
                    width={100}
                    height={100}
                    alt="Describe your game"
                    className=""
                  />
                </div>

                <div className="hidden md:flex items-center justify-center space-x-4">
                  <button>
                    <Image
                      src="/downloadand.png"
                      alt="Install"
                      width={226}
                      height={60}
                      className="w-[]"
                    />
                  </button>
                  <button>
                    <Image
                      src="/downloadios.png"
                      alt="Install"
                      width={226}
                      height={60}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-16 text-center flex-col justify-between">
              <div className="flex flex-col items-start justify-between">
                <Image
                  src="/fig4.png"
                  width={422}
                  height={670}
                  alt="Describe your game"
                  className=""
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32  bg-white w-full h-full text-black">
        <div>
          <div className="flex items-center justify-center ">
            <div>
              <Image
                src="/fig5.png"
                width={200}
                height={200}
                alt="Describe your game"
                className="mr-2"
              />
            </div>
            <div>
              <h2 className="text-black text-7xl text-center font-medium leading-24">
                Frequently asked <br /> questions
              </h2>
            </div>
          </div>
          <div className="flex items-center justify-around mt-14">
            <div className="space-y-6 flex flex-col items-start justify-start ">
              <hr className="text-gray-400" />
              <div className="flex items-center justify-center space-x-2">
                <span>01:</span>
                <p>How does Pikoo create a game from text?</p>
              </div>
              <hr className="text-gray-400" />
              <div className="flex items-center justify-center space-x-2">
                <span>02:</span>
                <p> Can I add my friends into the game?</p>
              </div>
              <hr className="text-gray-400" />
              <div className="flex items-center justify-center space-x-2">
                <span>03:</span>
                <p>Do I need coding or game experience?</p>
              </div>
              <hr className="text-gray-400" />
              <div className="flex items-center justify-center space-x-2">
                <span>04:</span>
                <p> Can I edit the game Pikoo creates?</p>
              </div>
            </div>
            <div>
              <Image
                src="/fig6.png"
                width={527}
                height={748}
                alt="Describe your game"
                className=""
              />
            </div>
          </div>
        </div>
      </section>

      <section className=" pt-14 pb-18 bg-blue-500 w-full  text-white  ">
        <div className="flex items-center justify-between px-10">
          <div>
            <h1 className="text-8xl">
              Let the <br />
              creativity begin!
            </h1>
          </div>
          <div>
            <Image
              src="/fig7.png"
              width={527}
              height={748}
              alt="Describe your game"
              className=""
            />
          </div>
        </div>
        <hr />
        <div className="flex items-center justify-between w-full mt-14 px-48">
          <div>
            <Image
              src="/logowhite.png"
              width={97}
              height={748}
              alt="Describe your game"
              className=""
            />
          </div>
          <div>
            <nav className="hidden md:flex  items-center space-x-10">
              {["Features", "What Pikoo can do", "FAQs"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-white hover:text-gray-900 font-medium transition"
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>
      
    </>
  );
}

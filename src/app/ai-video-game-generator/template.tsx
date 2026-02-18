
import Link from "next/link";
import Head from "next/head"; // ← Add this import
import React from "react";
import Header from "@/components/SharedComponents/Header";
import Footer from "@/components/SharedComponents/Footer";

export default function PikooPage() {
  return (
    <>
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "Can you create your own video game in 5 minutes?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "While the initial core game loop is delivered in minutes, the time required depends on the complexity of your vision. Our text-to-game AI engine interprets your prompt and builds a complete, playable video game in minutes.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How do I create my own video game with Pikoo?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "The process is simple and can be done in three easy steps:\\u003col\\u003e\\u003cli\\u003eDescribe your vision by typing your idea.\\u003c/li\\u003e\\u003cli\\u003eAdd your personal touch by customizing assets.\\u003c/li\\u003e\\u003cli\\u003eEdit, play, and share your final product.\\u003c/li\\u003e\\u003c/ol\\u003e",
                  },
                },
                {
                  "@type": "Question",
                  name: "Can I make a video game with AI without any coding or game creation experience?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "\\u003cstrong\\u003eAbsolutely!\\u003c/strong\\u003e Pikoo is designed to be a no-code, game generating AI tool. You only need to type your idea. This core principle ensures our platform is accessible to everyone.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Can AI create a game and edit it for me?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. While the initial creation is done via our text to game tool, you have complete control to modify it in the app with the same procedure. You can change assets, level layouts, and game variables in the editor.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Can I create my own game for free?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes! You can absolutely make your own game for free with the help of in-app credits. This free tier is perfect for students, hobbyists, and anyone eager to test the power of the AI video game creator.",
                  },
                },
              ],
            }).replace(/</g, "\\u003c"), // Extra safety layer (recommended by Next.js docs)
          }}
        />
      </Head>
      <Header />
      <main className=" bg-white text-black py-10">
        <section className="max-w-4xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold mb-4">
            Create & Play with AI Video Game Creator by Pikoo
          </h1>

          <p className="text-lg mb-8 text-justify">
            Pikoo is the most accessible AI video game creation tool available,
            empowering anyone to be a game developer with absolutely no coding
            experience. Our cutting-edge video game creator harnesses the power
            of AI to bring your ideas into existence.  Whether you are a
            seasoned designer or a complete beginner, Pikoo provides the
            platform to turn fleeting thoughts into playable realities.
          </p>

          <h2 className="text-3xl font-bold mb-4 cursor-pointer">
            Stop Coding. Start Creating.
          </h2>

          <p className="text-lg mb-8 text-justify">
            The days of wrestling with complicated code languages, frustrating
            engine setups, and spending months on a basic prototype are over. 
            Pikoo lets you skip the tedious steps of traditional game
            development. Turn your ‘Voila’ idea into a playable game in minutes
            with our video game maker - it's 100% free forever.
          </p>
          <Link href="/ai-game-creator">
            <button className="px-8 py-4 text-lg font-semibold border border-black mb-12">
              Start Creating
            </button>
          </Link>
          <h2 className="text-3xl font-bold mb-6">The Pikoo Advantage</h2>

          <p className="text-lg mb-8">
            Pikoo is designed to demolish the barriers to create games. How?
          </p>

          <ul className="list-disc pl-8 space-y-4 mb-12 text-lg text-justify">
            <li>
              <strong>No Coding Required</strong>
              <br />
              Pikoo is designed to be a no-code, game generating AI tool. You
              only need to type your idea. This means your creative energy can
              be spent on concept, story, and fun, not syntax errors.
            </li>
            <li>
              <strong>Easy & Accessible </strong>
              <br />
              We are dedicated to empowering anyone to become a game developer,
              regardless of their technical background or artistic skill level.
            </li>
            <li>
              <strong>Fully Free of Cost</strong>
              <br />
              Accessibility means affordability. You can absolutely make your
              own game for free with the help of in-app credits. This allows you
              to experiment, learn, and create without financial commitment.
            </li>
            <li>
              <strong>Rapid Prototyping</strong>
              <br />
              Instead of taking weeks to build a basic level, our AI video game
              generator delivers a fully functional, core game loop in minutes,
              allowing for immediate testing and iteration.
            </li>
          </ul>

          <h2 className="text-3xl font-bold mb-6">
            AI Video Game Maker: From Text to Play in Three Steps
          </h2>

          <p className="text-lg mb-8 text-justify">
            The core magic of Pikoo lies in its intuitive workflow. It is the
            fastest path from imagination to gameplay. All you have to do is
            follow three steps to create the game of your dreams.
          </p>

          <div className="space-y-8 mb-12">
            <div>
              <h3 className="text-2xl font-bold mb-2">
                Step 1: Describe Your Vision
              </h3>
              <p className="text-lg text-justify">
                This is where your journey begins. Simply type any idea you can
                imagine. Do you want a retro space shooter? A dark fantasy
                role-playing game? A cute, pixel-art platformer? Describe your
                vision, genre, art style, and core mechanics. Our text-to-game
                AI engine immediately interprets your prompt and builds a
                complete, playable video game in minutes. The AI handles all the
                coding and design for you. This unprecedented capability turns
                Pikoo into the ultimate AI video game maker.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-2">
                Step 2: Add Your Personal Touch
              </h3>
              <p className="text-lg text-justify">
                While the AI video game generator establishes the foundation,
                you take on the hat of the artist perfecting their masterpiece.
                Use the tool to make your game truly unique. Inject personality
                and custom assets that define your game's flavor. For instance,
                you can upload photos of your friends, and our generator will
                convert them into funny, cute, or heroic in-game avatars. This
                level of personalization ensures your AI generated game is
                instantly recognizable and deeply personal.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-2">
                Step 3: Edit, Play & Share
              </h3>
              <p className="text-lg text-justify">
                The resulting AI generated game is fully customizable within our
                intuitive editor. This is where you become the director. Tweak
                levels, move objects, and add power-ups - all without writing a
                single line of code. When you're ready, publishing and sharing
                your creation to friends and the community is instant, letting
                you get feedback and build your player base right away.
              </p>
            </div>
          </div>

          <h2 className="text-3xl font-bold mb-6">
            Frequently Asked Questions
          </h2>

          <p className="text-lg mb-8 text-justify">
            We understand you may have questions about this powerful new
            approach to video game creation.
          </p>

          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-lg">
                Q: Can you create your own video game in 5 minutes?
              </h3>
              <p className="text-lg text-justify">
                A: While the initial core game loop is delivered in minutes, the
                time required depends on the complexity of your vision. Our
                text-to-game AI engine interprets your prompt and builds a
                complete, playable video game in minutes.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-lg">
                Q: How do I create my own video game with Pikoo?
              </h3>
              <p className="text-lg">
                A: The process is simple and can be done in three easy steps: 
              </p>
              <ol className="list-decimal pl-8 mt-2 space-y-1 text-lg">
                <li>Describe your vision by typing your idea.</li>
                <li>Add your personal touch by customizing assets.</li>
                <li>Edit, play, and share your final product.</li>
              </ol>
            </div>

            <div>
              <h3 className="font-bold text-lg">
                Q: Can I make a video game with AI without any coding or game
                creation experience?
              </h3>
              <p className="text-lg text-justify">
                A: Absolutely not! Pikoo is designed to be a no-code, game
                generating AI tool. You only need to type your idea. This core
                principle ensures our platform is accessible to everyone.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-lg">
                Q: Can AI create a game and edit it for me? 
              </h3>
              <p className="text-lg text-justify">
                A: Yes. While the initial creation is done via our text to game
                tool, you have complete control to modify it in the app with the
                same procedure. You can change assets, level layouts, and game
                variables in the editor.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-lg">
                Q: Can I create my own game for free?
              </h3>
              <p className="text-lg text-justify">
                A: Yes! You can absolutely make your own game for free with the
                help of in-app credits. This free tier is perfect for students,
                hobbyists, and anyone eager to test the power of the AI video
                game creator.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

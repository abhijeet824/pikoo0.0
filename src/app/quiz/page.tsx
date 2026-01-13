import Header from "@/components/Header";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Interactive Learning - pikoo.ai",
  description: "Watch and play interactive AI-powered quizzes.",
};

const LEARNING_SESSIONS = [
  {
    id: 1,
    title: "The Future of AI Gaming",
    description: "Watch the video then test your knowledge in the interactive lab.",
    youtubeId: "LPZh9BOjkQs", // Replace with actual ID
    quizUrl: "https://game.pikoo.ai/04d70964-ab17-46ba-8e3a-8519ec7f71af"
  },
  {
    id: 2,
    title: "Mastering Prompt Engineering",
    description: "Learn how to talk to machines and beat the final boss quiz.",
    youtubeId: "G2fqAlgmoPo",
    quizUrl: "https://game.pikoo.ai/04d70964-ab17-46ba-8e3a-8519ec7f71af"
  }
];

const QuizPage = () => {
  return (
    <div className="bg-white min-h-screen font-sans">
      <Header />

      {/* Hero Header */}
      <section className="px-6 pt-24 pb-12 md:px-18 md:pt-32">
        <h1 className="text-6xl md:text-8xl lg:text-9xl text-black font-medium leading-tight tracking-tighter">
          Watch & <br /> Play.
        </h1>
        <p className="text-lg text-black max-w-md mt-8 opacity-70">
          Master new skills through our interactive video series. Watch the lesson, then jump straight into the game.
        </p>
      </section>

      {/* Dynamic Sections */}
      <main className="pb-32">
        {LEARNING_SESSIONS.map((session, index) => (
          <section key={session.id} className="mb-24 md:mb-40">
            {/* Session Info */}
            <div className="px-6 md:px-18 mb-10">
               <div className="flex items-center gap-4 mb-4">
                  <span className="text-sm font-bold bg-black text-white px-3 py-1 rounded-full">
                    Step 0{index + 1}
                  </span>
                  <h2 className="text-3xl md:text-5xl font-medium text-black">
                    {session.title}
                  </h2>
               </div>
               <p className="text-base text-gray-600 max-w-xl">{session.description}</p>
            </div>

            {/* Content Display: Video & Iframe Wrapper */}
            <div className="px-4 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* YouTube Container */}
              <div className="relative aspect-video w-full bg-black rounded-3xl overflow-hidden shadow-2xl">
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${session.youtubeId}`}
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>

              {/* Quiz Iframe Container */}
              <div className="relative aspect-video w-full bg-gray-100 rounded-3xl overflow-hidden shadow-2xl border-4 border-black">
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src={session.quizUrl}
                  title="Interactive Quiz"
                  allow="autoplay"
                ></iframe>
              </div>

            </div>
          </section>
        ))}
      </main>

      <Footer />
    </div>
  );
};

export default QuizPage;
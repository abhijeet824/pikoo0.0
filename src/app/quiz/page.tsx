import Header from "@/components/Header";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Interactive Learning - pikoo.ai",
  description: "Watch and play interactive AI-powered quizzes.",
};

const PLAYLIST_DETAILS = {
  title: "Mathematical Tools",
  totalLessons: 10,
  difficulty: "Beginner to Intermediate",
  description: "This series is for all the NEET/JEE Aspirants who are just starting out their physics journey or want to revise all the core mathematical tools they need."
};

const LEARNING_SESSIONS = [
  {
    id: 1,
    title: "Trigonometry Physics JEE/NEET",
    description: "Trigonometry is presented as an essential mathematical tool for understanding physics, covering angle definitions, radian conversions, and six trigonometric functions for right-angled triangles", youtubeId: "suUj7ggGdTQ",
    quizUrl: "https://game.pikoo.ai/04d70964-ab17-46ba-8e3a-8519ec7f71af"
  },
  {
    id: 2,
    title: "Mastering Prompt Engineering",
    description: "Learn the 'Chain of Thought' framework. Pay close attention to the syntax examples in the second half of the video to clear the final stage.",
    youtubeId: "0nYHoB7h-1w",
    quizUrl: "https://game.pikoo.ai/04d70964-ab17-46ba-8e3a-8519ec7f71af"
  },
  {
    id: 3,
    title: "Mastering Prompt Engineering",
    description: "Learn the 'Chain of Thought' framework. Pay close attention to the syntax examples in the second half of the video to clear the final stage.",
    youtubeId: "0tR54O3Q4q0",
    quizUrl: "https://game.pikoo.ai/04d70964-ab17-46ba-8e3a-8519ec7f71af"
  },
    {
    id: 4,
    title: "Trigonometry Physics JEE/NEET",
    description: "Trigonometry is presented as an essential mathematical tool for understanding physics, covering angle definitions, radian conversions, and six trigonometric functions for right-angled triangles", 
    youtubeId: "HBqujAA7EnE",
    quizUrl: "https://game.pikoo.ai/04d70964-ab17-46ba-8e3a-8519ec7f71af"
  },
  {
    id: 5,
    title: "Mastering Prompt Engineering",
    description: "Learn the 'Chain of Thought' framework. Pay close attention to the syntax examples in the second half of the video to clear the final stage.",
    youtubeId: "pbhji9qwCEU",
    quizUrl: "https://game.pikoo.ai/04d70964-ab17-46ba-8e3a-8519ec7f71af"
  },
  {
    id: 6,
    title: "Mastering Prompt Engineering",
    description: "Learn the 'Chain of Thought' framework. Pay close attention to the syntax examples in the second half of the video to clear the final stage.",
    youtubeId: "-1QNR2xt0J8",
    quizUrl: "https://game.pikoo.ai/04d70964-ab17-46ba-8e3a-8519ec7f71af"
  },
    {
    id: 7,
    title: "Trigonometry Physics JEE/NEET",
    description: "Trigonometry is presented as an essential mathematical tool for understanding physics, covering angle definitions, radian conversions, and six trigonometric functions for right-angled triangles", 
    youtubeId: "kP-ArqwxfLc",
    quizUrl: "https://game.pikoo.ai/04d70964-ab17-46ba-8e3a-8519ec7f71af"
  }
];

const QuizPage = () => {
  return (
    <div className="bg-[#fafafa] min-h-screen font-sans text-black">
      <Header />

      {/* Hero & Playlist Info */}
      <section className="px-6 pt-24 pb-12 md:px-18 md:pt-32 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8">
            <h1 className="text-6xl md:text-8xl font-medium leading-tight tracking-tighter">
              Watch & <br /> Play.
            </h1>
          </div>
          <div className="lg:col-span-4 pb-2">
            <div className="p-6 bg-white rounded-2xl border border-gray-200 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">Current Playlist</span>
              <h2 className="text-2xl font-bold mt-1">{PLAYLIST_DETAILS.title}</h2>
              <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                {PLAYLIST_DETAILS.description}
              </p>
              <div className="flex gap-4 mt-4 pt-4 border-t border-gray-100">
                <div>
                  <p className="text-[10px] uppercase font-bold text-gray-400">Lessons</p>
                  <p className="text-sm font-semibold">{PLAYLIST_DETAILS.totalLessons} Modules</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-gray-400">Level</p>
                  <p className="text-sm font-semibold">{PLAYLIST_DETAILS.difficulty}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Flow */}
      <main className="pb-32 max-w-5xl mx-auto px-6">
        {LEARNING_SESSIONS.map((session, index) => (
          <section key={session.id} className="mb-32">
            
            {/* Header: Lesson Number & Title */}
            <div className="flex flex-col items-center text-center mb-12">
               <span className="w-12 h-12 flex items-center justify-center rounded-full bg-black text-white font-bold mb-4">
                 {index + 1}
               </span>
               <h2 className="text-3xl md:text-5xl font-medium mb-4">
                 {session.title}
               </h2>
               <p className="text-gray-600 max-w-2xl text-lg leading-relaxed">
                 {session.description}
               </p>
            </div>

            {/* Step 1: Video (Widescreen) */}
            <div className="group relative mb-8">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-[2rem] blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
              <div className="relative aspect-video w-full bg-black rounded-[1.5rem] md:rounded-[2rem] overflow-hidden shadow-2xl">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${session.youtubeId}`}
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-black text-white px-6 py-2 rounded-full text-sm font-bold tracking-wide shadow-xl">
                STEP 1: WATCH LESSON
              </div>
            </div>

            {/* Divider Decor */}
            <div className="flex justify-center py-12">
                <div className="h-20 w-[2px] bg-gradient-to-b from-black to-transparent"></div>
            </div>

            {/* Step 2: Quiz (Portrait Focus) */}
            <div className="flex flex-col items-center">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold">The Knowledge Lab</h3>
                <p className="text-gray-500">Apply what you've learned to unlock the next level.</p>
              </div>

              {/* Quiz Container - Portrait forced for mobile feel */}
              <div className="relative w-full max-w-[450px] aspect-[9/16] bg-white rounded-[2.5rem] overflow-hidden shadow-[0_0_50px_-12px_rgba(0,0,0,0.3)] border-[8px] border-black">
                <iframe
                  className="w-full h-full"
                  src={session.quizUrl}
                  title="Interactive Quiz"
                  allow="autoplay"
                ></iframe>
              </div>
              
              <div className="mt-8 bg-black text-white px-8 py-3 rounded-full text-sm font-bold animate-bounce">
                STEP 2: PLAY QUIZ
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
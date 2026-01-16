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
  description: "Designed for NEET/JEE Aspirants starting their physics journey. Master the core mathematical tools required to solve complex physics problems with ease."
};

const LEARNING_SESSIONS = [
  {
    id: 1,
    title: "Trigonometry",
    description: "An essential tool for understanding vectors and mechanics. Covering angle definitions, radian conversions, and trigonometric functions.",
    youtubeId: "suUj7ggGdTQ",
    quizUrl: "https://game.pikoo.ai/physixacad/l1"
  },
  {
    id: 2,
    title: "Trigonometry",
    description: "Master trigonometric functions for higher angles and essential formulae for JEE and NEET Physics. Learn the ASTC rule for quadrants, how to calculate values beyond 90°, and key identities like double-angle and half-angle formulas.",
    youtubeId: "0nYHoB7h-1w",
    quizUrl: "https://game.pikoo.ai/physixacad/l2"
  },
  {
    id: 3,
    title: "Differentiation",
    description: "Master the five fundamental rules of differentiation for JEE and NEET with Puneet Sir.",
    youtubeId: "0tR54O3Q4q0",
    quizUrl: "https://game.pikoo.ai/physixacad/l3"
  },
  {
    id: 4,
    title: "Differentiation",
    description: "Master the essential differentiation rules for JEE and NEET physics, covering the Sum Rule, Product Rule, and Chain Rule.", 
    youtubeId: "HBqujAA7EnE",
    quizUrl: "https://game.pikoo.ai/physixacad/l4"
  },
  {
    id: 5,
    title: "Integration",
    description: "Master the fundamentals of integration for physics, including the power rule, handling constants, and calculating the area under a curve.",
    youtubeId: "pbhji9qwCEU",
    quizUrl: "https://game.pikoo.ai/physixacad/l5"
  },
  {
    id: 6,
    title: "Integration",
    description: "Learn to solve indefinite and definite integrals and understand their critical role in calculating the area under a curve.",
    youtubeId: "-1QNR2xt0J8",
    quizUrl: "https://game.pikoo.ai/physixacad/l6"
  },
  {
    id: 7,
    title: "Vector Algebra",
    description: "Basics of vector algebra and the differences between scalar and vector quantities.", 
    youtubeId: "kP-ArqwxfLc",
    quizUrl: "https://game.pikoo.ai/physixacad/l7"
  },
  {
    id: 8,
    title: "Vector Algebra",
    description: "Fundamentals of vector algebra, specifically focusing on the triangle and parallelogram laws of vector addition,. It provides a detailed explanation of the resultant formula and includes various practice problems to assist with JEE and NEET preparation.", 
    youtubeId: "OnohGANnyhk",
    quizUrl: "https://game.pikoo.ai/physixacad/l8"
  },
  {
    id: 9,
    title: "Vector Algebra",
    description: "Derivation and application of the vector subtraction formula alongside solved numerical examples designed for competitive exams like JEE and NEET. The video further explores the essential concept of unit vectors.", 
    youtubeId: "mCvHCbEVFqY",
    quizUrl: "https://game.pikoo.ai/physixacad/l9"
  },
   {
    id: 10,
    title: "Vector Algebra",
    description: "Dive into the essentials of Vector Algebra with this comprehensive lesson on the multiplication of vectors. Master the differences between Dot (Scalar) and Cross (Vector) products, learn to calculate unit vector operations, and solve practical physics problems for JEE and NEET.", 
    youtubeId: "ycjjdVdtras",
    quizUrl: "https://game.pikoo.ai/physixacad/l10"
  }
];

const QuizPage = () => {
  return (
    <div className="bg-[#fcfcfc] min-h-screen font-sans antialiased text-black">
      <Header />

      {/* Hero Section */}
      <section className="px-6 pt-32 pb-20 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-baseline gap-8">
          <div>
            <h1 className="text-[14vw] md:text-[100px] font-medium leading-[0.85] tracking-tighter">
              WATCH <span className="text-gray-300 italic">&</span> <br /> PLAY.
            </h1>
            <p className="mt-8 text-[10px] uppercase tracking-[0.4em] font-black text-gray-500">
              Interactive Curriculum / {PLAYLIST_DETAILS.title}
            </p>
          </div>
          
          <div className="max-w-xs border-l border-black/10 pl-8 hidden md:block">
            <p className="text-sm text-gray-500 leading-relaxed font-light">
              {PLAYLIST_DETAILS.description}
            </p>
            <div className="mt-4 flex gap-6 text-[10px] font-bold uppercase tracking-widest text-gray-400">
              <span>{PLAYLIST_DETAILS.totalLessons} Modules</span>
              <span>{PLAYLIST_DETAILS.difficulty}</span>
            </div>
          </div>
        </div>
        <div className="h-[1px] w-full bg-black/5 mt-16" />
      </section>

      {/* Main Content Flow */}
      <main className="pb-40">
        {LEARNING_SESSIONS.map((session, index) => (
          <section key={session.id} className="mb-56 px-4 md:px-0">
            
            {/* Session Intro */}
            <div className="max-w-4xl mx-auto mb-20 px-4">
              <div className="flex flex-col md:flex-row md:items-end gap-8">
                {/* Fixed Visibility Numbers */}
                <div className="flex flex-col leading-none">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 mb-2">Lesson</span>
                    <span className="text-7xl md:text-9xl font-bold text-black/90 tracking-tighter">
                        0{index + 1}
                    </span>
                </div>
                
                <div className="pb-3">
                  <h2 className="text-4xl md:text-6xl font-medium tracking-tight mb-4">
                    {session.title}
                  </h2>
                  <p className="text-gray-500 text-xl leading-relaxed max-w-xl font-light">
                    {session.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Step 1: Video (The Stage) */}
            <div className="max-w-5xl mx-auto mb-24">
              <div className="group relative">
                <div className="absolute -inset-6 bg-white/40 rounded-[3rem] blur-2xl opacity-0 group-hover:opacity-100 transition duration-1000"></div>
                <div className="relative aspect-video w-full bg-black rounded-2xl md:rounded-[2.5rem] overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.25)] border border-white/10">
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${session.youtubeId}`}
                    title="YouTube video player"
                    allowFullScreen
                  ></iframe>
                </div>
                {/* Minimal Label */}
                <div className="mt-10 flex items-center justify-center gap-6">
                  <div className="h-[1px] flex-grow max-w-[100px] bg-black/5" />
                  <span className="text-[10px] uppercase tracking-[0.5em] font-black text-gray-300">Phase 01: The Lecture</span>
                  <div className="h-[1px] flex-grow max-w-[100px] bg-black/5" />
                </div>
              </div>
            </div>

            {/* Aesthetic Divider Line */}
            <div className="flex justify-center mb-24">
              <div className="w-[1px] h-32 bg-gradient-to-b from-black/10 via-black/20 to-transparent" />
            </div>

            {/* Step 2: Quiz (The Portrait Lab) */}
            <div className="flex flex-col items-center">
              <div className="mb-16 text-center px-4">
                <span className="text-[10px] uppercase tracking-[0.5em] font-black text-gray-300">Phase 02: Interactive Practice</span>
                <h3 className="text-3xl md:text-4xl font-medium mt-4 tracking-tight italic">Solve the Challenge</h3>
              </div>

              {/* Portrait Quiz Container */}
              <div className="relative w-full max-w-[420px] aspect-[9/16] bg-white rounded-[4rem] overflow-hidden shadow-[0_60px_120px_-30px_rgba(0,0,0,0.18)] border-[14px] border-white ring-1 ring-black/5">
                <iframe
                  className="w-full h-full"
                  src={session.quizUrl}
                  title="Interactive Quiz"
                ></iframe>
              </div>
              
              {/* Scroll Prompt */}
              <div className="mt-24 group cursor-pointer flex flex-col items-center">
                 <div className="w-16 h-16 rounded-full border border-black/10 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-700">
                    <span className="text-xl group-hover:translate-y-2 transition-transform duration-500">↓</span>
                 </div>
                 <span className="text-[10px] uppercase tracking-[0.4em] mt-6 font-bold text-gray-400 group-hover:text-black transition-colors">Continue Exploration</span>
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
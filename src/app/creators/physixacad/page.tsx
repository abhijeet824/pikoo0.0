
import Image from "next/image";
import type { Metadata } from "next";
import { LEARNING_SESSIONS, PLAYLIST_DETAILS, CREATOR_DETAILS } from "./const";
// Import icons from lucide
import { Instagram, Youtube, Twitter, Linkedin, Globe, ExternalLink } from "lucide-react";
import Header from "@/components/SharedComponents/Header";
import Footer from "@/components/SharedComponents/Footer";

export const metadata: Metadata = {
  title: "Interactive Learning - pikoo.ai",
  description: "Watch and play interactive AI-powered quizzes.",
};

// Helper function to render the correct icon based on the label
const SocialIcon = ({ label }: { label: string }) => {
  const iconProps = { size: 20, strokeWidth: 1.5 };
  switch (label.toLowerCase()) {
    case "instagram": return <Instagram {...iconProps} />;
    case "youtube": return <Youtube {...iconProps} />;
    case "twitter": case "x": return <Twitter {...iconProps} />;
    case "linkedin": return <Linkedin {...iconProps} />;
    case "website": case "portfolio": return <Globe {...iconProps} />;
    default: return <ExternalLink {...iconProps} />;
  }
};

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

      {/* Creator Attribution Section */}
      <section className="px-6 pb-32 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12 p-8 md:p-12 bg-white border border-black/5 rounded-[3rem] shadow-sm">
          
          {/* Creator Logo Container */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-gray-100 rounded-full scale-95 group-hover:scale-105 transition-transform duration-700 opacity-50"></div>
            
            <div className="relative w-32 h-32 md:w-44 md:h-44 rounded-full overflow-hidden border border-black/5 bg-[#fcfcfc]">
              <Image 
                src={CREATOR_DETAILS.logoUrl} 
                alt={CREATOR_DETAILS.name}
                fill
                priority
                sizes="(max-width: 768px) 128px, 176px"
                className="object-cover group-hover:scale-110 transition-transform duration-1000"
              />
            </div>
          </div>

          {/* Creator Info */}
          <div className="flex-1 text-center md:text-left">
            <div className="inline-block px-3 py-1 rounded-full bg-black text-white text-[8px] font-black uppercase tracking-[0.3em] mb-6">
              Content Architect
            </div>
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight mb-6">
              {CREATOR_DETAILS.name}
            </h2>
            <p className="text-gray-500 text-lg md:text-xl leading-relaxed max-w-2xl font-light italic">
              "{CREATOR_DETAILS.bio}"
            </p>
            
            {/* Updated Social Links with Icons */}
            <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-6">
               {CREATOR_DETAILS.socialLinks?.map((link) => (
                 <a 
                  key={link.label}
                  href={link.url} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full border border-black/5 text-gray-400 hover:text-black hover:border-black hover:bg-black/5 transition-all duration-300 group/icon"
                  aria-label={link.label}
                 >
                   <SocialIcon label={link.label} />
                 </a>
               ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Flow */}
      <main className="pb-40">
        {LEARNING_SESSIONS.map((session, index) => (
          <section key={session.id} className="mb-56 px-4 md:px-0">
            
            {/* Session Intro */}
            <div className="max-w-4xl mx-auto mb-20 px-4">
              <div className="flex flex-col md:flex-row md:items-end gap-8">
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

            {/* Step 1: Video */}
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
                <div className="mt-10 flex items-center justify-center gap-6">
                  <div className="h-[1px] flex-grow max-w-[100px] bg-black/5" />
                  <span className="text-[10px] uppercase tracking-[0.5em] font-black text-gray-300">Phase 01: The Lecture</span>
                  <div className="h-[1px] flex-grow max-w-[100px] bg-black/5" />
                </div>
              </div>
            </div>

            <div className="flex justify-center mb-24">
              <div className="w-[1px] h-32 bg-gradient-to-b from-black/10 via-black/20 to-transparent" />
            </div>

            {/* Step 2: Quiz */}
            <div className="flex flex-col items-center">
              <div className="mb-16 text-center px-4">
                <span className="text-[10px] uppercase tracking-[0.5em] font-black text-gray-300">Phase 02: Interactive Practice</span>
                <h3 className="text-3xl md:text-4xl font-medium mt-4 tracking-tight italic">Solve the Challenge</h3>
              </div>

              <div className="relative w-full max-w-[420px] aspect-[9/16] bg-white rounded-[4rem] overflow-hidden shadow-[0_60px_120px_-30px_rgba(0,0,0,0.18)] border-[14px] border-white ring-1 ring-black/5">
                <iframe
                  className="w-full h-full"
                  src={session.quizUrl}
                  title="Interactive Quiz"
                ></iframe>
              </div>
              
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
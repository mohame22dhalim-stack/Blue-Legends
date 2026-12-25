import React from "react";
import Hero from "./Hero";
import AboutSection from "./components/AboutSection";
import JourneyTimeline from "./components/JourneyTimeline";
import LevelQuiz from "./components/LevelQuiz";
import RescueSection from "./components/RescueSection";
import KidsEventSection from "./components/KidsEventSection";
import ReviewsVisitsSection from "./components/ReviewsVisitsSection";
import JoinSection from "./components/JoinSection";
import Footer from "./components/Footer";
import LatestCollection from "./components/LatestCollection";

const Home = ({ selectedProgram, onSelectProgram }) => {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#071D35]">
      {/* Hero Content */}
      <div className="relative z-10">
        <Hero />
      </div>

      {/* Multi-color Corner & Side Ambient Glows */}
      <div className="relative z-10">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {/* Top-left: Cyan */}
          <div className="animate-glow absolute -top-20 -left-32 h-[36rem] w-[36rem] rounded-full bg-cyan-400/35 blur-[135px]" />
          {/* Top-right: Violet */}
          <div className="animate-glow-slow absolute -top-20 -right-32 h-[36rem] w-[36rem] rounded-full bg-violet-500/32 blur-[140px]" />

          {/* Upper-mid left: Fuchsia / Pink */}
          <div className="animate-glow-slow absolute top-[22%] -left-28 h-[32rem] w-[32rem] rounded-full bg-fuchsia-500/28 blur-[140px]" />
          {/* Upper-mid right: Emerald */}
          <div className="animate-glow absolute top-[24%] -right-28 h-[32rem] w-[32rem] rounded-full bg-emerald-400/28 blur-[135px]" />

          {/* Mid-left: Amber / Orange */}
          <div className="animate-glow absolute top-[48%] -left-28 h-[32rem] w-[32rem] rounded-full bg-amber-400/24 blur-[145px]" />
          {/* Mid-right: Sky Blue */}
          <div className="animate-glow-slow absolute top-[50%] -right-28 h-[34rem] w-[34rem] rounded-full bg-sky-400/30 blur-[140px]" />

          {/* Lower-mid left: Indigo / Purple */}
          <div className="animate-glow-slow absolute top-[74%] -left-28 h-[32rem] w-[32rem] rounded-full bg-indigo-500/30 blur-[140px]" />
          {/* Lower-mid right: Rose / Coral */}
          <div className="animate-glow absolute top-[76%] -right-28 h-[32rem] w-[32rem] rounded-full bg-rose-500/26 blur-[140px]" />

          {/* Bottom-left: Teal */}
          <div className="animate-glow absolute -bottom-24 -left-28 h-[34rem] w-[34rem] rounded-full bg-teal-400/32 blur-[135px]" />
          {/* Bottom-right: Fuchsia / Purple */}
          <div className="animate-glow-slow absolute -bottom-24 -right-28 h-[34rem] w-[34rem] rounded-full bg-purple-500/32 blur-[140px]" />
        </div>

        <div className="relative z-10">
          <AboutSection onSelectProgram={onSelectProgram} />
          <JourneyTimeline />
          <LevelQuiz onSelectProgram={onSelectProgram} />
          <RescueSection onSelectProgram={onSelectProgram} />
          <KidsEventSection onSelectProgram={onSelectProgram} />
          <LatestCollection />
          <ReviewsVisitsSection />
          <JoinSection
            selectedProgram={selectedProgram}
            onSelectProgram={onSelectProgram}
          />
          <Footer />
        </div>
      </div>
    </main>
  );
};

export default Home;

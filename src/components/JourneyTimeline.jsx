import { useEffect, useRef, useState } from "react";
import { ACADEMY_TIMELINE } from "../data/academyData";
import Reveal from "./Reveal";

const JourneyTimeline = () => {
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const windowH = window.innerHeight;
      const start = windowH * 0.72;
      const total = rect.height;
      const scrolled = start - rect.top;
      const pct = Math.max(0, Math.min(1, scrolled / total));
      setProgress(pct);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <section id="journey" dir="rtl" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <Reveal className="mb-16 max-w-2xl">
          <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-bold text-cyan-300">
            رحلتنا
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-black tracking-tight text-white">
            من أول خطوة في المية إلى
            <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-400 bg-clip-text text-transparent">
              منصات الأبطال
            </span>
          </h2>
        </Reveal>

        <div ref={containerRef} className="relative pr-10 sm:pr-14">
          {/* Base vertical line on right for RTL */}
          <div className="absolute right-3.5 sm:right-4 top-2 bottom-2 w-[2px] bg-white/10 rounded-full" />

          {/* Glowing scroll-progress line */}
          <div
            className="absolute right-3.5 sm:right-4 top-2 w-[2px] rounded-full bg-gradient-to-b from-cyan-400 via-sky-400 to-violet-500 shadow-[0_0_14px_rgba(34,211,238,0.85)] transition-[height] duration-150 ease-out"
            style={{ height: `calc(${progress * 100}% - 8px)` }}
          />

          <div className="space-y-16 sm:space-y-24">
            {ACADEMY_TIMELINE.map((item, idx) => {
              const threshold = idx / Math.max(1, ACADEMY_TIMELINE.length - 0.35);
              const isLit = progress >= threshold * 0.85;

              return (
                <Reveal key={item.period} delay={idx * 80}>
                  <div className="relative grid gap-6 md:grid-cols-12 md:gap-10 items-start">
                    {/* Circular marker dot */}
                    <div
                      className={`absolute -right-10 sm:-right-14 top-1.5 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border transition-all duration-500 ${isLit
                        ? "border-cyan-300/80 bg-[#0A2544] shadow-[0_0_20px_rgba(34,211,238,0.75)]"
                        : "border-white/20 bg-[#071D35]"
                        }`}
                    >
                      <span
                        className={`h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full transition-all duration-500 ${isLit
                          ? "bg-gradient-to-br from-cyan-300 to-violet-400 scale-110"
                          : "bg-white/30"
                          }`}
                      />
                    </div>

                    {/* Period, title, subtitle */}
                    <div className="md:col-span-4">
                      <div className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                        {item.period}
                      </div>
                      <h3 className="mt-1.5 text-xl sm:text-2xl font-bold text-slate-300">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-lg sm:text-xl font-semibold text-slate-500">
                        {item.subtitle}
                      </p>
                    </div>

                    {/* Description paragraphs */}
                    <div className="md:col-span-8 space-y-4">
                      {item.points.map((point, pIdx) => (
                        <p
                          key={pIdx}
                          className="text-sm sm:text-base leading-relaxed text-slate-300/95"
                        >
                          {point}
                        </p>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default JourneyTimeline;

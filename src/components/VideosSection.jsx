import { useState, useEffect } from "react";
import { Play, X, Eye, Clock, Waves } from "lucide-react";
import { VIDEOS, VIDEO_CATEGORIES } from "../data/academyData";
import Reveal from "./Reveal";

const VideosSection = () => {
  const [category, setCategory] = useState("الكل");
  const [activeVideo, setActiveVideo] = useState(null);

  const filtered =
    category === "الكل" ? VIDEOS : VIDEOS.filter((v) => v.category === category);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="videos" dir="rtl" className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-bold text-cyan-300">
              مكتبة الفيديوهات
            </span>
            <h2 className="mt-4 text-3xl sm:text-5xl font-black text-white">
              لقطات من التمرين و{" "}
              <span className="bg-gradient-to-r from-cyan-300 to-sky-400 bg-clip-text text-transparent">
                تقنيات السباحة
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {VIDEO_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
                  category === cat
                    ? "bg-cyan-400 text-[#071D35] shadow-[0_0_20px_rgba(34,211,238,0.4)]"
                    : "border border-white/15 bg-white/5 text-slate-200 hover:border-cyan-400/40 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((video, i) => (
            <Reveal key={video.id} delay={i * 70}>
              <button
                type="button"
                onClick={() => setActiveVideo(video)}
                className="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] text-right transition duration-300 hover:-translate-y-1.5 hover:border-cyan-400/50 cursor-pointer"
              >
                {/* Thumbnail */}
                <div
                  className={`relative aspect-video w-full overflow-hidden bg-gradient-to-br ${video.gradient} flex items-center justify-center`}
                >
                  <Waves
                    size={90}
                    className="text-white/10 transition-transform duration-700 group-hover:scale-125 group-hover:rotate-6"
                  />
                  <div className="absolute inset-0 bg-black/20 transition group-hover:bg-black/10" />

                  <span className="absolute flex h-14 w-14 items-center justify-center rounded-full bg-cyan-400 text-[#071D35] shadow-[0_0_28px_rgba(34,211,238,0.7)] transition duration-300 group-hover:scale-110">
                    <Play size={22} fill="currentColor" className="mr-0.5" />
                  </span>

                  <span className="absolute top-3 right-3 rounded-full bg-black/60 px-3 py-1 text-[11px] font-bold text-cyan-200 backdrop-blur">
                    {video.category}
                  </span>

                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
                    <Clock size={12} />
                    {video.duration}
                  </span>
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-extrabold text-white group-hover:text-cyan-300 transition">
                    {video.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed flex-1">
                    {video.description}
                  </p>
                  <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                    <Eye size={14} className="text-cyan-400" />
                    {video.views} مشاهدة
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-cyan-400/30 bg-[#0A2240] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <span className="text-[11px] font-bold text-cyan-300">{activeVideo.category}</span>
                <h4 className="text-lg font-black text-white">{activeVideo.title}</h4>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="إغلاق الفيديو"
                className="rounded-full bg-white/10 p-2 text-white hover:bg-cyan-400 hover:text-[#071D35] transition cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>
            <video
              className="aspect-video w-full bg-black"
              src={activeVideo.videoUrl}
              controls
              autoPlay
              playsInline
            />
            <p className="px-6 py-4 text-sm text-slate-200">{activeVideo.description}</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default VideosSection;

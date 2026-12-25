import { useState, useEffect } from "react";
import { Sparkles, Smile, ArrowLeft, X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { KIDS_EVENT_FEATURES, KIDS_EVENT_GALLERY } from "../data/academyData";
import Reveal from "./Reveal";

const KidsEventSection = ({ onSelectProgram }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev + 1) % KIDS_EVENT_GALLERY.length);
      }
      if (e.key === "ArrowRight") {
        setActiveIndex(
          (prev) => (prev - 1 + KIDS_EVENT_GALLERY.length) % KIDS_EVENT_GALLERY.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex]);

  const activePhoto = activeIndex !== null ? KIDS_EVENT_GALLERY[activeIndex] : null;

  return (
    <section id="kids-event" dir="rtl" className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/10 px-4 py-1.5 text-xs font-bold text-amber-300">
              <Sparkles size={14} />
              فعاليات الأطفال واليوم الترفيهي
            </span>
            <h2 className="mt-4 text-3xl sm:text-5xl font-black tracking-tight text-white">
              فعاليات أطفالنا...{" "}
              <span className="bg-gradient-to-r from-amber-300 via-cyan-300 to-sky-400 bg-clip-text text-transparent">
                فرحة، تشجيع، وذكريات في الميه
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-300">
              في Blue Legends بنهتم إن الطفل يحب السباحة من قلبه؛ عشان كده بننظم فعاليات ومسابقات
              ترفيهية بتكسر الخوف وتبني الثقة وسط أجواء آمنة ومبهجة.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              onSelectProgram?.("تعليم السباحة للأطفال");
              document.querySelector("#join")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-300 to-cyan-400 px-7 py-4 text-sm font-black text-[#071D35] shadow-[0_0_28px_rgba(251,191,36,0.3)] transition hover:scale-105 cursor-pointer"
          >
            احجز لطفلك الآن
            <ArrowLeft size={17} className="transition-transform group-hover:-translate-x-1" />
          </button>
        </Reveal>

        {/* 4 Highlight Cards */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {KIDS_EVENT_FEATURES.map((feat, i) => (
            <Reveal key={feat.title} delay={i * 70}>
              <div className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition duration-300 hover:border-amber-300/45 hover:bg-white/[0.07]">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
                  <Smile size={20} />
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-white">{feat.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{feat.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Real Kids Event Gallery (8 large photos) */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {KIDS_EVENT_GALLERY.map((item, i) => (
            <Reveal key={item.id} delay={i * 50}>
              <button
                type="button"
                onClick={() => setActiveIndex(i)}
                className="group relative flex h-96 sm:h-[26rem] w-full flex-col justify-end overflow-hidden rounded-3xl border border-white/10 bg-[#0A2544] text-right transition duration-300 hover:-translate-y-1.5 hover:border-amber-300/60 hover:shadow-[0_16px_44px_rgba(251,191,36,0.16)] cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041223] via-[#041223]/40 to-transparent opacity-90 transition group-hover:opacity-95" />

                <span className="absolute top-4 left-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur transition group-hover:bg-amber-300 group-hover:text-[#071D35]">
                  <ZoomIn size={16} />
                </span>

                <div className="relative z-10 p-5">
                  <h4 className="text-base font-black text-white group-hover:text-amber-300 transition">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-200/90">
                    {item.caption}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-amber-300/30 bg-[#08203B] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <span className="text-xs font-bold text-amber-300">
                  لقطة {activeIndex + 1} من {KIDS_EVENT_GALLERY.length}
                </span>
                <h4 className="text-lg font-black text-white">{activePhoto.title}</h4>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="إغلاق الصورة"
                className="rounded-full bg-white/10 p-2 text-white hover:bg-amber-300 hover:text-[#071D35] transition cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="relative flex items-center justify-center bg-black/70">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="max-h-[70vh] w-full object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (prev) => (prev - 1 + KIDS_EVENT_GALLERY.length) % KIDS_EVENT_GALLERY.length
                  )
                }
                aria-label="الصورة السابقة"
                className="absolute right-3 rounded-full bg-black/60 p-2.5 text-white hover:bg-amber-300 hover:text-[#071D35] transition cursor-pointer"
              >
                <ChevronRight size={22} />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % KIDS_EVENT_GALLERY.length)
                }
                aria-label="الصورة التالية"
                className="absolute left-3 rounded-full bg-black/60 p-2.5 text-white hover:bg-amber-300 hover:text-[#071D35] transition cursor-pointer"
              >
                <ChevronLeft size={22} />
              </button>
            </div>

            <p className="px-6 py-4 text-sm text-slate-200">{activePhoto.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default KidsEventSection;

import { MapPin, Clock, CheckCircle2, Calendar, Star } from "lucide-react";
import { REVIEWS, BRANCHES } from "../data/academyData";
import Reveal from "./Reveal";

const ReviewCard = ({ review }) => (
  <article
    dir="rtl"
    className="w-[300px] sm:w-[340px] shrink-0 rounded-2xl border border-white/10 bg-[#101A33]/85 p-5 text-right backdrop-blur-sm transition duration-300 hover:border-cyan-400/45 hover:bg-[#142242]/95"
  >
    <div className="flex items-center gap-3">
      <div className="min-w-0">
        <div className="truncate text-sm font-bold text-white">{review.name}</div>
        <div className="mt-0.5 flex items-center gap-0.5 text-amber-400">
          {Array.from({ length: review.rating || 5 }).map((_, i) => (
            <Star key={i} size={11} fill="currentColor" />
          ))}
        </div>
      </div>
    </div>

    <p className="mt-4 text-sm leading-relaxed text-slate-200/95">{review.quote}</p>
  </article>
);

const ReviewsVisitsSection = () => {
  const half = Math.ceil(REVIEWS.length / 2);
  const rowOne = REVIEWS.slice(0, half);
  const rowTwo = REVIEWS.slice(half);

  return (
    <section id="reviews" className="relative py-24 overflow-hidden">
      <div dir="rtl" className="max-w-7xl mx-auto px-6">
        <Reveal className="mb-12">
          <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-bold text-cyan-300">
            آراء العملاء
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-black tracking-tight text-white">
            كلام السباحين و{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-sky-400 bg-clip-text text-transparent">
              أولياء الأمور
            </span>
          </h2>
        </Reveal>
      </div>

      {/* Double-row infinite marquee with edge fade (forced LTR track for smooth math) */}
      <div dir="ltr" className="marquee-wrapper marquee-mask relative mx-auto max-w-[1440px] space-y-5">
        <div className="flex w-max gap-5 animate-marquee-left">
          {[...rowOne, ...rowOne].map((review, idx) => (
            <ReviewCard key={`r1-${review.name}-${idx}`} review={review} />
          ))}
        </div>

        <div className="flex w-max gap-5 animate-marquee-right">
          {[...rowTwo, ...rowTwo].map((review, idx) => (
            <ReviewCard key={`r2-${review.name}-${idx}`} review={review} />
          ))}
        </div>
      </div>

      {/* Branches / Visits */}
      <div dir="rtl" className="max-w-7xl mx-auto px-6">
        <Reveal className="mt-24 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-cyan-300">فروعنا</span>
            <h3 className="mt-2 text-2xl sm:text-4xl font-black text-white">
              زورنا في أقرب فرع ليك
            </h3>
          </div>
          <a
            href="#join"
            className="inline-flex items-center gap-2 text-sm font-bold text-cyan-300 hover:text-cyan-200 transition"
          >
            <Calendar size={16} />
            احجز موعد زيارة
          </a>
        </Reveal>

        <div
          className={`mt-10 grid gap-6 ${
            BRANCHES.length === 1 ? "max-w-3xl" : "md:grid-cols-2"
          }`}
        >
          {BRANCHES.map((branch, i) => (
            <Reveal key={branch.name} delay={i * 100}>
              <div className="h-full rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-8 transition duration-300 hover:border-cyan-400/40">
                <h4 className="text-2xl font-black text-white">{branch.name}</h4>
                <div className="mt-4 space-y-2 text-sm text-slate-300">
                  <p className="flex items-center gap-2">
                    <MapPin size={16} className="text-cyan-400 shrink-0" />
                    {branch.address}
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock size={16} className="text-cyan-400 shrink-0" />
                    {branch.hours}
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {branch.features.map((feat) => (
                    <span
                      key={feat}
                      className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold text-cyan-200"
                    >
                      <CheckCircle2 size={13} className="text-cyan-400" />
                      {feat}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsVisitsSection;

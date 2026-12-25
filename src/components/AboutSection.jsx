import {
  CheckCircle2,
  Award,
  ShieldCheck,
  Timer,
  ArrowUpLeft,
  Droplets,
  HeartPulse,
  Dumbbell,
  Waves,
  Sparkles,
} from "lucide-react";
import { PROGRAMS, SERVICES, COACHES } from "../data/academyData";
import Reveal from "./Reveal";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "الأمان أولاً",
    text: "فريق إنقاذ ومدربين معتمدين متواجدين طوال الوقت مع حمامات سباحة دافئة ونظيفة باستمرار.",
  },
  {
    icon: Award,
    title: "تدرّج ومتابعة حقيقية",
    text: "برامج منظمة تناسب مستوى وقدرة كل متدرب مع تقييم مستمر وتقارير تطور دورية.",
  },
  {
    icon: Timer,
    title: "تدريب وتأهيل متخصص",
    text: "دمج بين تعليم السباحة الحديث، العلاج المائي، والفتنس والتغذية لتحقيق أفضل نتيجة.",
  },
];

const serviceIcon = (category) => {
  switch (category) {
    case "علاج مائي":
      return HeartPulse;
    case "فتنس وتغذية":
      return Dumbbell;
    case "سيدات":
      return Sparkles;
    case "سباحة":
      return Waves;
    default:
      return Droplets;
  }
};

const AboutSection = ({ onSelectProgram }) => {
  return (
    <section id="about" dir="rtl" className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Intro */}
        <Reveal className="text-center max-w-3xl mx-auto">
          <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-bold text-cyan-300">
            من نحن
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-black tracking-tight text-white">
            ثقة في الميه،{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-sky-400 bg-clip-text text-transparent">
              وتأهيل بمعايير احترافية
            </span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
            في أكاديمية Blue Legends بنقدّم تجربة متكاملة تشمل تعليم السباحة للرضع والأطفال
            والبالغين، قسم خاص بالسيدات، العلاج المائي والتأهيل، والفتنس والتغذية — بإشراف نخبة من
            الكباتن المعتمدين.
          </p>
        </Reveal>

        {/* Pillars */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PILLARS.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={i * 100}>
                <div className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm transition duration-300 hover:border-cyan-400/40 hover:bg-white/[0.07]">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-300">
                    <Icon size={24} />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* خدماتنا */}
        <Reveal className="mt-24 text-center">
          <div id="services">
            <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-bold text-cyan-300">
              خدماتنا
            </span>
            <h3 className="mt-3 text-3xl sm:text-5xl font-black text-white">
              كل اللي محتاجه في{" "}
              <span className="bg-gradient-to-r from-cyan-300 to-sky-400 bg-clip-text text-transparent">
                مكان واحد
              </span>
            </h3>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {SERVICES.map((service, i) => {
            const Icon = serviceIcon(service.category);
            return (
              <Reveal key={service.id} delay={i * 40}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectProgram?.(service.title);
                    document.querySelector("#join")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="group flex h-full w-full flex-col items-start rounded-3xl border border-white/10 bg-white/[0.04] p-5 text-right transition duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-white/[0.08] cursor-pointer"
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${service.accent} text-[#071D35] shadow-md transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon size={20} />
                  </div>
                  <span className="mt-3 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-bold text-cyan-200">
                    {service.category}
                  </span>
                  <h4 className="mt-2.5 text-base font-extrabold text-white leading-snug">
                    {service.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {service.detail}
                  </p>
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* Programs */}
        <Reveal className="mt-24 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-cyan-300">البرامج التدريبية</span>
            <h3 className="mt-2 text-2xl sm:text-4xl font-black text-white">
              اختار البرنامج المناسب ليك
            </h3>
          </div>
          <a
            href="#quiz"
            className="text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition inline-flex items-center gap-1"
          >
            محتار تختار إيه؟ جرّب اختبار تحديد المستوى
            <ArrowUpLeft size={16} />
          </a>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PROGRAMS.map((prog, i) => (
            <Reveal key={prog.id} delay={i * 80}>
              <div className="group flex h-full flex-col rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-6 transition duration-300 hover:-translate-y-1.5 hover:border-cyan-400/50 hover:shadow-[0_12px_40px_rgba(34,211,238,0.12)]">
                <div className={`h-1.5 w-16 rounded-full bg-gradient-to-r ${prog.accent}`} />

                <div className="mt-5 flex items-center justify-between gap-2 text-xs font-semibold text-cyan-200">
                  <span className="rounded-full bg-cyan-400/10 px-3 py-1">{prog.ages}</span>
                  <span className="text-slate-400">{prog.level}</span>
                </div>

                <h4 className="mt-4 text-xl font-extrabold text-white">{prog.title}</h4>
                <p className="mt-1 text-xs font-medium text-sky-300/90">{prog.duration}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 flex-1">
                  {prog.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                  {prog.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-xs text-slate-200">
                      <CheckCircle2 size={14} className="text-cyan-400 shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => {
                    onSelectProgram?.(prog.title);
                    document.querySelector("#join")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="mt-6 w-full rounded-full border border-cyan-400/35 bg-cyan-400/10 py-2.5 text-sm font-bold text-cyan-200 transition hover:bg-cyan-400 hover:text-[#071D35] cursor-pointer"
                >
                  احجز حصة تجريبية
                </button>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Coaches — Full-width alternating showcase */}
        <Reveal className="mt-24 text-center">
          <div id="coaches">
            <span className="text-xs font-bold text-cyan-300">فريق التدريب</span>
            <h3 className="mt-2 text-2xl sm:text-4xl font-black text-white">
              نخبة من الكباتن المعتمدين
            </h3>
          </div>
        </Reveal>

        <div className="mt-16 space-y-24">
          {COACHES.map((coach, i) => {
            const imageOnLeft = i % 2 === 0;
            return (
              <Reveal key={coach.name} delay={i * 100}>
                <div className="group grid items-center gap-10 md:grid-cols-12 md:gap-12 lg:gap-16">
                  {/* Text column */}
                  <div
                    className={`md:col-span-6 lg:col-span-7 flex flex-col items-start text-right space-y-4 ${
                      imageOnLeft ? "md:order-1" : "md:order-2"
                    }`}
                  >
                    <span className="inline-flex items-center rounded-full border border-cyan-400/35 bg-cyan-400/10 px-4 py-1.5 text-xs font-bold text-cyan-300">
                      {coach.experience === "Manager" ? "المدير الفني" : coach.experience}
                    </span>

                    <div className="space-y-1">
                      <h4 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
                        {coach.name}
                      </h4>
                      <p className="text-base sm:text-lg font-semibold text-sky-300">
                        {coach.role}
                      </p>
                    </div>

                    {coach.bioPoints && (
                      <ul className="w-full max-w-2xl space-y-2.5 pt-2">
                        {coach.bioPoints.map((pt, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm sm:text-base leading-relaxed text-slate-200"
                          >
                            <CheckCircle2
                              size={17}
                              className="mt-1 text-cyan-400 shrink-0"
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {coach.clubs && (
                      <div className="w-full max-w-2xl pt-3">
                        <div className="mb-2.5 text-xs font-bold text-slate-400">
                          {coach.clubsLabel}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {coach.clubs.map((club) => (
                            <span
                              key={club}
                              className="rounded-full border border-cyan-400/20 bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold text-cyan-100 transition hover:border-cyan-400/50 hover:bg-cyan-400/10"
                            >
                              {club}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Image column */}
                  <div
                    className={`md:col-span-6 lg:col-span-5 ${
                      imageOnLeft ? "md:order-2" : "md:order-1"
                    }`}
                  >
                    <div
                      className={`relative mx-auto aspect-[4/3] sm:aspect-square w-full max-w-[440px] overflow-hidden rounded-[2rem] bg-gradient-to-br ${coach.gradient} ring-1 ring-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.45)]`}
                    >
                      {coach.image ? (
                        <img
                          src={coach.image}
                          alt={coach.name}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-5xl font-black text-white">
                          {coach.initials}
                        </div>
                      )}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071D35]/45 via-transparent to-transparent" />
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

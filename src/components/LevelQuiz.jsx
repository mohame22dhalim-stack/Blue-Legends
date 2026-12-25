import { useState } from "react";
import { Compass, RotateCcw, ArrowLeft, CheckCircle2 } from "lucide-react";
import { QUIZ_STEPS } from "../data/academyData";
import Reveal from "./Reveal";

const getRecommendation = (answers) => {
  if (answers.goal === "fast") {
    return {
      program: "باقة البرايفت الخاصة",
      reason: "لو هدفك تطور سريع واهتمام فردي كامل، الحصص الخاصة هي أنسب وأسرع اختيار ليك.",
    };
  }
  if (answers.goal === "rehab") {
    return {
      program: "العلاج المائي والفتنس",
      reason:
        "بنعمل تقييم لحالتك قبل التمرين ونحدد برنامج علاجي أو تخسيس وتغذية مناسب ليك بأمان تام.",
    };
  }
  if (answers.age === "infant") {
    return {
      program: "تدريب الرضع",
      reason: "تدريب آمن في حمام دافئ لتعويد طفلك من عمر 5 شهور على المياه وتنمية ثقته.",
    };
  }
  if (answers.age === "child") {
    return {
      program: "تعليم السباحة للأطفال",
      reason: "متابعة فردية لمستوى كل طفل وشرح بسيط يساعده يتعلم ويفرح بكل تمرينة.",
    };
  }
  return {
    program: "تعليم البالغين",
    reason: "برامج متدرجة بدون ضغط لتعلم السباحة أو تحسين النفس واللياقة مع خيار ساعات خاصة بالسيدات.",
  };
};

const LevelQuiz = ({ onSelectProgram }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});

  const finished = step >= QUIZ_STEPS.length;
  const current = QUIZ_STEPS[step];
  const result = finished ? getRecommendation(answers) : null;

  const choose = (value) => {
    setAnswers((prev) => ({ ...prev, [current.id]: value }));
    setStep((s) => s + 1);
  };

  const reset = () => {
    setAnswers({});
    setStep(0);
  };

  return (
    <section id="quiz" dir="rtl" className="relative py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-cyan-400/25 bg-gradient-to-br from-cyan-500/15 via-[#0B2A4D] to-[#071D35] p-8 sm:p-12 shadow-2xl">
            <div className="pointer-events-none absolute -top-20 -left-20 h-60 w-60 rounded-full bg-cyan-400/15 blur-3xl" />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-cyan-400/15 px-3.5 py-1.5 text-xs font-bold text-cyan-300">
                  <Compass size={14} />
                  مستشار اختيار البرنامج
                </div>
                <span className="text-xs font-semibold text-slate-300">
                  {finished ? "الترشيح جاهز" : `خطوة ${step + 1} من ${QUIZ_STEPS.length}`}
                </span>
              </div>

              {/* Progress bar */}
              <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-l from-cyan-400 to-sky-300 transition-all duration-500"
                  style={{
                    width: `${((finished ? QUIZ_STEPS.length : step + 1) / QUIZ_STEPS.length) * 100}%`,
                  }}
                />
              </div>

              {!finished ? (
                <div className="mt-8">
                  <h3 className="text-2xl sm:text-3xl font-black text-white">
                    {current.question}
                  </h3>
                  <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    {current.options.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => choose(opt.value)}
                        className="group rounded-2xl border border-white/15 bg-white/[0.05] p-5 text-right transition duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:bg-cyan-400/15 cursor-pointer"
                      >
                        <div className="text-base font-bold text-white group-hover:text-cyan-200">
                          {opt.label}
                        </div>
                        <div className="mt-1.5 text-xs text-slate-300">{opt.hint}</div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div>
                    <div className="inline-flex items-center gap-2 text-sm font-bold text-emerald-300">
                      <CheckCircle2 size={18} />
                      الأنسب ليك هو
                    </div>
                    <h3 className="mt-2 text-3xl sm:text-4xl font-black text-white">
                      {result.program}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm sm:text-base text-slate-200">
                      {result.reason}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={reset}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition cursor-pointer"
                    >
                      <RotateCcw size={16} />
                      إعادة الاختبار
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectProgram?.(result.program);
                        document.querySelector("#join")?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-black text-[#071D35] hover:bg-cyan-300 hover:shadow-[0_0_24px_rgba(34,211,238,0.5)] transition cursor-pointer"
                    >
                      احجز حصة تجريبية
                      <ArrowLeft size={16} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default LevelQuiz;

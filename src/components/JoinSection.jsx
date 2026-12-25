import { useState } from "react";
import { Check, CheckCircle2, MessageCircle, Sparkles } from "lucide-react";
import { PLANS, PROGRAMS, SERVICES, ACADEMY_WHATSAPP } from "../data/academyData";
import Reveal from "./Reveal";

const JoinSection = ({ selectedProgram, onSelectProgram }) => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    age: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const activeProgram = selectedProgram || PROGRAMS[0].title;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const sendWhatsApp = () => {
    const text = encodeURIComponent(
      `السلام عليكم، أرغب في حجز حصة تجريبية في أكاديمية Blue Legends.\nالاسم: ${form.name}\nرقم التليفون: ${form.phone}\nالسن: ${form.age}\nالخدمة / الباقة: ${activeProgram}`
    );
    window.open(`https://wa.me/${ACADEMY_WHATSAPP}?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="join" dir="rtl" className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center max-w-3xl mx-auto">
          <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-bold text-cyan-300">
            الاشتراكات والحجز
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-black text-white">
            ابدأ رحلتك مع{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-sky-400 bg-clip-text text-transparent">
              Blue Legends
            </span>
          </h2>
          <p className="mt-4 text-slate-300">
            اختار الباقة المناسبة ليك أو احجز حصة تقييم مبدئية مع الكابتن المختص.
          </p>
        </Reveal>

        {/* Pricing cards */}
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.id} delay={i * 90}>
              <div
                className={`relative flex h-full flex-col rounded-3xl p-8 transition duration-300 hover:-translate-y-1.5 ${
                  plan.featured
                    ? "border-2 border-cyan-400 bg-gradient-to-b from-cyan-500/20 to-[#0A2544] shadow-[0_0_50px_rgba(34,211,238,0.18)]"
                    : "border border-white/10 bg-white/[0.04]"
                }`}
              >
                {plan.badge && (
                  <span className="mb-4 inline-flex w-fit items-center gap-1 rounded-full bg-cyan-400 px-3 py-1 text-[11px] font-black text-[#071D35]">
                    <Sparkles size={12} />
                    {plan.badge}
                  </span>
                )}
                <h3 className="text-2xl font-black text-white">{plan.name}</h3>
                <p className="mt-2 text-sm text-slate-300">{plan.description}</p>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-4xl font-black text-cyan-300">{plan.price}</span>
                  <span className="text-xs font-semibold text-slate-400">{plan.period}</span>
                </div>

                <ul className="mt-6 flex-1 space-y-3 border-t border-white/10 pt-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <Check size={16} className="mt-0.5 text-cyan-400 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => {
                    onSelectProgram?.(plan.name);
                    setSubmitted(false);
                    document.querySelector("#trial-form")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`mt-8 w-full rounded-full py-3.5 text-sm font-black transition cursor-pointer ${
                    plan.featured
                      ? "bg-cyan-400 text-[#071D35] hover:bg-cyan-300 hover:shadow-[0_0_24px_rgba(34,211,238,0.5)]"
                      : "bg-white/10 text-white hover:bg-cyan-400 hover:text-[#071D35]"
                  }`}
                >
                  اختار {plan.name}
                </button>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Free trial form */}
        <Reveal className="mt-16" delay={120}>
          <div
            id="trial-form"
            className="mx-auto max-w-4xl rounded-[2rem] border border-cyan-400/25 bg-gradient-to-br from-[#0B2A4D] to-[#071D35] p-8 sm:p-12 shadow-2xl"
          >
            {!submitted ? (
              <>
                <div className="text-center">
                  <h3 className="text-2xl sm:text-3xl font-black text-white">
                    احجز حصتك التجريبية الآن
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">
                    سيب بياناتك وهيتواصل معاك فريقنا فوراً لتأكيد الموعد المناسب ليك.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      الاسم بالكامل
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="مثال: أحمد محمد"
                      className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      رقم التليفون / واتساب
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="012 xxxx xxxx"
                      className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      السن
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="90"
                      required
                      value={form.age}
                      onChange={(e) => setForm({ ...form, age: e.target.value })}
                      placeholder="مثال: 8"
                      className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      الخدمة / الباقة
                    </label>
                    <select
                      value={activeProgram}
                      onChange={(e) => onSelectProgram?.(e.target.value)}
                      className="w-full rounded-2xl border border-white/15 bg-[#0A2544] px-4 py-3 text-sm text-white focus:border-cyan-400 focus:outline-none"
                    >
                      {PROGRAMS.map((p) => (
                        <option key={p.id} value={p.title}>
                          {p.title}
                        </option>
                      ))}
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title} — {s.detail}
                        </option>
                      ))}
                      <option value="دورة الإنقاذ المائي والغوص">دورة الإنقاذ المائي والغوص</option>
                      {PLANS.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2 mt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      className="flex-1 rounded-full bg-cyan-400 py-3.5 text-sm font-black text-[#071D35] transition hover:bg-cyan-300 hover:shadow-[0_0_24px_rgba(34,211,238,0.5)] cursor-pointer"
                    >
                      تأكيد طلب الحجز
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div className="text-center py-6">
                <CheckCircle2 size={52} className="mx-auto text-emerald-400" />
                <h3 className="mt-4 text-3xl font-black text-white">أهلاً بيك يا {form.name}!</h3>
                <p className="mt-2 max-w-md mx-auto text-sm text-slate-300">
                  سجّلنا طلبك لـ <strong className="text-cyan-300">{activeProgram}</strong>. ابعته على
                  الواتساب لتأكيد موعدك في ثواني!
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={sendWhatsApp}
                    className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-3 text-sm font-black text-[#071D35] hover:bg-emerald-300 transition cursor-pointer"
                  >
                    <MessageCircle size={18} />
                    تأكيد عبر واتساب
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition cursor-pointer"
                  >
                    تعديل البيانات
                  </button>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default JoinSection;

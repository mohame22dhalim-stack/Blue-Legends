import { useState, useEffect } from "react";
import { Sparkles, ChevronDown } from "lucide-react";

const Hero = () => {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setShow(true), 200);
        return () => clearTimeout(timer);
    }, []);

    const rise = `transition-all duration-1000 ease-out motion-reduce:transition-none ${show ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`;
    const delay = (ms) => ({ transitionDelay: `${ms}ms` });

    return (
        <section
            id="home"
            dir="rtl"
            className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-sky-50"
        >
            {/* 1) Background video */}
            <video
                className="absolute inset-0 h-full w-full object-cover"
                src="https://assets.mixkit.co/videos/3171/3171-360.mp4"
                autoPlay
                muted
                loop
                playsInline
            />

            {/* 2) Atmospheric fog gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/65 via-sky-50/40 to-[#071D35]/95 backdrop-blur-[2px]" />

            {/* 2.5) Multi-color corner lighting glows */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="animate-glow absolute -top-24 -left-24 h-[28rem] w-[28rem] rounded-full bg-cyan-400/50 blur-[120px]" />
                <div className="animate-glow-slow absolute -top-24 -right-24 h-[28rem] w-[28rem] rounded-full bg-violet-500/45 blur-[125px]" />
                <div className="animate-glow-slow absolute -bottom-24 -left-24 h-[26rem] w-[26rem] rounded-full bg-emerald-400/45 blur-[120px]" />
                <div className="animate-glow absolute -bottom-24 -right-24 h-[26rem] w-[26rem] rounded-full bg-fuchsia-500/45 blur-[125px]" />
            </div>

            {/* 3) Subtle floating bubbles */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {[
                    { left: "12%", size: "w-3 h-3", dur: "9s", del: "0s" },
                    { left: "28%", size: "w-5 h-5", dur: "12s", del: "2s" },
                    { left: "64%", size: "w-4 h-4", dur: "10s", del: "1s" },
                    { left: "82%", size: "w-6 h-6", dur: "14s", del: "3s" },
                    { left: "90%", size: "w-3 h-3", dur: "8s", del: "4s" },
                ].map((b, i) => (
                    <span
                        key={i}
                        style={{
                            left: b.left,
                            bottom: "12%",
                            animationDuration: b.dur,
                            animationDelay: b.del,
                        }}
                        className={`animate-bubble absolute rounded-full border border-cyan-500/40 bg-cyan-200/30 ${b.size}`}
                    />
                ))}
            </div>

            {/* 4) Welcome content */}
            <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-28 pb-16 text-center text-slate-950">
                <div className={`mb-5 ${rise}`} style={delay(0)}>
                    <img
                        src={`${import.meta.env.BASE_URL}images/blue-legends-logo.jpg`}
                        alt="شعار أكاديمية Blue Legends للسباحة"
                        className="animate-float-slow h-28 w-28 sm:h-32 sm:w-32 rounded-3xl object-cover ring-4 ring-cyan-400/50 shadow-[0_0_50px_rgba(34,211,238,0.45)]"
                    />
                </div>

                <div
                    className={`mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-600/25 bg-white/75 px-4 py-1.5 text-xs font-bold text-cyan-800 shadow-sm backdrop-blur ${rise}`}
                    style={delay(80)}
                >
                    <Sparkles size={14} className="text-cyan-600" />
                    أكاديمية سباحة متكاملة لجميع الأعمار
                </div>

                <h2
                    className={`max-w-4xl text-4xl sm:text-6xl md:text-7xl font-black leading-[1.15] tracking-tight ${rise}`}
                    style={delay(150)}
                >
                    أهلاً بيك في{" "}
                    <span className="bg-gradient-to-r from-cyan-700 via-sky-600 to-blue-800 bg-clip-text text-transparent">
                        Blue Legends
                    </span>
                </h2>

                <p
                    className={`mt-6 max-w-3xl text-base sm:text-lg md:text-xl leading-relaxed font-medium text-slate-800 ${rise}`}
                    style={delay(300)}
                >
                    من أول خطوة في الميه لحد الثقة الكاملة ومنصات البطولات — بنقدملك برامج متكاملة في تعليم السباحة لجميع الأعمار بداية من الرضع والأطفال وحتى الكبار، بالإضافة إلى التأهيل والعلاج المائي، وحصص اللياقة البدنية، ودورات الإنقاذ، كلها تحت إشراف نخبة من الكباتن المعتمدين في بيئة آمنة وخصوصية تامة.
                </p>

                <div
                    className={`mt-10 flex flex-wrap items-center justify-center gap-4 ${rise}`}
                    style={delay(450)}
                >
                    <a
                        href="#join"
                        className="inline-flex items-center justify-center rounded-full bg-slate-950 px-8 py-4 text-sm sm:text-base font-bold text-white transition duration-300 hover:scale-105 hover:bg-cyan-600 hover:shadow-[0_0_32px_#22d3ee]"
                    >
                        انضم للأكاديمية
                    </a>

                    <a
                        href="#services"
                        className="inline-flex items-center gap-2.5 rounded-full border border-slate-900/20 bg-white/75 px-7 py-4 text-sm sm:text-base font-bold text-slate-900 backdrop-blur transition duration-300 hover:scale-105 hover:bg-white"
                    >
                        اكتشف خدماتنا
                    </a>
                </div>

                {/* Quick stats glass strip */}


                <a
                    href="#about"
                    aria-label="الانتقال إلى قسم من نحن"
                    className={`mt-8 inline-flex flex-col items-center gap-1 text-xs font-semibold text-cyan-100/90 hover:text-cyan-300 transition ${rise}`}
                    style={delay(750)}
                >
                    <span>اكتشف خدماتنا</span>
                    <ChevronDown size={18} className="animate-bounce" />
                </a>
            </div>

            {/* 5) Smooth SVG wave divider into deep ocean #071D35 */}
            <div className="relative z-10 w-full leading-none -mb-px">
                <svg
                    viewBox="0 0 1440 90"
                    className="block w-full h-12 sm:h-20"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                >
                    <path
                        d="M0,45 C240,95 480,0 720,45 C960,90 1200,10 1440,50 L1440,90 L0,90 Z"
                        fill="#071D35"
                    />
                </svg>
            </div>
        </section>
    );
};

export default Hero;

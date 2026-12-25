import { useState, useEffect } from "react";
import { ArrowLeft, Menu, X } from "lucide-react";

const navLinks = [
  { name: "الرئيسية", href: "#home" },
  { name: "خدماتنا", href: "#services" },
  { name: "المدربين", href: "#coaches" },
  { name: "الإنقاذ", href: "#rescue" },
  { name: "فعاليات الأطفال", href: "#kids-event" },
  { name: "آراء العملاء", href: "#reviews" },
];

const glow =
  "transition-all duration-300 group-hover:[text-shadow:0_0_6px_#22d3ee,0_0_14px_#22d3ee,0_0_26px_#67e8f9]";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navLinks
        .map((l) => document.querySelector(l.href))
        .filter(Boolean);

      const scrollPos = window.scrollY + 140;
      let current = "#home";
      for (const sec of sections) {
        if (sec.offsetTop <= scrollPos) current = `#${sec.id}`;
      }
      setActive(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const drop = `transition-all duration-700 ease-out motion-reduce:transition-none ${
    show ? "translate-y-0 opacity-100" : "-translate-y-10 opacity-0"
  }`;

  const delay = (ms) => ({ transitionDelay: `${ms}ms` });

  const textTone = scrolled ? "text-white" : "text-slate-900";

  return (
    <nav
      dir="rtl"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#071D35]/85 backdrop-blur-lg border-b border-cyan-400/15 shadow-lg shadow-black/25"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
        {/* Logo */}
        <div className={drop} style={delay(0)}>
          <a href="#home" className="group flex items-center gap-3 shrink-0">
            <img
              src={`${import.meta.env.BASE_URL}images/blue-legends-logo.jpg`}
              alt="أكاديمية Blue Legends للسباحة"
              className="h-11 w-11 rounded-xl object-cover ring-2 ring-cyan-400/50 shadow-lg transition-transform duration-500 group-hover:scale-110"
            />
            <div>
              <h1
                className={`${textTone} text-lg font-black leading-tight group-hover:text-cyan-400 ${glow}`}
              >
                BLUE LEGENDS
              </h1>
              <p
                className={`${textTone} text-[11px] font-bold opacity-80 group-hover:text-cyan-400 ${glow}`}
              >
                أكاديمية السباحة
              </p>
            </div>
          </a>
        </div>

        {/* Links (large screens) */}
        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map((link, index) => {
            const isActive = active === link.href;
            return (
              <div key={link.name} className={drop} style={delay(120 + index * 70)}>
                <a
                  href={link.href}
                  className={`relative block py-2 text-sm font-bold whitespace-nowrap transition duration-300 hover:-translate-y-0.5 ${
                    scrolled
                      ? isActive
                        ? "text-cyan-300"
                        : "text-slate-200 hover:text-cyan-300"
                      : isActive
                        ? "text-cyan-700"
                        : "text-slate-900 hover:text-cyan-700"
                  } after:absolute after:bottom-0 after:right-0 after:h-0.5 after:bg-cyan-400 after:transition-all after:duration-300 ${
                    isActive ? "after:w-full" : "after:w-0 hover:after:w-full"
                  }`}
                >
                  {link.name}
                </a>
              </div>
            );
          })}
        </div>

        {/* Actions */}
        <div className={`hidden lg:flex items-center gap-3 ${drop}`} style={delay(520)}>
          <a
            href="#join"
            className={`group flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold whitespace-nowrap transition duration-300 hover:scale-105 hover:shadow-[0_0_28px_rgba(34,211,238,0.65)] ${
              scrolled
                ? "bg-cyan-400 text-[#071D35] hover:bg-cyan-300"
                : "bg-slate-950 text-white hover:bg-cyan-600"
            }`}
          >
            اشترك الآن
            <ArrowLeft
              size={16}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={open}
            className={`p-2 ${scrolled ? "text-white" : "text-slate-900"}`}
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden mx-4 mb-4 rounded-2xl border border-cyan-400/20 bg-[#0A2544]/95 p-5 shadow-2xl backdrop-blur-xl flex flex-col gap-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                active === link.href
                  ? "bg-cyan-400/15 text-cyan-300"
                  : "text-slate-100 hover:bg-white/5 hover:text-cyan-300"
              }`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#join"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-full bg-cyan-400 py-3 text-center text-sm font-bold text-[#071D35]"
          >
            اشترك الآن
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

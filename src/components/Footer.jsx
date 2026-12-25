import { Phone, MapPin, ArrowUpLeft } from "lucide-react";
import { ACADEMY_WHATSAPP, SOCIAL_LINKS } from "../data/academyData";

const CURRENT_YEAR = new Date().getFullYear();

const InstagramIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

const Footer = () => {
  return (
    <footer
      dir="rtl"
      className="relative overflow-hidden border-t border-cyan-400/15 bg-gradient-to-b from-[#06182D] to-[#030D1A] px-6 pt-16 pb-10 text-slate-300"
    >
      {/* Subtle top glow accent */}
      <div className="pointer-events-none absolute top-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />

      <div className="max-w-7xl mx-auto grid gap-12 md:grid-cols-12">
        {/* Brand + Social Icons */}
        <div className="md:col-span-5">
          <a href="#home" className="group inline-flex items-center gap-3.5">
            <img
              src={`${import.meta.env.BASE_URL}images/blue-legends-logo.jpg`}
              alt="أكاديمية Blue Legends للسباحة"
              className="h-14 w-14 rounded-2xl object-cover ring-2 ring-cyan-400/45 shadow-lg transition duration-300 group-hover:scale-105"
            />
            <div>
              <div className="text-xl font-black tracking-wide text-white leading-tight">
                BLUE LEGENDS
              </div>
              <div className="text-xs font-bold text-cyan-300">أكاديمية السباحة والإنقاذ</div>
            </div>
          </a>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-400">
            نساعد الرضع والأطفال والبالغين على اكتساب الثقة في الماء، وتقديم جلسات علاج مائي
            وفتنس وتغذية، ودورات إنقاذ تحت إشراف كباتن معتمدين.
          </p>

          {/* Professional Icon-Only Social Bar */}
          <div className="mt-6 flex items-center gap-3">
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              title="إنستجرام"
              aria-label="Instagram - Blue Legends Swimming Academy"
              className="group relative flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-slate-200 transition-all duration-300 hover:-translate-y-1 hover:border-pink-400/60 hover:bg-gradient-to-br hover:from-fuchsia-500 hover:via-pink-500 hover:to-amber-400 hover:text-white hover:shadow-[0_0_24px_rgba(236,72,153,0.45)]"
            >
              <InstagramIcon />
            </a>

            <a
              href={SOCIAL_LINKS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              title="فيسبوك"
              aria-label="Facebook - Blue Legends Swimming Academy"
              className="group relative flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-slate-200 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/60 hover:bg-[#1877F2] hover:text-white hover:shadow-[0_0_24px_rgba(24,119,242,0.5)]"
            >
              <FacebookIcon />
            </a>

            <a
              href={`https://wa.me/${ACADEMY_WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
              title="واتساب"
              aria-label="WhatsApp - Blue Legends Swimming Academy"
              className="group relative flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-slate-200 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/60 hover:bg-emerald-500 hover:text-[#030D1A] hover:shadow-[0_0_24px_rgba(16,185,129,0.5)]"
            >
              <WhatsAppIcon />
            </a>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="md:col-span-3">
          <h4 className="text-sm font-extrabold text-white">تصفّح الموقع</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {[
              { name: "الرئيسية", href: "#home" },
              { name: "خدماتنا", href: "#services" },
              { name: "المدربين", href: "#coaches" },
              { name: "الإنقاذ", href: "#rescue" },
              { name: "فعاليات الأطفال", href: "#kids-event" },
              { name: "آراء العملاء", href: "#reviews" },
            ].map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="group inline-flex items-center gap-1.5 text-slate-400 hover:text-cyan-300 transition"
                >
                  <span>{link.name}</span>
                  <ArrowUpLeft
                    size={13}
                    className="opacity-0 -translate-x-1 transition group-hover:opacity-100 group-hover:translate-x-0"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="md:col-span-4">
          <h4 className="text-sm font-extrabold text-white">تواصل معنا</h4>
          <ul className="mt-5 space-y-3 text-sm text-slate-400">
            <li className="flex items-center gap-2.5">
              <Phone size={16} className="text-cyan-400 shrink-0" />
              <a
                href={`https://wa.me/${ACADEMY_WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="font-semibold text-slate-200 hover:text-cyan-300 transition"
              >
                01014850947
              </a>
            </li>

            <li className="flex items-center gap-2.5">
              <MapPin size={16} className="text-cyan-400 shrink-0" />
              <span className="text-slate-300">حمام سباحة القوات المسلحة ببنها</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500">
        <p>&copy; {CURRENT_YEAR} أكاديمية Blue Legends للسباحة. جميع الحقوق محفوظة.</p>
        <p>صُنع بشغف لعالم السباحة.</p>
      </div>
    </footer>
  );
};

export default Footer;

import { useEffect, useRef, useState } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import brandLogoNav from "./assets/img/brand-logo-nav.webp";
import growwItCaseStudy from "./assets/img/groww-it-case-study.webp";
import { Areas } from "./components/sections/Areas";
import { Brands } from "./components/sections/Brands";
import { Contact } from "./components/sections/Contact";
import { Faq } from "./components/sections/Faq";
import { Hero } from "./components/sections/Hero";
import { Process } from "./components/sections/Process";
import { Projects } from "./components/sections/Projects";
import { Reviews } from "./components/sections/Reviews";
import { Services } from "./components/sections/Services";
import { Story } from "./components/sections/Story";
import { StructuredData } from "./components/seo/StructuredData";
import { ContactSheet } from "./components/ui/ContactSheet";
import { Cursor } from "./components/ui/Cursor";
import { Nav } from "./components/ui/Nav";
import { Preloader } from "./components/ui/Preloader";
import { StickyBar } from "./components/ui/StickyBar";
import { SERVICES } from "./data/services";
import { SITE } from "./data/site";
import { useLenis } from "./hooks/useLenis";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { useScrollDepth } from "./hooks/useScrollDepth";
import { initAnalytics } from "./lib/analytics";
import { isTouchDevice } from "./lib/device";
import { gsap, useGSAP } from "./lib/gsap";

export function App() {
  const appRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  useLenis(!reducedMotion);
  useScrollDepth();

  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    initAnalytics();
  }, []);

  useGSAP(
    () => {
      if (reducedMotion || !appRef.current) return;

      gsap.from(".hero-reveal", {
        y: 18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      if (isTouchDevice()) return;

      const magnetics = Array.from(
        appRef.current.querySelectorAll<HTMLElement>(".magnetic-cta")
      );

      const cleanups = magnetics.map((btn) => {
        const onMove = (e: MouseEvent) => {
          const rect = btn.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
          gsap.to(btn, { x: dx, y: dy, duration: 0.25, ease: "power2.out" });
        };
        const onLeave = () => {
          gsap.to(btn, { x: 0, y: 0, duration: 0.35, ease: "power2.out" });
        };

        btn.addEventListener("mousemove", onMove);
        btn.addEventListener("mouseleave", onLeave);
        return () => {
          btn.removeEventListener("mousemove", onMove);
          btn.removeEventListener("mouseleave", onLeave);
        };
      });

      return () => {
        cleanups.forEach((fn) => fn());
      };
    },
    { scope: appRef, dependencies: [reducedMotion] }
  );

  return (
    <div ref={appRef} className="min-h-screen bg-white text-ink">
      <StructuredData />
      <Preloader />
      <Cursor />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-tealbrand focus:text-white focus:font-semibold"
      >
        Skip to main content
      </a>

      <Nav onOpenSheet={() => setSheetOpen(true)} />

      <main id="main-content">
        <Hero />
        <Brands />
        <Services />
        <Story />
        <Projects />
        <Process />
        <Reviews />
        <Areas />
        <Faq />
        <Contact />
      </main>

      {/* Dark Ocean Ink Footer matching reference video frame 13 */}
      <footer className="bg-navy text-slate-300 pt-14 pb-28 md:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            <div className="lg:col-span-4 space-y-3">
              <div className="inline-flex items-center gap-3">
                <span className="h-10 w-14 rounded-lg bg-white p-0.5 overflow-hidden shrink-0">
                  <img
                    src={brandLogoNav}
                    alt={`${SITE.name} logo`}
                    decoding="async"
                    fetchPriority="low"
                    width={320}
                    height={213}
                    className="w-full h-full object-contain"
                  />
                </span>
                <span className="font-bold text-white text-base">{SITE.name}</span>
              </div>
              <p className="text-xs leading-relaxed text-slate-300 max-w-xs">
                Structural waterproofing, roof coatings, wet-area treatment, and pressure grouting
                serving Khora Village, Noida, and nearby Delhi NCR.
              </p>
              <p className="text-[11px] text-tealbrand-mint/85 pt-1">
                Technology &amp; Development Partner:{" "}
                <a
                  href="https://groww-it.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-white hover:text-gold underline decoration-white/30 underline-offset-2 transition-colors"
                >
                  groww-it
                </a>
              </p>
              <a
                href="https://groww-it.com/work/suraj-waterproofing/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="groww-it case study for Suraj Kumar Waterproofing"
                className="inline-block w-full max-w-[288px] rounded-xl bg-cream overflow-hidden border border-white/15 shadow-sm hover:opacity-95 transition-opacity focus-visible:outline-white"
              >
                <img
                  src={growwItCaseStudy}
                  alt="Designed and grown by groww-it for Suraj Kumar Waterproofing"
                  decoding="async"
                  fetchPriority="low"
                  width={680}
                  height={251}
                  className="w-full h-auto block"
                />
              </a>
            </div>

            <div className="lg:col-span-3 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-widest text-white">Services</h3>
              <ul className="space-y-0.5 text-xs">
                {SERVICES.map((s) => (
                  <li key={s.id}>
                    <a
                      href="#services"
                      className="inline-flex items-center min-h-[36px] py-1 hover:text-gold transition-colors"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-widest text-white">Quick Links</h3>
              <ul className="space-y-0.5 text-xs">
                <li>
                  <a
                    href="#projects"
                    className="inline-flex items-center min-h-[36px] py-1 hover:text-gold transition-colors"
                  >
                    Site Highlights
                  </a>
                </li>
                <li>
                  <a
                    href="#process"
                    className="inline-flex items-center min-h-[36px] py-1 hover:text-gold transition-colors"
                  >
                    How It Works
                  </a>
                </li>
                <li>
                  <a
                    href="#brands"
                    className="inline-flex items-center min-h-[36px] py-1 hover:text-gold transition-colors"
                  >
                    Brands
                  </a>
                </li>
                <li>
                  <a
                    href="#areas"
                    className="inline-flex items-center min-h-[36px] py-1 hover:text-gold transition-colors"
                  >
                    Service Areas
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    className="inline-flex items-center min-h-[36px] py-1 hover:text-gold transition-colors"
                  >
                    FAQs
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-2.5 text-xs">
              <h3 className="text-xs font-bold uppercase tracking-widest text-white">Contact</h3>
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-tealbrand-light shrink-0 mt-0.5" />
                <span>{SITE.primaryLocation} (~20 km NCR radius)</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-tealbrand-light shrink-0" />
                <a
                  href={`tel:${SITE.phone}`}
                  className="inline-flex items-center min-h-[36px] hover:text-gold font-semibold text-white"
                >
                  {SITE.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-tealbrand-light shrink-0" />
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center min-h-[36px] hover:text-gold break-all text-slate-200"
                >
                  {SITE.email}
                </a>
              </p>
              <p className="flex items-start gap-2 text-slate-400">
                <Clock className="w-4 h-4 text-tealbrand-light shrink-0 mt-0.5" />
                <span>{SITE.hours}</span>
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-400">
            <p>
              © {new Date().getFullYear()} {SITE.name}. All rights reserved.
            </p>
            <p>
              Engineered by{" "}
              <a
                href="https://groww-it.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-200 hover:text-gold underline decoration-white/25 underline-offset-2 transition-colors"
              >
                groww-it
              </a>{" "}
              • Khora, Noida &amp; Delhi NCR
            </p>
          </div>
        </div>
      </footer>

      <StickyBar onOpenSheet={() => setSheetOpen(true)} />
      <ContactSheet open={sheetOpen} onClose={() => setSheetOpen(false)} />
    </div>
  );
}

export default App;

import { useEffect, useState } from "react";
import brandLogoNav from "../../assets/img/brand-logo-nav.webp";
import { SITE } from "../../data/site";
import { useReducedMotion } from "../../hooks/useReducedMotion";

export function Preloader() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !reducedMotion);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      return;
    }

    const fadeTimer = window.setTimeout(() => setFading(true), 240);
    const hideTimer = window.setTimeout(() => setVisible(false), 480);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, [reducedMotion]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 bg-tealbrand-ice flex flex-col items-center justify-center gap-4 transition-opacity duration-300 pointer-events-none ${
        fading ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="relative w-40 rounded-2xl border border-tealbrand/25 bg-white p-2.5 overflow-hidden shadow-card">
        <img
          src={brandLogoNav}
          alt=""
          width={320}
          height={213}
          className="w-full h-auto object-contain block"
        />
        <div className="mt-2 h-1.5 w-full rounded-full bg-tealbrand/15 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-tealbrand to-gold animate-water-fill" />
        </div>
      </div>
      <p className="text-xs font-bold tracking-[0.2em] uppercase text-tealbrand">
        {SITE.name}
      </p>
    </div>
  );
}

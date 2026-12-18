import { MessageCircle, Phone, ShieldCheck } from "lucide-react";
import brandLogoBanner from "../../assets/img/brand-logo-banner.webp";
import { SITE } from "../../data/site";
import { ContactButton } from "../ui/ContactButton";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative ref-teal-gradient text-white pt-24 sm:pt-28 pb-14 sm:pb-20 overflow-hidden"
    >
      {/* Subtle architectural curved ring matching reference video teal banner */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 500"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
        preserveAspectRatio="none"
      >
        <circle cx="960" cy="40" r="360" fill="none" stroke="#ffffff" strokeWidth="2" />
        <circle cx="960" cy="40" r="480" fill="none" stroke="#ffffff" strokeWidth="1" />
      </svg>

      <div className="relative mx-auto max-w-7xl w-full px-4 sm:px-6 grid lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-5 space-y-4 sm:space-y-5">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold text-tealbrand-mint leading-snug">
            <ShieldCheck className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
            <span>{SITE.region} • Structural Waterproofing</span>
          </p>

          <h1 className="hero-reveal text-white">
            <span className="block font-sans text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-gold mb-2.5">
              Professional Waterproofing Services in Noida &amp; Delhi NCR
            </span>
            <span className="block font-display text-[30px] min-[375px]:text-4xl sm:text-5xl font-bold leading-[1.12]">
              Stop Seepage Before It Reaches Your Structure.
            </span>
          </h1>

          <p className="hero-reveal text-[15px] sm:text-[17px] text-tealbrand-mint/90 max-w-xl leading-relaxed">
            Site-assessed waterproofing solutions for terrace, roof, bathroom, basement, and water
            tank leakage across Khora, Noida, and nearby Delhi NCR. Book a site inspection directly
            via WhatsApp or phone.
          </p>

          <p className="text-xs sm:text-sm font-semibold text-gold">
            Serving Khora Village, Noida &amp; nearby Delhi NCR within ~20 km
          </p>

          <div className="hero-reveal flex flex-col min-[420px]:flex-row flex-wrap items-stretch min-[420px]:items-center gap-3 pt-1">
            <ContactButton
              channel="whatsapp"
              lead={{ source: "hero" }}
              label="Book Inspection on WhatsApp"
              icon={<MessageCircle className="w-5 h-5" />}
              className="magnetic-cta w-full min-[420px]:w-auto px-5 sm:px-6 py-3.5 rounded-xl ref-gold-gradient hover:brightness-105 text-ink font-semibold shadow-gold text-sm sm:text-base"
            />
            <ContactButton
              channel="call"
              lead={{ source: "hero" }}
              label={`Call ${SITE.phoneDisplay}`}
              icon={<Phone className="w-4 h-4" />}
              className="w-full min-[420px]:w-auto px-5 py-3.5 rounded-xl border border-white/35 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl sm:rounded-3xl bg-white/95 p-2 sm:p-3.5 relative overflow-hidden border border-white/40 shadow-card-hover">
            <div className="rounded-xl sm:rounded-2xl overflow-hidden bg-white aspect-[880/586]">
              <img
                src={brandLogoBanner}
                alt="Suraj Kumar portrait beside coated terrace and roof waterproofing site photos under the Suraj Kumar Waterproofing brand banner"
                width={880}
                height={586}
                loading="eager"
                fetchPriority="high"
                decoding="sync"
                className="w-full h-full block object-contain"
              />
            </div>

            <div className="mt-2 sm:mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1.5 pb-0.5 text-[11px] sm:text-xs">
              <span className="text-ink font-semibold">
                {SITE.name} • {SITE.primaryLocation}
              </span>
              <span className="text-tealbrand font-semibold">On-Site Moisture Inspection</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

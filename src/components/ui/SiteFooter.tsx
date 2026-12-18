import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import brandLogoNav from "../../assets/img/brand-logo-nav.webp";
import growwItCaseStudy from "../../assets/img/groww-it-case-study.webp";
import { SERVICES } from "../../data/services";
import { SITE } from "../../data/site";

type SiteFooterProps = {
  isSubpage?: boolean;
};

export function SiteFooter({ isSubpage = false }: SiteFooterProps) {
  const anchorPrefix = isSubpage ? "/" : "";

  return (
    <footer className="bg-navy text-slate-300 pt-14 pb-28 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="lg:col-span-4 space-y-3">
            <div className="inline-flex items-center gap-3">
              <span className="h-10 w-14 rounded-lg bg-white p-0.5 overflow-hidden shrink-0">
                <img
                  src={brandLogoNav}
                  alt={`${SITE.name} logo`}
                  loading="lazy"
                  decoding="async"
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
                loading="lazy"
                decoding="async"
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
                    href={s.slug}
                    className="inline-flex items-center min-h-[36px] py-1 hover:text-gold transition-colors"
                  >
                    {s.seoTitle}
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
                  href={`${anchorPrefix}#projects`}
                  className="inline-flex items-center min-h-[36px] py-1 hover:text-gold transition-colors"
                >
                  Site Highlights
                </a>
              </li>
              <li>
                <a
                  href={`${anchorPrefix}#process`}
                  className="inline-flex items-center min-h-[36px] py-1 hover:text-gold transition-colors"
                >
                  How It Works
                </a>
              </li>
              <li>
                <a
                  href={`${anchorPrefix}#brands`}
                  className="inline-flex items-center min-h-[36px] py-1 hover:text-gold transition-colors"
                >
                  Brands
                </a>
              </li>
              <li>
                <a
                  href={`${anchorPrefix}#areas`}
                  className="inline-flex items-center min-h-[36px] py-1 hover:text-gold transition-colors"
                >
                  Service Areas
                </a>
              </li>
              <li>
                <a
                  href={`${anchorPrefix}#faq`}
                  className="inline-flex items-center min-h-[36px] py-1 hover:text-gold transition-colors"
                >
                  FAQs
                </a>
              </li>
              <li>
                <a
                  href={`${anchorPrefix}#contact`}
                  className="inline-flex items-center min-h-[36px] py-1 hover:text-gold transition-colors"
                >
                  Book Inspection
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-2.5 text-xs">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">Contact</h3>
            <address className="not-italic space-y-2.5">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-tealbrand-light shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {SITE.fullAddress} (Core area: {SITE.primaryLocation}, ~20 km NCR radius)
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-tealbrand-light shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${SITE.phone}`}
                  className="inline-flex items-center min-h-[36px] hover:text-gold font-semibold text-white"
                >
                  {SITE.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-tealbrand-light shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center min-h-[36px] hover:text-gold break-all text-slate-200"
                >
                  {SITE.email}
                </a>
              </p>
              {SITE.googleProfileUrl && (
                <p className="flex items-center gap-2">
                  <ExternalLink className="w-4 h-4 text-tealbrand-light shrink-0" aria-hidden="true" />
                  <a
                    href={SITE.googleProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[36px] hover:text-gold text-slate-200 underline decoration-white/25 underline-offset-2"
                  >
                    Google Business Profile
                  </a>
                </p>
              )}
              <p className="flex items-start gap-2 text-slate-400">
                <Clock className="w-4 h-4 text-tealbrand-light shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SITE.hours}</span>
              </p>
            </address>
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
  );
}

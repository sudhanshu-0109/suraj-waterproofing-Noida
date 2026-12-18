import { ArrowLeft, MessageCircle, Phone } from "lucide-react";
import { LANDING_PAGES } from "../../data/landingPages";
import { SITE } from "../../data/site";
import { ContactButton } from "../ui/ContactButton";

export function NotFoundPage() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="pt-28 pb-20 bg-cream min-h-[70vh] flex items-center"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center space-y-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-tealbrand">404 — Page Not Found</p>
        <h1 id="not-found-heading" className="font-display text-3xl sm:text-5xl font-bold text-ink">
          We Could Not Find That Page
        </h1>
        <p className="text-base text-ink-muted leading-relaxed">
          The page you requested may have moved or does not exist. Return to the homepage or choose
          one of our waterproofing services below.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="/"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-3 rounded-xl bg-tealbrand hover:bg-tealbrand-dark text-white font-semibold text-sm shadow-teal"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Homepage</span>
          </a>
          <ContactButton
            channel="whatsapp"
            lead={{ source: "404-page" }}
            label="WhatsApp Enquiry"
            icon={<MessageCircle className="w-4 h-4" aria-hidden="true" />}
            className="px-5 py-3 rounded-xl ref-gold-gradient text-ink font-semibold text-sm shadow-gold"
          />
          <ContactButton
            channel="call"
            lead={{ source: "404-page" }}
            label={`Call ${SITE.phoneDisplay}`}
            icon={<Phone className="w-4 h-4" aria-hidden="true" />}
            className="px-5 py-3 rounded-xl border border-ink/15 bg-white text-ink font-semibold text-sm"
          />
        </div>

        <div className="pt-6 border-t border-ink/10">
          <h2 className="text-sm font-bold uppercase tracking-wider text-ink mb-3">
            Waterproofing Services
          </h2>
          <ul className="flex flex-wrap justify-center gap-2.5 text-sm">
            {LANDING_PAGES.map((page) => (
              <li key={page.slug}>
                <a
                  href={page.slug}
                  className="inline-flex items-center min-h-[40px] px-3.5 py-1.5 rounded-xl bg-white border border-ink/10 text-tealbrand hover:border-tealbrand font-medium"
                >
                  {page.breadcrumbLabel}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

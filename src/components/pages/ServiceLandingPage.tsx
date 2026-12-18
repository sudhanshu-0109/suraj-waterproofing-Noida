import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { PROCESS_STEPS } from "../../data/faqs";
import { LANDING_PAGES, type ServiceLandingPage } from "../../data/landingPages";
import { SITE } from "../../data/site";
import { FaqAccordion } from "../sections/Faq";
import { ContactButton } from "../ui/ContactButton";
import { SectionHeader } from "../ui/SectionHeader";

type ServiceLandingPageProps = {
  page: ServiceLandingPage;
};

export function ServiceLandingPageView({ page }: ServiceLandingPageProps) {
  const heroPhoto = page.photos[0];
  const galleryPhotos = page.photos.slice(1);
  const relatedPages = page.relatedSlugs
    .map((slug) => LANDING_PAGES.find((p) => p.slug === slug))
    .filter((p): p is ServiceLandingPage => Boolean(p));

  return (
    <>
      {/* Hero Banner */}
      <section
        aria-labelledby="landing-hero-heading"
        className="relative ref-teal-gradient text-white pt-24 sm:pt-28 pb-12 sm:pb-16 overflow-hidden"
      >
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 space-y-6">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-tealbrand-mint/90">
              <li>
                <a
                  href="/"
                  className="hover:text-gold underline decoration-white/30 underline-offset-2 py-1 inline-flex items-center"
                >
                  Home
                </a>
              </li>
              <li aria-hidden="true" className="text-white/50">
                <ChevronRight className="w-3.5 h-3.5" />
              </li>
              <li>
                <a
                  href={page.slug}
                  aria-current="page"
                  className="font-semibold text-gold py-1 inline-flex items-center"
                >
                  {page.breadcrumbLabel}
                </a>
              </li>
            </ol>
          </nav>

          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-tealbrand-mint">
                <ShieldCheck className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <span>{page.eyebrow}</span>
              </p>

              <h1
                id="landing-hero-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-white leading-[1.14]"
              >
                {page.h1}
              </h1>

              <p className="text-base sm:text-[17px] text-tealbrand-mint/95 leading-relaxed">
                {page.directAnswer}
              </p>

              <div className="flex flex-col min-[420px]:flex-row flex-wrap gap-3 pt-1">
                <ContactButton
                  channel="whatsapp"
                  lead={{ service: page.serviceNameForLead, source: page.leadSource }}
                  label="Book Inspection on WhatsApp"
                  icon={<MessageCircle className="w-5 h-5" aria-hidden="true" />}
                  className="w-full min-[420px]:w-auto px-5 sm:px-6 py-3.5 rounded-xl ref-gold-gradient hover:brightness-105 text-ink font-semibold shadow-gold text-sm sm:text-base"
                />
                <ContactButton
                  channel="call"
                  lead={{ service: page.serviceNameForLead, source: page.leadSource }}
                  label={`Call ${SITE.phoneDisplay}`}
                  icon={<Phone className="w-4 h-4" aria-hidden="true" />}
                  className="w-full min-[420px]:w-auto px-5 py-3.5 rounded-xl border border-white/35 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base"
                />
              </div>
            </div>

            {heroPhoto && (
              <div className="lg:col-span-6">
                <figure className="rounded-2xl sm:rounded-3xl bg-white/95 p-2.5 sm:p-3.5 border border-white/40 shadow-card-hover">
                  <div className="rounded-xl sm:rounded-2xl overflow-hidden bg-ink aspect-[16/10]">
                    <img
                      src={heroPhoto.src}
                      alt={heroPhoto.alt}
                      width={heroPhoto.width}
                      height={heroPhoto.height}
                      loading="eager"
                      fetchPriority="high"
                      decoding="sync"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 px-1.5 text-xs font-medium text-ink">
                    {heroPhoto.caption}
                  </figcaption>
                </figure>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Common Problems + How Seepage Occurs */}
      <section aria-labelledby="problems-heading" className="py-14 sm:py-16 bg-cream border-b border-ink/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 ref-card rounded-3xl p-6 sm:p-8 bg-white">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-tealbrand">
              Symptoms &amp; Warning Signs
            </p>
            <h2 id="problems-heading" className="font-display text-2xl sm:text-3xl font-bold text-ink mt-2">
              Common Leakage Problems
            </h2>
            <ul className="mt-5 space-y-3 text-sm sm:text-base text-ink-muted">
              {page.commonProblems.map((problem) => (
                <li key={problem} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-tealbrand shrink-0 mt-1" aria-hidden="true" />
                  <span>{problem}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 ref-card rounded-3xl p-6 sm:p-8 bg-white space-y-5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-tealbrand">
                Root Cause
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink mt-2">
                How the Seepage Occurs
              </h2>
              <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
                {page.howItOccurs}
              </p>
            </div>

            <div className="rounded-2xl bg-tealbrand-ice border border-tealbrand/20 p-5">
              <h3 className="text-base font-bold text-ink">When an On-Site Inspection Is Needed</h3>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                {page.whenInspectionNeeded}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* General Treatment Approaches */}
      <section aria-labelledby="approaches-heading" className="py-14 sm:py-16 bg-white border-b border-ink/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader
            headingId="approaches-heading"
            eyebrow="Methods Overview"
            title="General Treatment Approaches"
            subtitle="The options below are commonly used methods and may be recommended after inspecting the actual surface condition, moisture path, and substrate."
          />

          <div className="grid md:grid-cols-3 gap-6">
            {page.treatmentApproaches.map((approach) => (
              <article key={approach.name} className="ref-card rounded-2xl p-6 bg-cream/60">
                <h3 className="text-lg font-bold text-ink">{approach.name}</h3>
                <p className="mt-2.5 text-sm text-ink-muted leading-relaxed">{approach.summary}</p>
              </article>
            ))}
          </div>

          <p className="mt-6 text-xs text-ink-muted text-center max-w-3xl mx-auto">
            Note: Final material selection (such as Dr. Fixit systems where appropriate), preparation
            scope, duration, and pricing depend on site condition and are confirmed only after
            inspection.
          </p>
        </div>
      </section>

      {/* Site Photographs Gallery */}
      {galleryPhotos.length > 0 && (
        <section aria-labelledby="site-photos-heading" className="py-14 sm:py-16 ref-mint-gradient border-b border-ink/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHeader
              headingId="site-photos-heading"
              eyebrow="Site Documentation"
              title="Relevant Site Applications &amp; Surface Preparation"
              subtitle="Site photographs from our archive showing waterproofing preparation and membrane detailing."
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryPhotos.map((photo) => (
                <figure key={photo.caption} className="ref-card rounded-2xl overflow-hidden bg-white flex flex-col">
                  <div className="aspect-[16/10] bg-ink overflow-hidden">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="p-4 text-xs sm:text-sm text-ink-muted leading-relaxed">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Inspection-to-Handover Process */}
      <section aria-labelledby="landing-process-heading" className="py-14 sm:py-16 bg-cream border-b border-ink/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader
            headingId="landing-process-heading"
            eyebrow="Workflow"
            title="From Site Inspection to Handover"
            subtitle="Every waterproofing job follows a clear six-step inspection-first sequence."
          />

          <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((item, idx) => (
              <li key={item.step} className="ref-card rounded-2xl p-5 bg-white">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-tealbrand-light to-tealbrand-dark text-white font-bold text-sm shadow-teal">
                    {idx + 1}
                  </span>
                  <span aria-hidden="true" className="text-xs text-ink-muted font-mono">
                    Step {item.step}
                  </span>
                </div>
                <h3 className="text-base font-bold text-ink mt-4">{item.title}</h3>
                <p className="text-sm text-ink-muted mt-1.5 leading-relaxed">{item.caption}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Service-Specific FAQs */}
      <section aria-labelledby="landing-faq-heading" className="py-14 sm:py-16 bg-white border-b border-ink/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <SectionHeader
            headingId="landing-faq-heading"
            eyebrow="Common Questions"
            title={`${page.breadcrumbLabel} FAQs`}
            subtitle="Clear answers about causes, inspection steps, and treatment options around Noida and nearby NCR."
          />

          <FaqAccordion items={page.faqs} />
        </div>
      </section>

      {/* Related Services + Areas & Contact Links */}
      <section aria-labelledby="related-heading" className="py-14 sm:py-16 bg-cream border-b border-ink/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10">
          <div>
            <SectionHeader
              headingId="related-heading"
              eyebrow="Related Services"
              title="Explore Other Waterproofing Services"
              subtitle="Seepage problems often involve adjoining building zones. View related services or check coverage across Khora, Noida, and NCR."
            />

            <div className="grid md:grid-cols-3 gap-6">
              {relatedPages.map((rel) => (
                <article key={rel.slug} className="ref-card rounded-2xl p-6 bg-white flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-tealbrand">
                      {rel.breadcrumbLabel}
                    </p>
                    <h3 className="text-lg font-bold text-ink mt-1.5">{rel.h1}</h3>
                    <p className="text-sm text-ink-muted mt-2 leading-relaxed">{rel.seoDescription}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-ink/10">
                    <a
                      href={rel.slug}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-tealbrand hover:text-tealbrand-dark underline decoration-tealbrand/35 underline-offset-2"
                    >
                      <span>View {rel.breadcrumbLabel}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Focused CTA Card with /#areas and /#contact links */}
          <div className="ref-teal-gradient rounded-3xl p-7 sm:p-10 text-white grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
                Khora Village, Noida • ~20 km NCR Zone
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Book an On-Site Waterproofing Inspection
              </h3>
              <p className="text-sm sm:text-base text-tealbrand-mint/90 leading-relaxed">
                Share your locality and leakage photos on WhatsApp or call {SITE.phoneDisplay}. You
                can also{" "}
                <a href="/#areas" className="underline decoration-gold text-gold font-semibold">
                  check nearby service localities
                </a>{" "}
                or{" "}
                <a href="/#contact" className="underline decoration-gold text-gold font-semibold">
                  open the full enquiry builder
                </a>{" "}
                on our homepage.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
              <ContactButton
                channel="whatsapp"
                lead={{ service: page.serviceNameForLead, source: page.leadSource }}
                label="Book Inspection on WhatsApp"
                icon={<MessageCircle className="w-5 h-5" aria-hidden="true" />}
                className="w-full rounded-xl ref-gold-gradient hover:brightness-105 text-ink font-semibold px-5 py-3.5 shadow-gold text-sm sm:text-base"
              />
              <div className="grid grid-cols-2 gap-3">
                <ContactButton
                  channel="call"
                  lead={{ service: page.serviceNameForLead, source: page.leadSource }}
                  label="Call Now"
                  icon={<Phone className="w-4 h-4" aria-hidden="true" />}
                  className="rounded-xl border border-white/35 bg-white/10 hover:bg-white/20 text-white font-semibold px-4 py-3 text-sm"
                />
                <a
                  href="/#areas"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-xl border border-white/35 bg-white/10 hover:bg-white/20 text-white font-semibold px-4 py-3 text-sm"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>Service Areas</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

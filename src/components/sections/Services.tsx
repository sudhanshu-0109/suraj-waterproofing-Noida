import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle, Phone } from "lucide-react";
import { SERVICES } from "../../data/services";
import { track } from "../../lib/analytics";
import { ContactButton } from "../ui/ContactButton";
import { SectionHeader } from "../ui/SectionHeader";

const LEAKAGE_SYMPTOMS = [
  {
    symptom: "Top-floor ceiling dampness during monsoon",
    source: "Roof or terrace cracks and water penetration",
    serviceLabel: "Terrace and roof waterproofing",
    href: "/terrace-roof-waterproofing-noida/",
  },
  {
    symptom: "Bathroom seepage into bedroom walls",
    source: "Wet-area joints, traps or pipe sleeves",
    serviceLabel: "Bathroom waterproofing",
    href: "/bathroom-waterproofing-noida/",
  },
  {
    symptom: "Peeling paint on basement walls",
    source: "Groundwater pressure or retaining wall seepage",
    serviceLabel: "Basement waterproofing",
    href: "/basement-waterproofing-noida/",
  },
  {
    symptom: "Leakage around plumbing shafts",
    source: "Pipe junctions or surrounding construction joints",
    serviceLabel: "Custom waterproofing",
    href: "/wall-seepage-treatment-noida/",
  },
  {
    symptom: "Expansion joint leakage",
    source: "Failed or deteriorated joint protection",
    serviceLabel: "Industrial and commercial waterproofing",
    href: "/industrial-waterproofing-noida/",
  },
] as const;

export function Services() {
  const [activeId, setActiveId] = useState(SERVICES[0].id);
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: false });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const activeService = SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];

  const selectService = (id: string, via: "spotlight" | "card") => {
    setActiveId(id);
    track("service_card_open", { service_id: id, via });
  };

  const onSelectSlide = useCallback(() => {
    if (!emblaApi) return;
    const index = emblaApi.selectedScrollSnap();
    setSelectedIndex(index);
    const current = SERVICES[index];
    if (current) {
      setActiveId(current.id);
      track("service_card_open", { service_id: current.id, via: "card" });
    }
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelectSlide);
    return () => {
      emblaApi.off("select", onSelectSlide);
    };
  }, [emblaApi, onSelectSlide]);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-16 sm:py-20 bg-cream border-b border-ink/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          headingId="services-heading"
          eyebrow="Our Services"
          title="Building & Structural Waterproofing Services"
          subtitle="As a local waterproofing contractor in Noida, Suraj Kumar Waterproofing handles residential and commercial waterproofing across Khora Village and nearby Delhi NCR. Every building waterproofing project follows an inspection-first approach—tracing the moisture source and substrate condition before recommending a suitable system."
        />

        {/* 6 service cards grid on desktop & tablet */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {SERVICES.map((service) => {
            const isSelected = service.id === activeId;
            return (
              <article
                key={service.id}
                className={`ref-card rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:shadow-card-hover ${
                  isSelected ? "ring-2 ring-tealbrand" : ""
                }`}
              >
                <div>
                  <button
                    type="button"
                    onClick={() => selectService(service.id, "card")}
                    className="w-full text-left block focus-visible:outline-none"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-ink">
                      <img
                        src={service.previewImage}
                        alt={service.previewAlt}
                        loading="lazy"
                        decoding="async"
                        width={1088}
                        height={680}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                      />
                      {!service.verified && (
                        <span className="absolute top-3 right-3 rounded-full bg-ink/85 text-white px-2.5 py-0.5 text-[10px] font-semibold tracking-wide">
                          Confirm Methods
                        </span>
                      )}
                    </div>

                    <div className="p-6 pb-3">
                      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-tealbrand">
                        {service.title}
                      </p>
                      <h3 className="text-lg font-bold text-ink mt-1">{service.seoTitle}</h3>
                      <p className="text-sm text-ink-muted mt-2 leading-relaxed">{service.blurb}</p>
                      <ul className="mt-3.5 space-y-1.5 text-xs text-ink/85">
                        {service.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2">
                            <span aria-hidden="true" className="text-tealbrand font-bold">
                              •
                            </span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </button>

                  <div className="px-6 pb-3">
                    <a
                      href={service.slug}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-tealbrand hover:text-tealbrand-dark underline decoration-tealbrand/35 underline-offset-2 py-1"
                    >
                      <span>{service.linkLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="px-6 pb-5 pt-3 border-t border-ink/5 flex items-center justify-between gap-2">
                  <ContactButton
                    channel="whatsapp"
                    lead={{ service: service.waText, source: `service-${service.id}` }}
                    label="Get inspection"
                    ariaLabel={service.inspectionButtonLabel}
                    icon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}
                    className="text-sm font-semibold text-tealbrand hover:text-tealbrand-dark flex-row-reverse px-1"
                  />
                  <button
                    type="button"
                    onClick={() => selectService(service.id, "spotlight")}
                    className="min-h-[36px] px-2.5 py-1 rounded-lg text-[11px] font-semibold text-ink-muted hover:text-tealbrand hover:bg-tealbrand-ice transition-colors"
                  >
                    {isSelected ? "Selected Zone" : "Inspect Scope"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Selected Service Image Showcase + Scope Panel (Desktop & Tablet) */}
        <div className="hidden md:grid lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 ref-card rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2 text-xs text-ink-muted mb-3">
              <span className="font-semibold text-ink">Service Application Spotlight</span>
              <span className="text-tealbrand font-semibold">6 Waterproofing Categories</span>
            </div>

            <div className="relative rounded-2xl border border-ink/10 bg-ink overflow-hidden aspect-[16/10]">
              <img
                src={activeService.previewImage}
                alt={activeService.previewAlt}
                loading="lazy"
                decoding="async"
                width={1088}
                height={680}
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent"
              />
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-end justify-between gap-3 text-white">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-gold">
                    Active Zone
                  </p>
                  <p className="text-base sm:text-lg font-bold truncate">{activeService.seoTitle}</p>
                </div>
                <span className="shrink-0 rounded-full bg-white/95 text-ink px-3 py-1 text-[11px] font-semibold shadow-sm">
                  {activeService.id.replace("-", " ")}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-4" role="group" aria-label="Service zone selector">
              {SERVICES.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => selectService(service.id, "spotlight")}
                  aria-pressed={service.id === activeId}
                  className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    service.id === activeId
                      ? "bg-tealbrand text-white shadow-teal"
                      : "bg-tealbrand-ice border border-ink/10 text-ink hover:bg-tealbrand-mint"
                  }`}
                >
                  {service.title.replace(" Waterproofing", "").replace(" Solutions", "")}
                </button>
              ))}
            </div>
          </div>

          <article className="lg:col-span-5 ref-card rounded-3xl p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3">
                <span className="text-xs font-bold uppercase tracking-widest text-tealbrand">
                  Selected Zone
                </span>
                {!activeService.verified && (
                  <span className="rounded-full bg-cream border border-gold/60 px-2.5 py-0.5 text-[11px] font-semibold text-ink">
                    Methods Pending Confirmation
                  </span>
                )}
              </div>

              <p className="text-2xl font-bold text-ink mt-2">{activeService.seoTitle}</p>
              <p className="text-ink-muted text-sm sm:text-base mt-2 leading-relaxed">
                {activeService.blurb}
              </p>

              <div className="mt-5 space-y-2.5">
                <p className="text-xs uppercase tracking-wider text-ink-muted font-bold">
                  {activeService.verified
                    ? "Scope & Methods"
                    : "Commonly Used Methods (Confirmed After Inspection)"}
                </p>
                <ul className="space-y-2">
                  {activeService.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 rounded-xl bg-tealbrand-ice border border-tealbrand/15 px-4 py-3 text-sm text-ink font-medium"
                    >
                      <span aria-hidden="true" className="text-tealbrand font-bold">
                        •
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4">
                <a
                  href={activeService.slug}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-tealbrand hover:text-tealbrand-dark underline decoration-tealbrand/35 underline-offset-2"
                >
                  <span>{activeService.linkLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-ink/10 flex flex-wrap gap-3">
              <ContactButton
                channel="whatsapp"
                lead={{ service: activeService.waText, source: `service-${activeService.id}` }}
                label="Get inspection"
                ariaLabel={activeService.inspectionButtonLabel}
                icon={<MessageCircle className="w-4 h-4" aria-hidden="true" />}
                className="flex-1 rounded-xl ref-gold-gradient hover:brightness-105 text-ink font-semibold px-5 py-3 shadow-gold text-sm"
              />
              <ContactButton
                channel="call"
                lead={{ service: activeService.waText, source: `service-${activeService.id}` }}
                label="Call"
                ariaLabel={`Call about ${activeService.title}`}
                icon={<Phone className="w-4 h-4" aria-hidden="true" />}
                className="rounded-xl border border-ink/15 bg-white hover:bg-tealbrand-ice text-ink font-semibold px-4 py-3 text-sm"
              />
            </div>
          </article>
        </div>

        {/* Mobile swipeable Embla cards */}
        <div className="md:hidden">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-4">
              {SERVICES.map((service) => (
                <article
                  key={service.id}
                  className="flex-[0_0_90%] min-[400px]:flex-[0_0_86%] min-w-0 ref-card rounded-2xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] bg-ink">
                      <img
                        src={service.previewImage}
                        alt={service.previewAlt}
                        loading="lazy"
                        decoding="async"
                        width={1088}
                        height={680}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-tealbrand">
                            {service.title}
                          </p>
                          <p className="text-base min-[375px]:text-lg font-bold text-ink mt-0.5">
                            {service.seoTitle}
                          </p>
                        </div>
                        {!service.verified && (
                          <span className="shrink-0 rounded-full bg-cream border border-gold/60 px-2 py-0.5 text-[10px] font-semibold text-ink">
                            Confirm Methods
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-ink-muted mt-2 leading-relaxed">{service.blurb}</p>
                      <ul className="mt-4 space-y-2 text-xs text-ink">
                        {service.points.map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <span aria-hidden="true" className="text-tealbrand font-bold">
                              •
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-3.5">
                        <a
                          href={service.slug}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-tealbrand underline decoration-tealbrand/35 underline-offset-2 py-1"
                        >
                          <span>{service.linkLabel}</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-ink/10">
                    <ContactButton
                      channel="whatsapp"
                      lead={{ service: service.waText, source: `service-${service.id}` }}
                      label="Get inspection"
                      ariaLabel={service.inspectionButtonLabel}
                      icon={<MessageCircle className="w-4 h-4" aria-hidden="true" />}
                      className="w-full rounded-xl ref-gold-gradient text-ink font-semibold px-4 py-3 text-sm shadow-gold"
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 mt-4">
            <div className="flex items-center gap-0.5" role="group" aria-label="Service cards">
              {SERVICES.map((service, idx) => (
                <button
                  key={service.id}
                  type="button"
                  aria-label={`View ${service.title}`}
                  onClick={() => emblaApi?.scrollTo(idx)}
                  className="min-w-[28px] min-[375px]:min-w-[36px] min-h-[44px] inline-flex items-center justify-center rounded-full"
                >
                  <span
                    className={`h-2.5 rounded-full transition-all ${
                      idx === selectedIndex ? "w-6 bg-tealbrand" : "w-2.5 bg-ink/20"
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label="Previous service"
                onClick={() => emblaApi?.scrollPrev()}
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-ink/15 bg-white text-ink shadow-sm"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next service"
                onClick={() => emblaApi?.scrollNext()}
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-ink/15 bg-white text-ink shadow-sm"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Extractable Common Leakage Symptoms Table */}
        <div className="mt-10 ref-card rounded-3xl p-5 sm:p-7 bg-white">
          <div className="max-w-3xl mb-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-tealbrand">
              Seepage Diagnostic Guide
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-ink mt-1">
              Common Leakage Problems and Where to Look
            </h3>
            <p className="text-sm text-ink-muted mt-2 leading-relaxed">
              The symptoms below indicate possible moisture sources commonly seen in Noida and Delhi
              NCR buildings. Because water often travels away from its entry point, the exact cause
              must always be established through an on-site inspection.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <caption className="sr-only">
                Common leakage symptoms, possible moisture sources, and relevant waterproofing
                services
              </caption>
              <thead>
                <tr className="border-b border-ink/15 text-xs uppercase tracking-wider text-ink-muted">
                  <th scope="col" className="py-3 pr-4 font-bold">
                    Symptom
                  </th>
                  <th scope="col" className="py-3 px-4 font-bold">
                    Possible Source
                  </th>
                  <th scope="col" className="py-3 pl-4 font-bold">
                    Relevant Service
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {LEAKAGE_SYMPTOMS.map((row) => (
                  <tr key={row.symptom} className="align-top">
                    <th scope="row" className="py-3.5 pr-4 font-semibold text-ink">
                      {row.symptom}
                    </th>
                    <td className="py-3.5 px-4 text-ink-muted">{row.source}</td>
                    <td className="py-3.5 pl-4">
                      <a
                        href={row.href}
                        className="inline-flex items-center gap-1 font-semibold text-tealbrand hover:text-tealbrand-dark underline decoration-tealbrand/35 underline-offset-2"
                      >
                        <span>{row.serviceLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Gold CTA Callout Banner */}
        <div className="mt-10 rounded-2xl ref-gold-gradient p-5 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-4 shadow-gold">
          <p className="text-sm sm:text-lg font-bold text-ink text-center md:text-left">
            Not sure which waterproofing system fits your leakage? Request an on-site check.
          </p>
          <ContactButton
            channel="whatsapp"
            lead={{ source: "services-gold-banner" }}
            label="Book Site Inspection on WhatsApp"
            icon={<MessageCircle className="w-4 h-4" aria-hidden="true" />}
            className="w-full md:w-auto shrink-0 rounded-xl bg-ink hover:bg-ink-950 text-white font-semibold px-6 py-3.5 text-sm shadow-sm"
          />
        </div>
      </div>
    </section>
  );
}

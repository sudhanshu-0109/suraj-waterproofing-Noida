import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Droplets, Shield, Sparkles } from "lucide-react";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { gsap, useGSAP } from "../../lib/gsap";
import { SectionHeader } from "../ui/SectionHeader";

type StoryStage = {
  id: "seepage" | "barrier" | "repel";
  title: string;
  caption: string;
  badgeClass: string;
  icon: typeof Droplets;
  imageSrc: string;
  imageAlt: string;
};

const STORY_STAGES: readonly StoryStage[] = [
  {
    id: "seepage",
    title: "01. Slab Seepage",
    caption:
      "Untreated concrete micro-cracks allow standing rainwater to percolate to the ceiling below.",
    badgeClass: "from-[#3B82F6] to-[#2563EB]",
    icon: Droplets,
    imageSrc: "/images/waterproofing/slab-seepage.webp",
    imageAlt:
      "Concrete slab cross-section showing standing rainwater seeping downward through micro-cracks and porous aggregates to cause ceiling drips",
  },
  {
    id: "barrier",
    title: "02. Waterproof Barrier",
    caption:
      "Surface prep and elastomeric/polymer membrane coat seal the porous concrete matrix.",
    badgeClass: "from-[#1B8E9D] to-[#09757F]",
    icon: Shield,
    imageSrc: "/images/waterproofing/waterproof-barrier.webp",
    imageAlt:
      "Concrete slab cross-section showing surface preparation and roller application of an elastomeric polymer membrane sealing micro-cracks",
  },
  {
    id: "repel",
    title: "03. Droplet Deflection",
    caption:
      "Rainwater beads and deflects off the sealed surface while the interior slab stays dry.",
    badgeClass: "from-[#E9BA42] to-[#C69529]",
    icon: Sparkles,
    imageSrc: "/images/waterproofing/droplet-deflection.webp",
    imageAlt:
      "Completed hydrophobic waterproof barrier deflecting rainwater droplets on the terrace surface while keeping the concrete core and ceiling dry below",
  },
] as const;

export function Story() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const pinCardRef = useRef<HTMLDivElement>(null);
  const [activeStageIndex, setActiveStageIndex] = useState(0);

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current || !pinCardRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.to(
          {},
          {
            scrollTrigger: {
              trigger: pinCardRef.current,
              start: "center center",
              end: "+=840",
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              scrub: 0.4,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (!self.isActive && self.progress === 0) {
                  setActiveStageIndex((prev) => (prev === 0 ? prev : 0));
                  return;
                }
                if (!self.isActive && self.progress === 1) {
                  setActiveStageIndex((prev) => (prev === 2 ? prev : 2));
                  return;
                }
                const nextIndex = self.progress < 0.34 ? 0 : self.progress < 0.68 ? 1 : 2;
                setActiveStageIndex((prev) => (prev === nextIndex ? prev : nextIndex));
              },
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  const activeStage = STORY_STAGES[activeStageIndex];
  const progressPercent = activeStageIndex === 0 ? 33 : activeStageIndex === 1 ? 67 : 100;

  return (
    <section
      ref={sectionRef}
      id="story"
      aria-labelledby="story-heading"
      className="py-16 sm:py-20 ref-mint-gradient border-b border-ink/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          headingId="story-heading"
          eyebrow="How Seepage Is Stopped"
          title="From Slab Seepage to a Sealed Barrier"
          subtitle="Explore each stage of the concrete cross-section to see how multi-coat waterproofing stops downward percolation."
        />

        <div
          ref={pinCardRef}
          className="ref-card rounded-2xl sm:rounded-3xl p-4 sm:p-5 grid lg:grid-cols-12 gap-4 sm:gap-5 items-center"
        >
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between gap-2 px-1 text-xs">
              <span className="inline-flex items-center gap-2 rounded-full bg-tealbrand-ice border border-tealbrand/25 text-ink font-semibold px-3 py-1">
                {activeStage.title}
              </span>
              <span className="rounded-full bg-ink text-gold font-mono font-semibold px-2.5 py-1 shrink-0">
                Stage 0{activeStageIndex + 1} / 03
              </span>
            </div>

            <div className="rounded-2xl aspect-[1024/571] relative overflow-hidden bg-ink border border-ink/15">
              {STORY_STAGES.map((stage, idx) => {
                const isActive = idx === activeStageIndex;
                return (
                  <img
                    key={stage.id}
                    src={stage.imageSrc}
                    alt={stage.imageAlt}
                    width={1024}
                    height={571}
                    loading={idx === 0 ? "eager" : "lazy"}
                    decoding="async"
                    aria-hidden={!isActive}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                      isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                    }`}
                  />
                );
              })}
            </div>

            {/* Stage progress bar & quick Prev/Next step switcher for touch screens */}
            <div className="flex items-center justify-between gap-3 px-1">
              <div className="flex-1 h-2 rounded-full bg-tealbrand-ice border border-ink/10 overflow-hidden">
                <div
                  className="h-full ref-gold-gradient transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="flex items-center gap-1.5 lg:hidden">
                <button
                  type="button"
                  aria-label="Previous waterproofing stage"
                  disabled={activeStageIndex === 0}
                  onClick={() => setActiveStageIndex((i) => Math.max(0, i - 1))}
                  className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-ink/15 bg-white text-ink disabled:opacity-40"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next waterproofing stage"
                  disabled={activeStageIndex === STORY_STAGES.length - 1}
                  onClick={() =>
                    setActiveStageIndex((i) => Math.min(STORY_STAGES.length - 1, i + 1))
                  }
                  className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-ink/15 bg-white text-ink disabled:opacity-40"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3" role="tablist" aria-label="Waterproofing process stages">
            {STORY_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isActive = idx === activeStageIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveStageIndex(idx)}
                  className={`w-full min-h-[44px] text-left rounded-2xl p-3.5 sm:p-4 border transition-all ${
                    isActive
                      ? "bg-tealbrand-ice border-tealbrand/55 shadow-sm"
                      : "bg-white border-ink/10 hover:border-tealbrand/30"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br ${stage.badgeClass} text-white flex items-center justify-center shadow-sm shrink-0`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-ink">{stage.title}</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-muted mt-2.5 leading-relaxed">
                    {stage.caption}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

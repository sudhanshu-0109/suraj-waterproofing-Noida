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
  visualNote: string;
};

const STORY_STAGES: readonly StoryStage[] = [
  {
    id: "seepage",
    title: "01. Slab Seepage",
    caption:
      "Untreated concrete micro-cracks allow standing rainwater to percolate to the ceiling below.",
    badgeClass: "from-[#3B82F6] to-[#2563EB]",
    icon: Droplets,
    visualNote: "Technical cross-section schematic • Unprotected porous slab",
  },
  {
    id: "barrier",
    title: "02. Waterproof Barrier",
    caption:
      "Surface prep and elastomeric/polymer membrane coat seal the porous concrete matrix.",
    badgeClass: "from-[#1B8E9D] to-[#09757F]",
    icon: Shield,
    visualNote: "Technical cross-section schematic • Polymer membrane sealing fissures",
  },
  {
    id: "repel",
    title: "03. Droplet Deflection",
    caption:
      "Rainwater beads and deflects off the sealed surface while the interior slab stays dry.",
    badgeClass: "from-[#E9BA42] to-[#C69529]",
    icon: Sparkles,
    visualNote: "Technical cross-section schematic • Hydrophobic protection",
  },
] as const;

function SlabCrossSectionSchematic({ stageId }: { stageId: StoryStage["id"] }) {
  const isSeepage = stageId === "seepage";
  const isBarrier = stageId === "barrier";
  const isRepel = stageId === "repel";

  return (
    <svg
      viewBox="0 0 800 500"
      role="img"
      aria-label={
        isSeepage
          ? "Cross-section showing rainwater seeping through untreated concrete slab micro-cracks to the ceiling below"
          : isBarrier
          ? "Cross-section showing elastomeric waterproof barrier sealing surface pores and cracks over the concrete slab"
          : "Cross-section showing water droplets beading and deflecting off the sealed membrane while concrete underneath remains dry"
      }
      className="w-full h-full block bg-ink"
    >
      <defs>
        <linearGradient id="skyBackdrop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#071E26" />
          <stop offset="65%" stopColor="#0D3440" />
          <stop offset="100%" stopColor="#0A2B37" />
        </linearGradient>
        <linearGradient id="concreteCore" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#64748B" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id="wetConcreteTint" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.22" />
        </linearGradient>
        <linearGradient id="membraneTeal" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#09757F" />
          <stop offset="50%" stopColor="#1B8E9D" />
          <stop offset="100%" stopColor="#09757F" />
        </linearGradient>
        <linearGradient id="standingWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#0284C7" stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id="soffitDry" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
        <linearGradient id="soffitDamp" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>
      </defs>

      {/* Atmospheric backdrop */}
      <rect width="800" height="500" fill="url(#skyBackdrop)" />

      {/* Subtle architectural blueprint grid */}
      <g stroke="#1B8E9D" strokeOpacity="0.1" strokeWidth="1">
        <line x1="160" y1="0" x2="160" y2="500" />
        <line x1="320" y1="0" x2="320" y2="500" />
        <line x1="480" y1="0" x2="480" y2="500" />
        <line x1="640" y1="0" x2="640" y2="500" />
        <line x1="0" y1="125" x2="800" y2="125" />
        <line x1="0" y1="250" x2="800" y2="250" />
        <line x1="0" y1="375" x2="800" y2="375" />
      </g>

      {/* Upper roof parapet wall / curb section on left */}
      <path d="M88 158 L138 158 L138 228 L88 228 Z" fill="#475569" stroke="#94A3B8" strokeOpacity="0.4" />
      <path d="M662 178 L712 178 L712 228 L662 228 Z" fill="#475569" stroke="#94A3B8" strokeOpacity="0.4" />

      {/* Main Reinforced Concrete Roof Slab Cross-Section */}
      <rect x="88" y="228" width="624" height="122" rx="4" fill="url(#concreteCore)" stroke="#94A3B8" strokeOpacity="0.45" />

      {/* Concrete aggregate / pore texture dots */}
      <g fill="#334155" fillOpacity="0.55">
        <circle cx="150" cy="252" r="3" />
        <circle cx="215" cy="296" r="2.5" />
        <circle cx="275" cy="260" r="3.5" />
        <circle cx="345" cy="312" r="2.5" />
        <circle cx="410" cy="255" r="3" />
        <circle cx="485" cy="304" r="3.5" />
        <circle cx="555" cy="264" r="2.5" />
        <circle cx="628" cy="315" r="3" />
        <circle cx="190" cy="322" r="2.5" />
        <circle cx="380" cy="285" r="2" />
        <circle cx="515" cy="248" r="2.5" />
        <circle cx="655" cy="265" r="3" />
      </g>

      {/* Embedded Steel Rebar Bars in Cross-Section */}
      {[180, 290, 400, 510, 620].map((rx) => (
        <g key={rx}>
          <circle cx={rx} cy="308" r="9" fill="#1E293B" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx={rx} cy="308" r="3" fill="#94A3B8" />
        </g>
      ))}

      {/* Lower Interior Ceiling Plaster / Soffit */}
      <rect
        x="88"
        y="350"
        width="624"
        height="22"
        fill={isSeepage ? "url(#soffitDamp)" : "url(#soffitDry)"}
      />

      {/* STAGE 1: Unprotected Seepage */}
      {isSeepage && (
        <>
          {/* Standing water ponding across upper slab */}
          <path
            d="M138 214 Q260 208 400 214 T662 215 L662 228 L138 228 Z"
            fill="url(#standingWater)"
          />
          {/* Rain streaks hitting standing water */}
          <g stroke="#7DD3FC" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.8">
            <line x1="210" y1="108" x2="195" y2="188" />
            <line x1="315" y1="88" x2="300" y2="192" />
            <line x1="435" y1="96" x2="420" y2="196" />
            <line x1="560" y1="110" x2="545" y2="190" />
            <line x1="635" y1="126" x2="624" y2="196" />
          </g>
          {/* Percolation saturation zone inside concrete */}
          <path d="M190 228 L278 228 L266 350 L204 350 Z" fill="url(#wetConcreteTint)" />
          <path d="M358 228 L462 228 L446 350 L374 350 Z" fill="url(#wetConcreteTint)" />
          <path d="M530 228 L612 228 L594 350 L544 350 Z" fill="url(#wetConcreteTint)" />
          {/* Micro-cracks through slab */}
          <g fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round">
            <path d="M234 228 L226 264 L240 296 L228 326 L236 350" />
            <path d="M408 228 L416 260 L398 292 L412 325 L404 350" />
            <path d="M572 228 L560 262 L578 298 L566 330 L570 350" />
          </g>
          {/* Damp ceiling blotches + dripping droplets below */}
          <ellipse cx="236" cy="368" rx="46" ry="8" fill="#1E3A8A" fillOpacity="0.45" />
          <ellipse cx="406" cy="368" rx="54" ry="9" fill="#1E3A8A" fillOpacity="0.52" />
          <ellipse cx="570" cy="368" rx="40" ry="7" fill="#1E3A8A" fillOpacity="0.4" />
          <g fill="#38BDF8">
            <path d="M236 376 C236 376 229 389 229 394 A7 7 0 0 0 243 394 C243 389 236 376 236 376 Z" />
            <path d="M406 382 C406 382 397 399 397 406 A9 9 0 0 0 415 406 C415 399 406 382 406 382 Z" />
            <path d="M570 375 C570 375 564 386 564 391 A6 6 0 0 0 576 391 C576 386 570 375 570 375 Z" />
          </g>
        </>
      )}

      {/* STAGE 2: Waterproof Barrier Application */}
      {isBarrier && (
        <>
          {/* Primer layer & sealed fissure fill */}
          <g fill="none" stroke="#1B8E9D" strokeWidth="2.5" strokeOpacity="0.7" strokeDasharray="4 3">
            <path d="M234 228 L226 264 L240 296" />
            <path d="M408 228 L416 260 L398 292" />
          </g>
          {/* Continuous multi-coat elastomeric/polymer barrier spanning parapet coving and left-to-right */}
          <path
            d="M138 178 L146 178 L146 210 Q146 222 158 222 L530 222 L530 230 L138 230 Z"
            fill="url(#membraneTeal)"
          />
          {/* Crisp top polymer highlight */}
          <path
            d="M146 178 L146 210 Q146 220 158 220 L530 220"
            fill="none"
            stroke="#5EEAD4"
            strokeWidth="2.5"
          />
          {/* Gold fiberglass mesh scrim texture embedded in middle membrane zone */}
          <g stroke="#E9BA42" strokeWidth="1" strokeOpacity="0.65">
            <line x1="210" y1="224" x2="480" y2="224" strokeDasharray="6 4" />
            <line x1="210" y1="227" x2="480" y2="227" strokeDasharray="3 5" />
          </g>
          {/* Contrast edge showing clean ground/primed slab on right prior to second pass */}
          <rect x="530" y="225" width="132" height="5" fill="#94A3B8" fillOpacity="0.65" />
          {/* Roller applicator tool silhouette moving left to right */}
          <rect x="514" y="206" width="38" height="16" rx="6" fill="#E9BA42" />
          <path d="M533 206 L533 176 L584 152" fill="none" stroke="#CBD5E1" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="580" y="142" width="32" height="12" rx="4" transform="rotate(-24 580 142)" fill="#09757F" />
        </>
      )}

      {/* STAGE 3: Complete Barrier + Hydrophobic Droplet Deflection */}
      {isRepel && (
        <>
          {/* Full continuous cured waterproof membrane up both parapet curbs */}
          <path
            d="M138 174 L147 174 L147 209 Q147 218 158 218 L642 218 Q653 218 653 209 L653 184 L662 184 L662 229 L138 229 Z"
            fill="url(#membraneTeal)"
          />
          <path
            d="M147 174 L147 209 Q147 216 158 216 L642 216 Q653 216 653 209 L653 184"
            fill="none"
            stroke="#5EEAD4"
            strokeWidth="2.5"
          />
          {/* Gold accent top hydrophobic seal coat */}
          <line x1="158" y1="214" x2="642" y2="214" stroke="#E9BA42" strokeWidth="1.5" strokeOpacity="0.7" />

          {/* Clean dry soffit glow */}
          <rect x="138" y="372" width="524" height="3" fill="#5EEAD4" fillOpacity="0.45" />

          {/* Incoming rain streaks */}
          <g stroke="#7DD3FC" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.75">
            <line x1="220" y1="88" x2="206" y2="164" />
            <line x1="360" y1="82" x2="346" y2="158" />
            <line x1="505" y1="90" x2="491" y2="165" />
            <line x1="600" y1="102" x2="588" y2="172" />
          </g>

          {/* Deflecting droplet arcs & clean surface water beads (never entering slab) */}
          <g fill="none" stroke="#E9BA42" strokeWidth="2" strokeDasharray="4 4" strokeOpacity="0.85">
            <path d="M210 212 Q245 170 282 200" />
            <path d="M350 212 Q390 165 430 198" />
            <path d="M495 212 Q540 172 586 202" />
          </g>
          <g fill="#BAE6FD">
            <circle cx="284" cy="202" r="5" />
            <circle cx="432" cy="199" r="5.5" />
            <circle cx="588" cy="203" r="5" />
            <ellipse cx="315" cy="211" rx="8" ry="4.5" />
            <ellipse cx="465" cy="211" rx="9" ry="5" />
          </g>
        </>
      )}

      {/* Clean interior dry indicator bar under soffit for Stages 2 & 3 */}
      {!isSeepage && (
        <g fill="#5EEAD4" fillOpacity="0.85">
          <circle cx="400" cy="408" r="14" fill="#09757F" fillOpacity="0.25" stroke="#5EEAD4" strokeWidth="1.5" />
          <path
            d="M394 408 L398 412 L407 403"
            fill="none"
            stroke="#5EEAD4"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}
    </svg>
  );
}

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
            <div className="rounded-2xl aspect-[16/10] relative overflow-hidden bg-ink border border-ink/15">
              <SlabCrossSectionSchematic stageId={activeStage.id} />

              <div className="pointer-events-none absolute top-3 left-3 right-3 sm:left-4 sm:right-4 flex items-center justify-between gap-2 text-[11px]">
                <span className="rounded-full bg-white/95 text-ink font-semibold px-3 py-1 shadow-sm truncate">
                  {activeStage.title}
                </span>
                <span className="rounded-full bg-ink/85 text-gold font-mono font-semibold px-2.5 py-1 border border-white/15 shrink-0">
                  Stage 0{activeStageIndex + 1} / 03
                </span>
              </div>

              <div className="pointer-events-none absolute bottom-3 left-3 right-3 sm:left-4 sm:right-4 flex items-center justify-between gap-2">
                <span className="rounded-lg bg-ink/80 backdrop-blur-sm border border-white/10 px-2.5 py-1 text-[10px] sm:text-[11px] font-medium text-tealbrand-mint truncate">
                  {activeStage.visualNote}
                </span>
              </div>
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

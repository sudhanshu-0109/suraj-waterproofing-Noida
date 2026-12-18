import { useRef, useState } from "react";
import { PROCESS_STEPS } from "../../data/faqs";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { gsap, useGSAP } from "../../lib/gsap";
import { SectionHeader } from "../ui/SectionHeader";

export function Process() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current || !pinWrapRef.current || !trackRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const container = pinWrapRef.current!;
        const track = trackRef.current!;
        const getScrollDistance = () => Math.max(0, track.scrollWidth - container.clientWidth + 48);

        if (getScrollDistance() <= 0) return;

        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "center center",
            end: () => `+=${getScrollDistance() + 200}`,
            pin: true,
            anticipatePin: 1,
            scrub: 0.75,
            invalidateOnRefresh: true,
            onUpdate: (self) => setProgress(self.progress),
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-heading"
      className="py-16 sm:py-20 bg-cream border-b border-ink/10 overflow-hidden"
    >
      <div ref={pinWrapRef} className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          headingId="process-heading"
          eyebrow="How It Works"
          title="Our Waterproofing Inspection and Treatment Process"
          subtitle="Every job begins with an on-site moisture diagnosis before recommending a coating or membrane system."
        />

        <div className="hidden lg:flex items-center justify-center gap-3 mb-8">
          <span className="text-xs font-mono font-semibold text-tealbrand">
            {String(Math.min(6, Math.floor(progress * 6) + 1)).padStart(2, "0")} / 06
          </span>
          <div className="w-40 h-1.5 rounded-full bg-ink/10 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-tealbrand to-gold transition-all duration-75"
              style={{ width: `${Math.max(16, progress * 100)}%` }}
            />
          </div>
        </div>

        <ol
          ref={trackRef}
          className="grid sm:grid-cols-2 gap-5 lg:flex lg:flex-nowrap lg:gap-6 lg:w-max"
        >
          {PROCESS_STEPS.map((item, idx) => {
            const active = progress * 5.2 >= idx - 0.35;
            return (
              <li
                key={item.step}
                className={`ref-card rounded-2xl p-6 lg:w-[300px] shrink-0 transition-all duration-300 ${
                  active ? "border-tealbrand/50 shadow-card-hover" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-tealbrand-light to-tealbrand-dark text-white font-bold text-base shadow-teal">
                    {idx + 1}
                  </span>
                  <span aria-hidden="true" className="text-xs text-ink-muted font-mono">
                    Step {item.step}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-ink mt-5">{item.title}</h3>
                <p className="text-sm text-ink-muted mt-2 leading-relaxed">{item.caption}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

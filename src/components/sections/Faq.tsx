import { useEffect, useRef, useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import { FAQS } from "../../data/faqs";
import type { Faq as FaqEntry } from "../../data/types";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { gsap } from "../../lib/gsap";
import { ContactButton } from "../ui/ContactButton";

function FaqItem({
  id,
  question,
  answer,
  isOpen,
  onToggle,
  reducedMotion,
}: {
  id: string;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  reducedMotion: boolean;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const mountedRef = useRef(false);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    if (!mountedRef.current) {
      mountedRef.current = true;
      el.style.height = isOpen ? "auto" : "0px";
      el.style.opacity = isOpen ? "1" : "0";
      return;
    }

    if (reducedMotion) {
      el.style.height = isOpen ? "auto" : "0px";
      el.style.opacity = isOpen ? "1" : "0";
      return;
    }

    if (isOpen) {
      gsap.killTweensOf(el);
      gsap.fromTo(
        el,
        { height: el.offsetHeight, opacity: 0.4 },
        {
          height: "auto",
          opacity: 1,
          duration: 0.3,
          ease: "power2.out",
          onComplete: () => {
            el.style.height = "auto";
          },
        }
      );
    } else {
      gsap.killTweensOf(el);
      gsap.to(el, {
        height: 0,
        opacity: 0,
        duration: 0.24,
        ease: "power2.inOut",
      });
    }
  }, [isOpen, reducedMotion]);

  return (
    <div className="ref-card rounded-2xl overflow-hidden">
      <h3>
        <button
          type="button"
          id={`${id}-btn`}
          aria-expanded={isOpen}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="w-full min-h-[58px] px-5 py-4 flex items-center justify-between gap-4 text-left text-base font-semibold text-ink hover:bg-tealbrand-ice/60 transition-colors"
        >
          <span>{question}</span>
          <ChevronDown
            aria-hidden="true"
            className={`w-5 h-5 text-tealbrand shrink-0 transition-transform duration-200 ${
              isOpen ? "rotate-180" : "rotate-0"
            }`}
          />
        </button>
      </h3>
      <div
        ref={contentRef}
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-btn`}
        style={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        className="overflow-hidden"
      >
        <p className="px-5 pb-5 text-sm text-ink-muted leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

export function FaqAccordion({ items }: { items: FaqEntry[] }) {
  const reducedMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <FaqItem
          key={item.id}
          id={item.id}
          question={item.q}
          answer={item.a}
          isOpen={openId === item.id}
          onToggle={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
          reducedMotion={reducedMotion}
        />
      ))}
    </div>
  );
}

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Deep Teal CTA card matching reference video frame 15 */}
        <aside className="lg:col-span-4 ref-teal-gradient rounded-3xl p-7 sm:p-8 text-white shadow-card-hover lg:sticky lg:top-24">
          <p className="font-display text-2xl font-bold text-white">Still have questions?</p>
          <p className="text-sm text-tealbrand-mint/90 mt-3 leading-relaxed">
            Send photos of your roof, bathroom, or wall seepage and get clear guidance before booking
            a site visit.
          </p>
          <div className="mt-6">
            <ContactButton
              channel="whatsapp"
              lead={{ source: "faq-sidebar" }}
              label="Book Site Inspection"
              icon={<MessageCircle className="w-4 h-4" aria-hidden="true" />}
              className="w-full rounded-xl ref-gold-gradient hover:brightness-105 text-ink font-semibold px-5 py-3.5 shadow-gold text-sm"
            />
          </div>
        </aside>

        {/* Right FAQ Accordion */}
        <div className="lg:col-span-8">
          <h2
            id="faq-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-ink mb-6"
          >
            Waterproofing FAQs: Leakage, Seepage and Treatment
          </h2>

          <FaqAccordion items={FAQS} />
        </div>
      </div>
    </section>
  );
}

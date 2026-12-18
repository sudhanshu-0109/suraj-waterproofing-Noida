import { useRef, useState } from "react";
import { Compass, MapPin, MessageCircle } from "lucide-react";
import { AREAS, COVERAGE_CENTER, COVERAGE_RADIUS_KM } from "../../data/areas";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { gsap, useGSAP } from "../../lib/gsap";
import { ContactButton } from "../ui/ContactButton";
import { SectionHeader } from "../ui/SectionHeader";

// Staggered label offsets around the Khora hub to prevent text overlap
const LABEL_OFFSETS: Record<string, { dx: number; dy: number; anchor: "start" | "end" | "middle" }> = {
  "khora-village": { dx: -8, dy: 16, anchor: "end" },
  indirapuram: { dx: 12, dy: -5, anchor: "start" },
  "noida-sec-62": { dx: 14, dy: 14, anchor: "start" },
  "vaishali-vasundhara": { dx: -10, dy: -8, anchor: "end" },
  "mayur-vihar": { dx: -10, dy: 4, anchor: "end" },
  "noida-sec-15-50": { dx: 10, dy: 4, anchor: "start" },
  "laxmi-nagar": { dx: -10, dy: 4, anchor: "end" },
  "noida-ext": { dx: 10, dy: 4, anchor: "start" },
  "ghaziabad-city": { dx: 10, dy: 4, anchor: "start" },
  "okhla-jasola": { dx: -10, dy: 4, anchor: "end" },
  "noida-expressway": { dx: 10, dy: 4, anchor: "start" },
  "central-delhi": { dx: 0, dy: -11, anchor: "middle" },
};

export function Areas() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedId, setSelectedId] = useState(AREAS[0].id);

  const selectedArea = AREAS.find((a) => a.id === selectedId) ?? AREAS[0];

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;
      gsap.from(".ncr-pin-item", {
        scale: 0.7,
        opacity: 0,
        duration: 0.45,
        stagger: 0.05,
        ease: "back.out(1.6)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      id="areas"
      aria-labelledby="areas-heading"
      className="py-16 sm:py-20 bg-cream border-b border-ink/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          headingId="areas-heading"
          eyebrow="Find Us"
          title="Waterproofing Services in Khora, Noida and Nearby NCR"
          subtitle={`Primary business location at Khora Village, Noida, with nearby Noida and Delhi NCR localities within an approximate ${COVERAGE_RADIUS_KM} km zone confirmed on enquiry.`}
        />

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 ref-card rounded-3xl p-4 sm:p-6 relative overflow-hidden">
            <div className="flex items-center justify-between text-xs text-ink-muted mb-3">
              <span className="inline-flex items-center gap-1.5 text-tealbrand font-bold">
                <Compass className="w-4 h-4" />
                Centre: {COVERAGE_CENTER.name}
              </span>
              <span className="font-semibold">Approx. {COVERAGE_RADIUS_KM} km Radius</span>
            </div>

            <svg
              viewBox="0 0 640 480"
              className="w-full h-auto rounded-2xl bg-tealbrand-ice border border-tealbrand/20"
              role="img"
              aria-label={`Service coverage map centered on ${COVERAGE_CENTER.name} showing approximately ${COVERAGE_RADIUS_KM} km radius`}
            >
              <defs>
                <radialGradient id="khoraRadiusLight" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#E9BA42" stopOpacity="0.22" />
                  <stop offset="45%" stopColor="#09757F" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#09757F" stopOpacity="0.03" />
                </radialGradient>
              </defs>

              <g stroke="#0A2B37" strokeOpacity="0.06" strokeWidth="1">
                <line x1="160" y1="0" x2="160" y2="480" />
                <line x1="320" y1="0" x2="320" y2="480" />
                <line x1="480" y1="0" x2="480" y2="480" />
                <line x1="0" y1="120" x2="640" y2="120" />
                <line x1="0" y1="240" x2="640" y2="240" />
                <line x1="0" y1="360" x2="640" y2="360" />
              </g>

              <path
                d="M190 15 C202 110, 185 185, 215 270 C235 330, 220 400, 245 465"
                fill="none"
                stroke="#1B8E9D"
                strokeOpacity="0.32"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <text x="150" y="38" fill="#09757F" fillOpacity="0.7" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                Yamuna
              </text>

              <path
                d="M398 18 C390 120, 405 200, 396 290 C390 350, 380 410, 375 465"
                fill="none"
                stroke="#1B8E9D"
                strokeOpacity="0.22"
                strokeWidth="4"
                strokeLinecap="round"
              />

              <circle
                cx="320"
                cy="240"
                r="200"
                fill="url(#khoraRadiusLight)"
                stroke="#09757F"
                strokeOpacity="0.55"
                strokeWidth="1.75"
                strokeDasharray="6 4"
              />
              <circle
                cx="320"
                cy="240"
                r="100"
                fill="none"
                stroke="#09757F"
                strokeOpacity="0.28"
                strokeWidth="1"
                strokeDasharray="3 4"
              />

              <text x="328" y="148" fill="#4F646C" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                10 km
              </text>
              <text x="328" y="52" fill="#09757F" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                ~{COVERAGE_RADIUS_KM} km coverage zone
              </text>

              {AREAS.map((area) => {
                const isSelected = area.id === selectedId;
                const fill =
                  area.isCenter || isSelected ? "#E9BA42" : area.verified ? "#09757F" : "#64748B";
                const off = LABEL_OFFSETS[area.id] ?? { dx: 10, dy: 4, anchor: "start" };
                return (
                  <g
                    key={area.id}
                    className="ncr-pin-item cursor-pointer"
                    onClick={() => setSelectedId(area.id)}
                  >
                    {(isSelected || area.isCenter) && (
                      <circle
                        cx={area.x}
                        cy={area.y}
                        r={isSelected ? 16 : 12}
                        fill="#E9BA42"
                        fillOpacity="0.32"
                      />
                    )}
                    <circle
                      cx={area.x}
                      cy={area.y}
                      r={area.isCenter ? 7.5 : isSelected ? 7 : 5}
                      fill={fill}
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    <text
                      x={area.x + off.dx}
                      y={area.y + off.dy}
                      textAnchor={off.anchor}
                      fill="#0A2B37"
                      fontSize={area.isCenter ? "11.5" : "10.5"}
                      fontWeight={isSelected || area.isCenter ? "700" : "600"}
                      fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
                    >
                      {area.name.split(" (")[0]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="lg:col-span-5 ref-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-tealbrand">
                Nearby Localities (availability confirmed on enquiry)
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                {AREAS.map((area) => {
                  const isSelected = area.id === selectedId;
                  return (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => setSelectedId(area.id)}
                      aria-pressed={isSelected}
                      className={`min-h-[44px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                        isSelected
                          ? "bg-tealbrand text-white shadow-teal"
                          : area.isCenter
                          ? "bg-gold/25 border border-gold text-ink"
                          : "bg-tealbrand-ice border border-ink/10 text-ink hover:bg-tealbrand-mint"
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span>{area.name}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 rounded-2xl bg-tealbrand-ice border border-tealbrand/20 p-5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-ink">{selectedArea.name}</h3>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      selectedArea.verified
                        ? "bg-tealbrand text-white"
                        : "bg-ink text-white"
                    }`}
                  >
                    {selectedArea.isCenter
                      ? "PRIMARY HUB"
                      : selectedArea.verified
                      ? `~${selectedArea.distanceKm} KM • NEARBY`
                      : `~${selectedArea.distanceKm} KM • CONFIRM`}
                  </span>
                </div>
                <p className="text-sm text-ink-muted">
                  <strong className="text-ink">{selectedArea.zone}</strong> —{" "}
                  {selectedArea.isCenter
                    ? "Primary business base in Khora Village, Noida."
                    : `Approx. ${selectedArea.distanceKm} km from Khora Village; inspection availability is confirmed on enquiry.`}
                </p>
                <p className="text-xs text-ink-muted">
                  Sites outside the ~{COVERAGE_RADIUS_KM} km Khora/Noida radius require prior
                  confirmation before inspection scheduling.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-ink/10">
              <ContactButton
                channel="whatsapp"
                lead={{ locality: selectedArea.name, source: `area-${selectedArea.id}` }}
                label={`Check availability in ${selectedArea.name.split(",")[0]}`}
                icon={<MessageCircle className="w-4 h-4" />}
                className="w-full rounded-xl ref-gold-gradient hover:brightness-105 text-ink font-semibold px-5 py-3 shadow-gold text-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

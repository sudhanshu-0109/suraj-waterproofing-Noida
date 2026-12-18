import { useState } from "react";
import {
  ReactCompareSlider,
  ReactCompareSliderHandle,
  ReactCompareSliderImage,
} from "react-compare-slider";
import { Film, MessageCircle } from "lucide-react";
import { FIELD_GALLERY_ITEMS, FIELD_VIDEOS } from "../../data/mediaInventory";
import { PROJECTS } from "../../data/projects";
import { ContactButton } from "../ui/ContactButton";
import { SectionHeader } from "../ui/SectionHeader";

export function Projects() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const project = PROJECTS[activeIdx] ?? PROJECTS[0];

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-16 sm:py-20 bg-white border-b border-ink/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          headingId="projects-heading"
          eyebrow="Site Highlights"
          title="Waterproofing Projects and Site Applications"
          subtitle="Drag the comparison handle to inspect actual surface preparation and waterproof treatment stages from our site archive."
        />

        <div
          className="flex flex-wrap justify-center gap-2.5 mb-8"
          role="tablist"
          aria-label="Project comparisons"
        >
          {PROJECTS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              onClick={() => setActiveIdx(idx)}
              className={`min-h-[44px] px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                idx === activeIdx
                  ? "bg-tealbrand text-white shadow-teal"
                  : "bg-tealbrand-ice border border-ink/10 text-ink hover:bg-tealbrand-mint"
              }`}
            >
              {item.service}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 ref-card rounded-3xl p-3 sm:p-4 overflow-hidden relative">
            <div className="rounded-2xl overflow-hidden aspect-[16/10] border border-ink/10 relative bg-ink">
              <span className="pointer-events-none absolute top-3 left-3 z-20 px-3 py-1 rounded-full text-[11px] font-bold bg-white/95 text-ink shadow-sm">
                Before
              </span>
              <span className="pointer-events-none absolute top-3 right-3 z-20 px-3 py-1 rounded-full text-[11px] font-bold bg-tealbrand text-white shadow-sm">
                After / Treated
              </span>

              <ReactCompareSlider
                className="w-full h-full"
                handle={
                  <ReactCompareSliderHandle
                    buttonStyle={{
                      backgroundColor: "#E9BA42",
                      border: "2px solid #0A2B37",
                      color: "#0A2B37",
                      boxShadow: "0 4px 16px rgba(10,43,55,0.28)",
                    }}
                    linesStyle={{ backgroundColor: "#09757F", width: 2 }}
                  />
                }
                itemOne={
                  <ReactCompareSliderImage
                    src={project.before}
                    alt={`Before waterproofing: ${project.service}`}
                    loading="lazy"
                    decoding="async"
                    style={{ objectFit: "cover", width: "100%", height: "100%" }}
                  />
                }
                itemTwo={
                  <ReactCompareSliderImage
                    src={project.after}
                    alt={`After waterproofing: ${project.service}`}
                    loading="lazy"
                    decoding="async"
                    style={{ objectFit: "cover", width: "100%", height: "100%" }}
                  />
                }
              />
            </div>
          </div>

          <article className="lg:col-span-5 ref-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-widest text-tealbrand">
                  {project.area}
                </span>
                <span className="rounded-full bg-tealbrand text-white px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                  Actual Site Photo
                </span>
              </div>

              <h3 className="text-2xl font-bold text-ink">{project.service}</h3>

              <dl className="space-y-3 text-sm">
                <div className="rounded-xl bg-cream border border-ink/10 p-3.5">
                  <dt className="text-[11px] uppercase tracking-wider text-ink-muted font-bold">
                    Condition
                  </dt>
                  <dd className="text-ink mt-1">{project.problem}</dd>
                </div>
                <div className="rounded-xl bg-cream border border-ink/10 p-3.5">
                  <dt className="text-[11px] uppercase tracking-wider text-ink-muted font-bold">
                    Treatment Applied
                  </dt>
                  <dd className="text-ink mt-1">{project.solution}</dd>
                </div>
                <div className="rounded-xl bg-tealbrand-ice border border-tealbrand/25 p-3.5">
                  <dt className="text-[11px] uppercase tracking-wider text-tealbrand font-bold">
                    Site Observation
                  </dt>
                  <dd className="text-ink font-medium mt-1">{project.result}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 pt-4 border-t border-ink/10">
              <ContactButton
                channel="whatsapp"
                lead={{ service: project.service, source: `project-${project.id}` }}
                label="Enquire about a similar issue"
                icon={<MessageCircle className="w-4 h-4" />}
                className="w-full rounded-xl ref-gold-gradient hover:brightness-105 text-ink font-semibold px-5 py-3 shadow-gold text-sm"
              />
            </div>
          </article>
        </div>

        {/* Field Gallery + On-demand Video Clips */}
        <div className="mt-14 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-ink">Field Work Gallery &amp; Application Clips</h3>
            <span className="text-xs font-semibold text-tealbrand">Actual site photos &amp; videos</span>
          </div>

          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {FIELD_GALLERY_ITEMS.map((item) => (
              <figure
                key={item.id}
                className="ref-card rounded-2xl overflow-hidden flex flex-col"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  width={320}
                  height={200}
                  className="w-full aspect-[16/10] sm:h-32 sm:aspect-auto object-cover"
                />
                <figcaption className="p-3 text-[11px] text-ink font-medium leading-snug">
                  <span className="block text-[10px] text-tealbrand font-bold uppercase tracking-wide mb-0.5">
                    {item.category}
                  </span>
                  {item.title}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FIELD_VIDEOS.map((vid) => {
              const isPlaying = activeVideoId === vid.id;
              return (
                <div key={vid.id} className="ref-card rounded-2xl p-3 space-y-2.5">
                  {isPlaying ? (
                    <video
                      src={vid.src}
                      poster={vid.poster}
                      preload="none"
                      controls
                      autoPlay
                      muted
                      playsInline
                      width={320}
                      height={176}
                      aria-label={vid.title}
                      className="w-full h-44 object-cover rounded-xl bg-ink"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveVideoId(vid.id)}
                      aria-label={`Load site video clip: ${vid.title}`}
                      className="w-full h-44 rounded-xl bg-tealbrand-ice border border-tealbrand/20 hover:border-tealbrand flex flex-col items-center justify-center gap-2 text-ink transition-colors"
                    >
                      <span className="w-11 h-11 rounded-full bg-tealbrand text-white flex items-center justify-center shadow-teal">
                        <Film className="w-5 h-5" />
                      </span>
                      <span className="text-xs font-semibold">Load site video clip</span>
                    </button>
                  )}
                  <div className="px-1">
                    <p className="text-[10px] uppercase tracking-wider text-tealbrand font-bold">
                      {vid.category}
                    </p>
                    <p className="text-xs font-bold text-ink mt-0.5">{vid.title}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

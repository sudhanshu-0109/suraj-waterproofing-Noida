import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, ExternalLink, Info, Star } from "lucide-react";
import { REVIEWS } from "../../data/reviews";
import { SITE } from "../../data/site";
import { track } from "../../lib/analytics";
import { SectionHeader } from "../ui/SectionHeader";

function StarRating({ rating }: { rating: number }) {
  const rounded = Math.max(1, Math.min(5, Math.round(rating)));
  return (
    <div
      className="inline-flex items-center gap-0.5"
      aria-label={`${rounded} out of 5 sample rating`}
    >
      {Array.from({ length: 5 }, (_, idx) => {
        const filled = idx < rounded;
        return (
          <Star
            key={idx}
            aria-hidden="true"
            className={`w-3.5 h-3.5 ${
              filled ? "fill-gold text-gold-deep" : "text-ink/20"
            }`}
          />
        );
      })}
    </div>
  );
}

export function Reviews() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: false });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const verifiedReviews = REVIEWS.filter((r) => r.consent && !r.isSample).slice(0, 4);
  const hasVerifiedReviews = verifiedReviews.length > 0;
  const visibleReviews = hasVerifiedReviews ? verifiedReviews : REVIEWS;

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  if (!hasVerifiedReviews && (!SITE.showSampleReviews || REVIEWS.length === 0)) {
    return null;
  }

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      data-nosnippet={!hasVerifiedReviews ? "" : undefined}
      className="py-16 sm:py-20 ref-mint-gradient border-b border-ink/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          headingId="reviews-heading"
          eyebrow="Client Stories"
          title="What do our customers say?"
          subtitle={
            hasVerifiedReviews
              ? "Verified client feedback across Khora, Noida, and nearby Delhi NCR."
              : "Illustrative customer testimonial cards previewing the service categories covered across Noida and NCR."
          }
        />

        {!hasVerifiedReviews && (
          <div className="flex justify-center mb-8">
            <div className="ref-card rounded-2xl sm:rounded-full px-4 sm:px-5 py-2.5 inline-flex items-center gap-2 text-xs text-center sm:text-left">
              <Info className="w-4 h-4 text-tealbrand shrink-0" />
              <span className="font-bold text-ink">
                Sample Reviews – For Demonstration Only
              </span>
              <span className="text-ink-muted hidden md:inline">
                • Fictional prototype entries; genuine customer reviews will replace these before launch
              </span>
            </div>
          </div>
        )}

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-4 sm:gap-5">
            {visibleReviews.map((review) => {
              const initials = review.name
                .split(" ")
                .slice(0, 2)
                .map((w) => w[0])
                .join("")
                .toUpperCase();

              return (
                <article
                  key={review.id}
                  className="flex-[0_0_92%] sm:flex-[0_0_48%] lg:flex-[0_0_32%] min-w-0 ref-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center rounded-full bg-tealbrand-ice border border-tealbrand/20 px-2.5 py-0.5 text-[11px] font-semibold text-tealbrand">
                        {review.service}
                      </span>
                      {review.isSample || !review.consent ? (
                        <span className="rounded-full bg-cream border border-gold/60 px-2.5 py-0.5 text-[10px] font-semibold text-ink">
                          Demo Sample
                        </span>
                      ) : (
                        <span className="text-ink-muted font-medium">{review.when}</span>
                      )}
                    </div>

                    <div className="mt-3">
                      <StarRating rating={review.rating} />
                    </div>

                    <p className="text-sm text-ink-muted mt-3 leading-relaxed">
                      “{review.text}”
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-ink/10 flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="w-10 h-10 rounded-full bg-tealbrand-ice border border-tealbrand/20 flex items-center justify-center text-xs font-bold text-tealbrand shrink-0"
                    >
                      {initials}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-ink truncate">{review.name}</p>
                      <p className="text-[11px] text-tealbrand truncate">{review.locality}</p>
                    </div>
                    {review.consent && !review.isSample && (
                      <a
                        href={review.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => track("review_link_click", { source: review.id })}
                        className="text-xs font-semibold text-tealbrand hover:underline"
                      >
                        Source
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous review"
              onClick={() => emblaApi?.scrollPrev()}
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-ink/15 bg-white hover:bg-tealbrand-ice text-ink shadow-sm"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Next review"
              onClick={() => emblaApi?.scrollNext()}
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-ink/15 bg-white hover:bg-tealbrand-ice text-ink shadow-sm"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-0.5 ml-1" role="group" aria-label="Review pagination">
              {visibleReviews.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Go to review ${idx + 1}`}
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
          </div>

          {hasVerifiedReviews && SITE.googleProfileUrl ? (
            <a
              href={SITE.googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("review_link_click", { source: "reviews-read-all" })}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-semibold text-tealbrand hover:text-tealbrand-dark"
            >
              <span>Read more reviews on Google</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-ink/10 bg-white text-xs font-medium text-ink-muted">
              Demo testimonials shown • Verified client reviews pending
            </span>
          )}
        </div>
      </div>
    </section>
  );
}

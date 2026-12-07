import { CheckCircle2 } from "lucide-react";
import { BRANDS, BRAND_DISCLAIMER } from "../../data/brands";
import type { Brand } from "../../data/types";
import { Marquee } from "../ui/Marquee";
import { SectionHeader } from "../ui/SectionHeader";

function BrandCard({ brand }: { brand: Brand }) {
  return (
    <div
      className={`rounded-2xl px-5 py-3.5 min-w-[215px] flex items-center justify-between gap-3 transition-colors border ${
        brand.verified
          ? "bg-tealbrand-ice border-tealbrand/45 shadow-sm"
          : "bg-white border-ink/10 hover:border-tealbrand/35 shadow-sm"
      }`}
    >
      <div className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
            brand.verified
              ? "bg-tealbrand text-white"
              : "bg-tealbrand-mint text-tealbrand border border-tealbrand/20"
          }`}
        >
          {brand.name
            .split(" ")
            .slice(0, 2)
            .map((w) => w[0])
            .join("")
            .toUpperCase()}
        </span>
        <span className="font-semibold text-sm text-ink whitespace-nowrap">{brand.name}</span>
      </div>

      {brand.verified ? (
        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-tealbrand bg-white border border-tealbrand/30 px-2 py-0.5 rounded-full whitespace-nowrap">
          <CheckCircle2 className="w-3 h-3" />
          Confirmed
        </span>
      ) : (
        <span className="text-[10px] font-medium text-ink-muted border border-ink/10 bg-cream px-2 py-0.5 rounded-full whitespace-nowrap">
          Market Brand
        </span>
      )}
    </div>
  );
}

export function Brands() {
  const half = Math.ceil(BRANDS.length / 2);
  const rowOne = BRANDS.slice(0, half);
  const rowTwo = BRANDS.slice(half);

  return (
    <section
      id="brands"
      aria-labelledby="brands-heading"
      className="py-14 sm:py-16 bg-white border-b border-ink/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          headingId="brands-heading"
          eyebrow="Materials Landscape"
          title="Waterproofing Brands in India"
          subtitle="Dr. Fixit is our confirmed starting brand; other Indian construction-chemical brands are displayed for reference until confirmed."
        />

        <div className="space-y-4">
          <Marquee
            items={rowOne}
            speedSeconds={34}
            ariaLabel="Waterproofing brands row 1"
            renderItem={(brand) => <BrandCard brand={brand} />}
          />
          <Marquee
            items={rowTwo}
            reverse
            speedSeconds={38}
            ariaLabel="Waterproofing brands row 2"
            renderItem={(brand) => <BrandCard brand={brand} />}
          />
        </div>

        <p className="text-xs text-ink-muted mt-6 text-center max-w-4xl mx-auto leading-relaxed">
          {BRAND_DISCLAIMER}
        </p>
      </div>
    </section>
  );
}

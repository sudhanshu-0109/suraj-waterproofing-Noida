import { AREAS, COVERAGE_CENTER, COVERAGE_RADIUS_KM } from "../../data/areas";
import { FAQS } from "../../data/faqs";
import { SITE } from "../../data/site";

export function StructuredData() {
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE.name,
    description: SITE.tagline,
    telephone: SITE.phone,
    email: SITE.email,
    ...(SITE.isDomainConfigured ? { url: SITE.domain } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Khora Village, Noida",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    areaServed: [
      {
        "@type": "GeoCircle",
        geoMidpoint: {
          "@type": "GeoCoordinates",
          latitude: COVERAGE_CENTER.lat,
          longitude: COVERAGE_CENTER.lng,
        },
        geoRadius: `${COVERAGE_RADIUS_KM * 1000}`,
      },
      ...AREAS.filter((a) => a.verified).map((a) => ({
        "@type": "Place",
        name: a.name,
      })),
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const serializeJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(localBusiness) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
      />
    </>
  );
}

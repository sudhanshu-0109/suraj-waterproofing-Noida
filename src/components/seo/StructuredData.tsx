import { AREAS } from "../../data/areas";
import { FAQS } from "../../data/faqs";
import { LANDING_PAGES, type ServiceLandingPage } from "../../data/landingPages";
import { SERVICES } from "../../data/services";
import { SITE } from "../../data/site";
import type { Faq } from "../../data/types";

type StructuredDataProps = {
  pathname?: string;
  landingPage?: ServiceLandingPage;
  siteUrl?: string;
};

export function StructuredData({
  pathname = "/",
  landingPage,
  siteUrl,
}: StructuredDataProps) {
  const baseUrl = (siteUrl ?? SITE.domain).trim().replace(/\/+$/, "");
  const pageUrl = baseUrl
    ? `${baseUrl}${pathname.startsWith("/") ? pathname : `/${pathname}`}`
    : pathname;

  const orgId = baseUrl ? `${baseUrl}/#organization` : "#organization";
  const websiteId = baseUrl ? `${baseUrl}/#website` : "#website";
  const bizId = baseUrl ? `${baseUrl}/#localbusiness` : "#localbusiness";
  const ogImageUrl = baseUrl ? `${baseUrl}${SITE.ogImagePath}` : SITE.ogImagePath;

  const verifiedPlaces = AREAS.filter((a) => a.verified).map((a) => ({
    "@type": "Place",
    name: a.name,
  }));

  const serviceNodes = SERVICES.map((service) => {
    const serviceUrl = baseUrl ? `${baseUrl}${service.slug}` : service.slug;
    const serviceId = `${serviceUrl}#service`;
    return {
      "@type": "Service",
      "@id": serviceId,
      name: service.seoTitle,
      serviceType: service.title,
      description: service.blurb,
      ...(baseUrl ? { url: serviceUrl } : {}),
      areaServed: verifiedPlaces,
      provider: { "@id": bizId },
    };
  });

  const visibleFaqs: Faq[] = landingPage ? landingPage.faqs : FAQS;

  const postalAddress = {
    "@type": "PostalAddress",
    streetAddress: SITE.streetAddress,
    addressLocality: SITE.locality,
    addressRegion: SITE.state,
    postalCode: SITE.postalCode,
    addressCountry: SITE.country,
  };

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Organization",
      "@id": orgId,
      name: SITE.name,
      ...(baseUrl ? { url: `${baseUrl}/` } : {}),
      logo: ogImageUrl,
      telephone: SITE.phone,
      email: SITE.email,
      address: postalAddress,
      ...(SITE.googleProfileUrl ? { sameAs: [SITE.googleProfileUrl] } : {}),
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: SITE.name,
      ...(baseUrl ? { url: `${baseUrl}/` } : {}),
      inLanguage: "en-IN",
      publisher: { "@id": orgId },
    },
    {
      "@type": "HomeAndConstructionBusiness",
      "@id": bizId,
      name: SITE.name,
      description: SITE.tagline,
      ...(baseUrl ? { url: `${baseUrl}/` } : {}),
      telephone: SITE.phone,
      email: SITE.email,
      image: ogImageUrl,
      logo: ogImageUrl,
      address: postalAddress,
      areaServed: verifiedPlaces,
      knowsAbout: [
        "Terrace and Roof Waterproofing",
        "Bathroom and Toilet Waterproofing",
        "Basement Waterproofing",
        "RCC Water Tank Waterproofing",
        "Industrial and Commercial Waterproofing",
        "Wall Seepage Treatment",
        "Dr. Fixit Waterproofing Systems",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Structural Waterproofing Services",
        itemListElement: serviceNodes.map((svc) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": svc["@id"],
            name: svc.name,
          },
        })),
      },
      parentOrganization: { "@id": orgId },
      ...(SITE.googleProfileUrl ? { sameAs: [SITE.googleProfileUrl] } : {}),
    },
    ...serviceNodes,
  ];

  if (landingPage) {
    const matchedService = SERVICES.find((s) => s.id === landingPage.serviceId);
    const serviceUrl = baseUrl
      ? `${baseUrl}${landingPage.slug}`
      : landingPage.slug;

    graph.push({
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      name: landingPage.seoTitle,
      description: landingPage.seoDescription,
      ...(baseUrl ? { url: serviceUrl } : {}),
      isPartOf: { "@id": websiteId },
      about: matchedService
        ? { "@id": `${serviceUrl}#service` }
        : { "@id": bizId },
      inLanguage: "en-IN",
    });

    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          ...(baseUrl ? { item: `${baseUrl}/` } : { item: "/" }),
        },
        {
          "@type": "ListItem",
          position: 2,
          name: landingPage.breadcrumbLabel,
          ...(baseUrl ? { item: serviceUrl } : { item: landingPage.slug }),
        },
      ],
    });
  } else {
    graph.push({
      "@type": "WebPage",
      "@id": baseUrl ? `${baseUrl}/#webpage` : "#webpage",
      name: "Waterproofing Services in Noida & Delhi NCR | Suraj Kumar Waterproofing",
      description:
        "Suraj Kumar Waterproofing: terrace, roof, bathroom, basement, water tank & industrial waterproofing in Khora, Noida & Delhi NCR. Book a site inspection.",
      ...(baseUrl ? { url: `${baseUrl}/` } : {}),
      isPartOf: { "@id": websiteId },
      about: { "@id": bizId },
      inLanguage: "en-IN",
    });
  }

  if (visibleFaqs.length > 0 && pathname !== "/404.html") {
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: visibleFaqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    });
  }

  const payload = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  const serializeJsonLd = (data: unknown) =>
    JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(payload) }}
    />
  );
}

// Re-export helper count for verification
export const STRUCTURED_DATA_LANDING_COUNT = LANDING_PAGES.length;

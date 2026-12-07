import type { Faq, ProcessStep } from "./types";

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Enquiry",
    caption: "Share your locality and leakage photos via WhatsApp, call, SMS, or email.",
  },
  {
    step: "02",
    title: "Inspection",
    caption: "On-site visit across Delhi NCR to trace moisture paths and slab condition.",
  },
  {
    step: "03",
    title: "Diagnosis",
    caption: "Identify the exact root cause before recommending a chemical or membrane system.",
  },
  {
    step: "04",
    title: "Quote",
    caption: "Clear scope, material specification, and transparent work estimate.",
  },
  {
    step: "05",
    title: "Work",
    caption: "Surface preparation, crack sealing, and controlled layer application.",
  },
  {
    step: "06",
    title: "Handover",
    caption: "Final walkthrough and site cleanup upon completion.",
  },
];

export const FAQS: Faq[] = [
  {
    id: "faq-inspection",
    q: "How do I book a site inspection in Delhi NCR?",
    a: "Tap WhatsApp or Call from any section, or fill out the short enquiry form below with your locality and problem type.",
  },
  {
    id: "faq-photos",
    q: "Should I share photos of the leakage before the visit?",
    a: "Yes. Sending 2–3 clear photos or a short video on WhatsApp helps us prepare the right inspection tools and estimate.",
  },
  {
    id: "faq-tile-breaking",
    q: "Do bathroom repairs always require breaking tiles?",
    a: "Not always. Depending on the leakage source—such as open tile joints or trap seals—localized treatment may be possible after site inspection.",
  },
  {
    id: "faq-materials",
    q: "Which waterproofing materials do you use?",
    a: "Material selection depends on the substrate and exposure, using systems such as elastomeric coatings, PU membranes, grouts, or brick bat coba.",
  },
  {
    id: "faq-areas",
    q: "Which areas around Khora and Noida do you cover?",
    a: "Primary service is centered around Khora Village and Noida within an approximate 20 km radius, including nearby Ghaziabad and East Delhi localities. Distant sites require prior confirmation.",
  },
];

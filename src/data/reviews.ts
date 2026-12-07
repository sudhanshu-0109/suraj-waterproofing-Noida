import type { Review } from "./types";

/**
 * Temporary sample testimonials strictly for prototype demonstration.
 * Easily replaceable with verified Google Business Profile reviews later:
 * set `isSample: false`, `consent: true`, and supply each genuine permalink `url`.
 */
export const REVIEWS: Review[] = [
  {
    id: "sample-terrace-1",
    name: "Rajesh Verma",
    locality: "Indirapuram",
    service: "Terrace Leakage",
    rating: 5,
    when: "Sample Review",
    text: "Our top-floor ceiling used to turn damp every monsoon. After crack cleaning and multi-coat terrace waterproofing, the roof slab stayed dry through heavy rain.",
    url: "#reviews",
    consent: false,
    isSample: true,
  },
  {
    id: "sample-bathroom-2",
    name: "Sunita Sharma",
    locality: "Noida Sector 62",
    service: "Bathroom Seepage",
    rating: 5,
    when: "Sample Review",
    text: "Water was seeping along the adjoining bedroom wall from our common bathroom. The team checked the floor traps and sealed the wet-area joints neatly.",
    url: "#reviews",
    consent: false,
    isSample: true,
  },
  {
    id: "sample-basement-3",
    name: "Anil Gupta",
    locality: "Khora Colony, Noida",
    service: "Basement Dampness",
    rating: 5,
    when: "Sample Review",
    text: "Lower wall paint kept peeling due to moisture rising from the retaining edge. Pressure grouting and protective wall treatment resolved the damp patches cleanly.",
    url: "#reviews",
    consent: false,
    isSample: true,
  },
  {
    id: "sample-tank-4",
    name: "Meena Nair",
    locality: "Vaishali",
    service: "Water Tank Waterproofing",
    rating: 5,
    when: "Sample Review",
    text: "Had seepage around our concrete overhead water tank walls. After emptying, cleaning, and applying the internal tank coating, leakage around the slab edge stopped.",
    url: "#reviews",
    consent: false,
    isSample: true,
  },
  {
    id: "sample-custom-5",
    name: "Vikram Singh",
    locality: "Mayur Vihar",
    service: "Wall & Shaft Seepage",
    rating: 4,
    when: "Sample Review",
    text: "Prompt site visit and clear explanation of why water was entering near the outer plumbing shaft. Work was completed neatly with minimal disruption.",
    url: "#reviews",
    consent: false,
    isSample: true,
  },
];

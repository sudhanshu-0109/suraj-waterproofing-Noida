import bathroomImg from "../assets/img/bathroom-raw-prep.webp";
import basementImg from "../assets/img/basement-retaining-wall.webp";
import customImg from "../assets/img/interior-damp-wall-coat.webp";
import industrialImg from "../assets/img/industrial-tpo-membrane.webp";
import terraceImg from "../assets/img/terrace-service.webp";
import tankImg from "../assets/img/shaft-parapet-coating.webp";
import type { Service } from "./types";

/**
 * All six service categories from the implementation plan.
 * `verified: false` remains until the client confirms each exact method and product claim.
 */
export const SERVICES: Service[] = [
  {
    id: "terrace",
    slug: "/terrace-roof-waterproofing-noida/",
    title: "Terrace and Roof Waterproofing",
    seoTitle: "Terrace and Roof Waterproofing in Noida",
    linkLabel: "Learn more about terrace waterproofing in Noida",
    inspectionButtonLabel: "Get terrace waterproofing inspection",
    blurb: "Protect roof slabs against rain ponding, thermal cracks, and ceiling seepage.",
    points: [
      "Brick bat coba & screed slope correction (assessed on site)",
      "PU, elastomeric coating & APP membrane options",
    ],
    waText: "Terrace and Roof Waterproofing",
    verified: false,
    previewImage: terraceImg,
    previewAlt: "Smooth waterproof elastomeric membrane coating applied across a residential concrete terrace slab, drain, and parapet walls",
  },
  {
    id: "bathroom",
    slug: "/bathroom-waterproofing-noida/",
    title: "Bathroom and Toilet Waterproofing",
    seoTitle: "Bathroom and Toilet Waterproofing",
    linkLabel: "Learn more about bathroom waterproofing in Noida",
    inspectionButtonLabel: "Get bathroom waterproofing inspection",
    blurb: "Seal wet-area sunken slabs, pipe sleeves, and joints to stop wall dampness.",
    points: [
      "Internal waterproofing options before tiling",
      "Localized leakage repair options without tile breaking",
    ],
    waText: "Bathroom and Toilet Waterproofing",
    verified: false,
    previewImage: bathroomImg,
    previewAlt: "Bathroom floor slab and lower walls sealed with waterproof membrane around plumbing traps",
  },
  {
    id: "basement",
    slug: "/basement-waterproofing-noida/",
    title: "Basement Waterproofing",
    seoTitle: "Basement Waterproofing Services",
    linkLabel: "Learn more about basement waterproofing in Noida",
    inspectionButtonLabel: "Get basement waterproofing inspection",
    blurb: "Address groundwater pressure, damp retaining walls, and lower-level seepage.",
    points: [
      "Negative-side and positive-side treatment approaches",
      "Pressure grouting & injection sealing options",
    ],
    waText: "Basement Waterproofing",
    verified: false,
    previewImage: basementImg,
    previewAlt: "Underground basement concrete retaining wall protected with waterproof membrane and drainage sheet",
  },
  {
    id: "water-tank",
    slug: "/water-tank-waterproofing-noida/",
    title: "Water Tank Waterproofing",
    seoTitle: "RCC Water Tank Waterproofing",
    linkLabel: "Learn more about water tank waterproofing in Noida",
    inspectionButtonLabel: "Get water tank waterproofing inspection",
    blurb: "Internal sealing for RCC overhead and underground water storage structures.",
    points: [
      "Overhead & underground RCC water tanks",
      "Internal tank wall & floor slab crack sealing",
    ],
    waText: "Water Tank Waterproofing",
    verified: false,
    previewImage: tankImg,
    previewAlt: "Grey elastomeric waterproof membrane coating applied on a cylindrical concrete water tank",
    // Internal note only — do not publish drinking-water-safe or food-grade claims until exact product is confirmed.
    internalNote: "Product confirmation pending for tank coating suitability.",
  },
  {
    id: "industrial",
    slug: "/industrial-waterproofing-noida/",
    title: "Industrial and Commercial Waterproofing",
    seoTitle: "Industrial and Commercial Waterproofing",
    linkLabel: "Learn more about industrial waterproofing in Noida",
    inspectionButtonLabel: "Get industrial waterproofing inspection",
    blurb: "Large-span roof, podium, and structural joint protection for commercial sites.",
    points: [
      "Factory sheds, podiums & parking areas",
      "Expansion joints & structural waterproofing options",
    ],
    waText: "Industrial and Commercial Waterproofing",
    verified: false,
    previewImage: industrialImg,
    previewAlt: "Large-scale industrial roof deck and HVAC plinths undergoing liquid waterproofing membrane application",
  },
  {
    id: "custom",
    slug: "/wall-seepage-treatment-noida/",
    title: "Custom Waterproofing Solutions",
    seoTitle: "Custom Waterproofing Solutions",
    linkLabel: "Learn more about wall seepage treatment in Noida",
    inspectionButtonLabel: "Get wall seepage waterproofing inspection",
    blurb: "Diagnosis-first waterproofing tailored for balconies, interior walls, and shafts.",
    points: [
      "Site-specific leakage & moisture assessment",
      "Substrate-matched treatment selection after inspection",
    ],
    waText: "Custom Waterproofing Solutions",
    verified: false,
    previewImage: customImg,
    previewAlt: "Tailored waterproofing with fiberglass mesh and liquid membrane around complex pipe and roof junctions",
  },
];

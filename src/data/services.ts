import bathroomImg from "../assets/img/bathroom-raw-prep.webp";
import basementImg from "../assets/img/basement-retaining-wall.webp";
import customImg from "../assets/img/interior-damp-wall-coat.webp";
import industrialImg from "../assets/img/industrial-tpo-membrane.webp";
import terraceImg from "../assets/img/terrace-pu-finished.webp";
import tankImg from "../assets/img/shaft-parapet-coating.webp";
import type { Service } from "./types";

/**
 * All six service categories from the implementation plan.
 * `verified: false` remains until the client confirms each exact method and product claim.
 */
export const SERVICES: Service[] = [
  {
    id: "terrace",
    title: "Terrace and Roof Waterproofing",
    blurb: "Protect roof slabs against rain ponding, thermal cracks, and ceiling seepage.",
    points: [
      "Brick bat coba & screed slope correction",
      "PU, elastomeric coating & APP membrane",
    ],
    waText: "Terrace and Roof Waterproofing",
    verified: false,
    previewImage: terraceImg,
    previewAlt: "Finished polyurethane waterproof coating on an open terrace",
  },
  {
    id: "bathroom",
    title: "Bathroom and Toilet Waterproofing",
    blurb: "Seal wet-area sunken slabs, pipe sleeves, and joints to stop wall dampness.",
    points: [
      "Internal waterproofing before tiling",
      "Leakage repair without tile breaking",
    ],
    waText: "Bathroom and Toilet Waterproofing",
    verified: false,
    previewImage: bathroomImg,
    previewAlt: "Bathroom floor and wall preparation prior to internal waterproofing",
  },
  {
    id: "basement",
    title: "Basement Waterproofing",
    blurb: "Address groundwater pressure, damp retaining walls, and lower-level seepage.",
    points: [
      "Negative-side and positive-side waterproofing",
      "Pressure grouting & injection sealing",
    ],
    waText: "Basement Waterproofing",
    verified: false,
    previewImage: basementImg,
    previewAlt: "Exterior retaining wall treatment in a basement excavation pit",
  },
  {
    id: "water-tank",
    title: "Water Tank Waterproofing",
    blurb: "Internal sealing for RCC overhead and underground water storage structures.",
    points: [
      "Overhead & underground water tanks",
      "Food-grade coating (product confirmation pending)",
    ],
    waText: "Water Tank Waterproofing",
    verified: false,
    previewImage: tankImg,
    previewAlt: "Protective waterproof coating applied on tank and parapet walls",
  },
  {
    id: "industrial",
    title: "Industrial and Commercial Waterproofing",
    blurb: "Large-span roof, podium, and structural joint protection for commercial sites.",
    points: [
      "Factory sheds, podiums & parking areas",
      "Expansion joints & structural waterproofing",
    ],
    waText: "Industrial and Commercial Waterproofing",
    verified: false,
    previewImage: industrialImg,
    previewAlt: "White waterproof membrane sheet installation on a commercial deck",
  },
  {
    id: "custom",
    title: "Custom Waterproofing Solutions",
    blurb: "Diagnosis-first waterproofing tailored for balconies, interior walls, and shafts.",
    points: [
      "Site-specific leakage assessment",
      "Appropriate material selection per substrate",
    ],
    waText: "Custom Waterproofing Solutions",
    verified: false,
    previewImage: customImg,
    previewAlt: "Interior brick wall treated with cementitious waterproofing coat",
  },
];

import groutingAfter from "../assets/img/grouting-sealed-beam.webp";
import groutingBefore from "../assets/img/grouting-packers-ceiling.webp";
import terraceCobaAfter from "../assets/img/terrace-coba-after.webp";
import terraceCobaBefore from "../assets/img/terrace-coba-before.webp";
import terracePuAfter from "../assets/img/terrace-pu-finished.webp";
import terraceDismantlingBefore from "../assets/img/terrace-dismantling.webp";
import type { Project } from "./types";

/**
 * Real site photographs from the client's `media/` archive.
 * Each comparison pairs a genuine deteriorated/pre-treatment terrace or beam condition with its treated result.
 * Locations and outcome notes remain conservative until site-specific details are provided.
 */
export const PROJECTS: Project[] = [
  {
    id: "terrace-pu-system",
    area: "Delhi NCR • Site Archive",
    service: "Terrace Elastomeric / PU Coating",
    problem: "Cracked, soiled screed and rough weathered terrace surface prone to rainwater absorption.",
    solution: "Cleared loose debris, repaired the terrace base, and applied multi-coat grey PU/elastomeric waterproofing up the parapet coving.",
    result: "Continuous seamless waterproof film formed across slab and parapet junctions.",
    before: terraceDismantlingBefore,
    after: terracePuAfter,
    consent: true,
  },
  {
    id: "terrace-coba-prep",
    area: "Delhi NCR • Site Archive",
    service: "Terrace Surface Prep & Treatment",
    problem: "Standing dampness, moss buildup, and deteriorated parapet plaster on an existing brick-bat roof.",
    solution: "Deep surface cleaning, masonry repair along parapet edges, and cementitious base waterproofing.",
    result: "Clean, sealed base layer prepared for protective top-coat waterproofing.",
    before: terraceCobaBefore,
    after: terraceCobaAfter,
    consent: true,
  },
  {
    id: "ceiling-pressure-grouting",
    area: "Delhi NCR • Site Archive",
    service: "Ceiling Crack Pressure Grouting",
    problem: "Active water seepage and honeycombing along an overhead RCC structural beam and slab joint.",
    solution: "Drilled grid of mechanical injection packers for high-pressure grouting, followed by protective seal.",
    result: "Internal voids filled via injection packers and surface sealed over the treated crack line.",
    before: groutingBefore,
    after: groutingAfter,
    consent: true,
  },
];

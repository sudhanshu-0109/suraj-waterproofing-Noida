import basementRetainingWall from "../assets/img/basement-retaining-wall.webp";
import bathroomRawPrep from "../assets/img/bathroom-raw-prep.webp";
import groutingPackersCeiling from "../assets/img/grouting-packers-ceiling.webp";
import groutingSealedBeam from "../assets/img/grouting-sealed-beam.webp";
import industrialBitumenCoat from "../assets/img/industrial-bitumen-coat.webp";
import industrialExpansionJoint from "../assets/img/industrial-expansion-joint.webp";
import industrialMeshSlurry from "../assets/img/industrial-mesh-slurry.webp";
import industrialService from "../assets/img/industrial-service.webp";
import industrialTpoMembrane from "../assets/img/industrial-tpo-membrane.webp";
import interiorDampWallCoat from "../assets/img/interior-damp-wall-coat.webp";
import shaftParapetCoating from "../assets/img/shaft-parapet-coating.webp";
import terraceCobaAfter from "../assets/img/terrace-coba-after.webp";
import terracePondingTest from "../assets/img/terrace-ponding-test.webp";
import terracePuFinished from "../assets/img/terrace-pu-finished.webp";
import terraceService from "../assets/img/terrace-service.webp";
import waterTankService from "../assets/img/water-tank-service.webp";
import type { Faq } from "./types";

export type LandingPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
};

export type TreatmentApproach = {
  name: string;
  summary: string;
};

export type ServiceLandingPage = {
  slug: string;
  serviceId: string;
  primaryKeyword: string;
  breadcrumbLabel: string;
  eyebrow: string;
  h1: string;
  seoTitle: string;
  seoDescription: string;
  directAnswer: string;
  leadSource: string;
  serviceNameForLead: string;
  commonProblems: string[];
  howItOccurs: string;
  treatmentApproaches: TreatmentApproach[];
  whenInspectionNeeded: string;
  photos: LandingPhoto[];
  faqs: Faq[];
  relatedSlugs: string[];
};

export const LANDING_PAGES: ServiceLandingPage[] = [
  {
    slug: "/terrace-roof-waterproofing-noida/",
    serviceId: "terrace",
    primaryKeyword: "Terrace waterproofing in Noida",
    breadcrumbLabel: "Terrace & Roof Waterproofing",
    eyebrow: "Roof & RCC Slab Protection • Khora, Noida & Nearby NCR",
    h1: "Terrace Waterproofing in Noida & Roof Leakage Repair",
    seoTitle: "Terrace & Roof Waterproofing in Noida | Suraj Kumar Waterproofing",
    seoDescription:
      "Terrace waterproofing in Noida and roof leakage repair for RCC slabs, screed cracks, and parapet joints across Khora, Noida & Delhi NCR. Book a site inspection.",
    directAnswer:
      "Terrace waterproofing in Noida stops top-floor ceiling dampness and rainwater seepage by sealing concrete roof cracks, correcting drainage slopes, and forming a continuous waterproof barrier over the RCC slab and parapet coving. Every site in Khora Village, Noida, and nearby Delhi NCR is inspected first so the treatment matches the actual roof condition.",
    leadSource: "terrace-page",
    serviceNameForLead: "Terrace and Roof Waterproofing",
    commonProblems: [
      "Top-floor ceiling dampness, water droplets, or flaking plaster during monsoon rain",
      "Standing rainwater puddles on flat concrete roofs caused by uneven screed slope",
      "Hairline thermal cracks across open RCC terraces and along parapet wall junctions",
      "Moss growth, hollow-sounding brick bat coba, or seepage around rainwater down-take outlets",
    ],
    howItOccurs:
      "Summer heat and winter cooling cause concrete roof slabs and older brick bat coba layers to expand and contract, opening micro-cracks and separating parapet coving joints. Once rainwater stands on low spots or enters open joints around outlets and solar/AC pedestals, moisture percolates downward through porous concrete and emerges on the ceiling below.",
    treatmentApproaches: [
      {
        name: "Surface preparation & crack repair",
        summary:
          "Commonly involves clearing loose screed or moss, V-grooving active slab cracks, and sealing parapet angle fillets before applying any barrier coat.",
      },
      {
        name: "Elastomeric or PU roof coating",
        summary:
          "Flexible liquid-applied membranes (including Dr. Fixit systems where suited) may be recommended after inspection for exposed concrete or tiled roofs without heavy dismantling.",
      },
      {
        name: "Brick bat coba & screed slope correction",
        summary:
          "When water ponding is caused by poor drainage levels, rebuilding or repairing the sloped screed layer may be suggested on site.",
      },
      {
        name: "APP membrane or reinforced mesh slurry",
        summary:
          "Sheet membranes or fiberglass-mesh-reinforced polymer-cement coats may be selected for larger flat roofs or high-movement slab areas.",
      },
    ],
    whenInspectionNeeded:
      "An on-site roof inspection is needed before choosing a system or quoting because the existing screed condition, ponding depth, crack width, and parapet joints determine whether surface coating is sufficient or localized screed dismantling is required. Roof area, material choice, and work duration are assessed on location before sharing an estimate.",
    photos: [
      {
        src: terraceService,
        alt: "White elastomeric waterproof coating applied over a concrete terrace floor, drain outlet, and parapet wall base",
        width: 1088,
        height: 680,
        caption: "Elastomeric coating extended up parapet walls and around the roof drain.",
      },
      {
        src: terracePuFinished,
        alt: "Finished grey polyurethane waterproof coating covering a residential terrace slab and parapet coving",
        width: 1280,
        height: 720,
        caption: "Completed multi-coat grey PU/elastomeric terrace barrier from site archive.",
      },
      {
        src: terraceCobaAfter,
        alt: "Cleaned and cementitious-treated concrete terrace base with repaired parapet wall edges",
        width: 1280,
        height: 720,
        caption: "Base slab and parapet edge preparation prior to protective top-coat sealing.",
      },
      {
        src: terracePondingTest,
        alt: "Water ponding check carried out on a coated concrete terrace slab",
        width: 900,
        height: 1600,
        caption: "Post-application water ponding check on a treated terrace surface.",
      },
    ],
    faqs: [
      {
        id: "terrace-faq-1",
        q: "How can I stop roof leakage during heavy monsoon rain in Noida?",
        a: "Roof leakage is stopped by cleaning loose debris, sealing structural and shrinkage cracks, repairing parapet coving and rain outlets, and applying a continuous waterproof membrane. An on-site inspection determines whether coating over the existing slab works or if damaged screed needs repair first.",
      },
      {
        id: "terrace-faq-2",
        q: "Can terrace waterproofing be done without breaking existing tiles or brick bat coba?",
        a: "Often yes, if the existing tiles or coba layer are firmly bonded and slope toward the drain without trapped water underneath. If tiles are hollow or the screed is saturated, partial dismantling may be recommended after inspection.",
      },
      {
        id: "terrace-faq-3",
        q: "What is the difference between elastomeric coating, PU coating, and brick bat coba?",
        a: "Brick bat coba is a thicker cement-based sloped mortar system used to direct water to drains, while elastomeric and PU coatings form flexible surface films that bridge fine thermal cracks. The suitable option depends on roof traffic, ponding, and existing slab condition.",
      },
      {
        id: "terrace-faq-4",
        q: "Why does ceiling dampness appear even when the terrace looks dry on top?",
        a: "Water trapped inside porous screed or beneath roof tiles continues migrating downward through concrete capillaries long after rain stops. Checking moisture paths and outlet joints on site helps locate the real entry point.",
      },
      {
        id: "terrace-faq-5",
        q: "How are terrace waterproofing cost and work duration decided?",
        a: "Cost and work duration depend on roof area in square feet, surface preparation needs, crack repair volume, and the selected waterproofing system. A clear quote is shared after inspecting the terrace.",
      },
    ],
    relatedSlugs: [
      "/industrial-waterproofing-noida/",
      "/wall-seepage-treatment-noida/",
      "/water-tank-waterproofing-noida/",
    ],
  },
  {
    slug: "/bathroom-waterproofing-noida/",
    serviceId: "bathroom",
    primaryKeyword: "Bathroom waterproofing in Noida",
    breadcrumbLabel: "Bathroom & Toilet Waterproofing",
    eyebrow: "Wet-Area & Sunken Slab Sealing • Khora, Noida & Nearby NCR",
    h1: "Bathroom Waterproofing in Noida & Leakage Repair",
    seoTitle: "Bathroom Waterproofing in Noida | Suraj Kumar Waterproofing",
    seoDescription:
      "Bathroom waterproofing in Noida for sunken slabs, floor traps, pipe sleeves, and bedroom wall dampness across Khora, Noida & Delhi NCR. Request an inspection.",
    directAnswer:
      "Bathroom waterproofing in Noida prevents wet-area moisture from migrating into adjoining bedroom walls and lower-floor ceilings by sealing sunken slabs, floor traps, pipe sleeves, and tile joints. Depending on what the site check reveals, either pre-tile sunken treatment or localized repair without breaking tiles may be recommended.",
    leadSource: "bathroom-page",
    serviceNameForLead: "Bathroom and Toilet Waterproofing",
    commonProblems: [
      "Damp patches, bubbling paint, or efflorescence on the bedroom wall behind a bathroom",
      "Constant water dripping or damp rings on the ceiling of the floor below a toilet",
      "Washout of tile grout joints and hairline gaps around floor drains or WC outlets",
      "Wet-area seepage around concealed mixer valves, wall-mounted pipes, or shower corners",
    ],
    howItOccurs:
      "Daily hot and cold water exposure stresses floor tile grout and the mortar bed inside the sunken slab. When tile joints crack or gaps open around nahani traps and PVC pipe sleeves, water collects beneath the tiles, saturates the brick/concrete filling, and travels sideways into neighbouring dry room walls or downward through the slab.",
    treatmentApproaches: [
      {
        name: "Pre-tile sunken slab waterproofing",
        summary:
          "During renovation or new construction, cleaning the raw RCC sunken slab, sealing pipe sleeves, and applying multi-coat polymer-cement slurry up the lower walls is commonly recommended.",
      },
      {
        name: "Tile-joint & trap-seal repair (non-destructive option)",
        summary:
          "When leakage is traced strictly to open tile joints or loose floor trap collars, raking old grout and sealing with epoxy grout and sealants may be explored after inspection.",
      },
      {
        name: "Pressure grouting for slab joints",
        summary:
          "Where seepage reaches the ceiling below through honeycomb concrete or pipe-core gaps, targeted injection grouting may be assessed on site.",
      },
    ],
    whenInspectionNeeded:
      "An on-site inspection is essential for bathroom seepage because concealed plumbing line leaks and waterproof membrane failures produce very similar damp patches. Checking trap levels, grout condition, and supply/drain lines on location avoids unnecessary tile breaking when localized sealing works—or prevents coating over an active pipe leak.",
    photos: [
      {
        src: bathroomRawPrep,
        alt: "Raw bathroom floor slab and lower brick walls sealed with grey cementitious waterproof coat around plumbing pipes",
        width: 1088,
        height: 680,
        caption: "Wet-area sunken floor and lower wall sealing around floor drains before tiling.",
      },
      {
        src: interiorDampWallCoat,
        alt: "Liquid waterproof membrane and fiberglass mesh applied around plumbing pipe penetrations and brick wall junction",
        width: 1088,
        height: 680,
        caption: "Reinforced mesh and liquid membrane detailing around pipe junctions.",
      },
    ],
    faqs: [
      {
        id: "bathroom-faq-1",
        q: "Can bathroom leakage be repaired without breaking floor tiles?",
        a: "Sometimes yes. If inspection confirms the leakage is entering only through open tile grout joints or an unsealed floor trap collar, localized joint regrouting and trap sealing may stop the seepage. If the sunken bed is waterlogged or a concealed pipe is leaking, tile removal is usually required.",
      },
      {
        id: "bathroom-faq-2",
        q: "Why does bathroom seepage damage the adjoining bedroom wall?",
        a: "Water escaping beneath bathroom tiles travels horizontally through porous brick masonry and plaster along the floor level, appearing as peeling paint or salt deposits on the dry side of the shared wall.",
      },
      {
        id: "bathroom-faq-3",
        q: "How do I know if the leak is from waterproofing failure or a plumbing pipe?",
        a: "Continuous dripping even when the bathroom floor stays dry often points to a pressurized water supply line, while dampness that worsens after showers suggests floor joint, trap, or drain line seepage. An on-site check helps distinguish the two.",
      },
      {
        id: "bathroom-faq-4",
        q: "How high should waterproofing go on bathroom walls?",
        a: "In sunken and shower zones, waterproofing coatings are typically extended up the lower walls and higher around shower mixer areas depending on site layout. Exact height and system details are assessed during inspection.",
      },
      {
        id: "bathroom-faq-5",
        q: "Do you inspect bathrooms in flats across Noida and Indirapuram?",
        a: "Yes, bathroom seepage inspections are available in Khora Village, Noida sectors, Indirapuram, and nearby NCR localities within our approximate 20 km coverage radius, subject to confirmation on enquiry.",
      },
    ],
    relatedSlugs: [
      "/wall-seepage-treatment-noida/",
      "/terrace-roof-waterproofing-noida/",
      "/water-tank-waterproofing-noida/",
    ],
  },
  {
    slug: "/basement-waterproofing-noida/",
    serviceId: "basement",
    primaryKeyword: "Basement waterproofing in Noida",
    breadcrumbLabel: "Basement Waterproofing",
    eyebrow: "Retaining Walls & Substructure • Khora, Noida & Nearby NCR",
    h1: "Basement Waterproofing in Noida & Dampness Treatment",
    seoTitle: "Basement Waterproofing in Noida | Suraj Kumar Waterproofing",
    seoDescription:
      "Basement waterproofing in Noida and dampness treatment for retaining walls, floor slabs, and groundwater seepage across Khora, Noida & Delhi NCR. Book inspection.",
    directAnswer:
      "Basement waterproofing in Noida addresses groundwater pressure, damp retaining walls, and seepage through lower-level concrete joints using positive-side barriers on new builds or negative-side injection grouting and crystalline/cementitious treatments on existing basements. Every basement is inspected on site to check water pressure, wall condition, and joint leakage.",
    leadSource: "basement-page",
    serviceNameForLead: "Basement Waterproofing",
    commonProblems: [
      "Peeling paint, damp patches, or white salt efflorescence along basement retaining walls",
      "Water trickling through cold joints, tie-rod holes, or honeycombed RCC wall pockets",
      "Moisture rising along basement floor-to-wall coving junctions during wet seasons",
      "Musty basement odour and surface condensation linked to persistent wall dampness",
    ],
    howItOccurs:
      "Below-ground retaining walls and raft slabs sit in contact with surrounding soil moisture and seasonal water tables. When exterior membrane protection is absent, damaged, or bypassed at construction joints and form-tie holes, hydrostatic water pressure pushes moisture inward through concrete pores and structural cracks.",
    treatmentApproaches: [
      {
        name: "Positive-side retaining wall protection",
        summary:
          "For accessible exterior walls during construction or excavation, bituminous/polymer membranes and drainage protection sheets are commonly used to block water before it enters concrete.",
      },
      {
        name: "High-pressure injection grouting",
        summary:
          "For existing occupied basements with active crack or joint leakage, drilling injection packers and grouting voids inside the concrete structure may be recommended after inspection.",
      },
      {
        name: "Negative-side crystalline or cementitious barrier",
        summary:
          "When exterior excavation is not feasible, interior surface preparation followed by negative-side waterproofing coats (including Dr. Fixit systems where appropriate) may be evaluated.",
      },
    ],
    whenInspectionNeeded:
      "A site inspection is necessary before proposing basement treatment because active water flow requires injection sealing before surface coatings can hold, and soil-side drainage or adjoining sewer/plumbing seepage must be ruled out. Exact scope, material specification, and cost depend on wall height, moisture pressure, and accessibility.",
    photos: [
      {
        src: basementRetainingWall,
        alt: "Excavated concrete basement retaining wall coated with black waterproof membrane and protective dimpled drainage sheet",
        width: 1088,
        height: 680,
        caption: "Positive-side retaining wall waterproofing membrane and drainage board protection.",
      },
      {
        src: groutingPackersCeiling,
        alt: "Mechanical injection packers installed along a damp concrete ceiling beam for pressure grouting",
        width: 720,
        height: 1280,
        caption: "Injection packers placed along structural crack lines prior to pressure grouting.",
      },
      {
        src: groutingSealedBeam,
        alt: "Concrete beam and slab joint after high-pressure injection grouting and surface sealing",
        width: 720,
        height: 1280,
        caption: "Sealed structural beam section following grouting treatment.",
      },
    ],
    faqs: [
      {
        id: "basement-faq-1",
        q: "Can a leaking basement be waterproofed from the inside without outer excavation?",
        a: "Often yes, through negative-side waterproofing methods such as crack chasing, pressure injection grouting, and specialized interior cementitious or crystalline coatings. Suitability depends on the severity of water pressure, which is checked during inspection.",
      },
      {
        id: "basement-faq-2",
        q: "Why does paint keep peeling off basement walls even after waterproof putty?",
        a: "Water pressure behind the retaining wall pushes dissolved salts through concrete and plaster, detaching ordinary paint and putty from behind. Stopping moisture entry at the wall or joint level is required before repainting.",
      },
      {
        id: "basement-faq-3",
        q: "When is pressure grouting used in basement waterproofing?",
        a: "Pressure grouting is commonly used when active seepage emerges from honeycombed concrete, cold joints, or structural cracks where surface plaster alone cannot withstand water pressure.",
      },
      {
        id: "basement-faq-4",
        q: "What causes dampness specifically along the basement wall-to-floor corner?",
        a: "The wall-to-raft slab junction is a common cold joint where slight structural movement or incomplete joint sealing lets soil moisture seep in. Reinforced coving and joint grouting may be recommended after site review.",
      },
      {
        id: "basement-faq-5",
        q: "Do you inspect commercial and residential basements across Noida?",
        a: "Yes, basement dampness inspections cover Khora Village, Noida sectors, Indirapuram, Vaishali, and nearby NCR areas within ~20 km, with distant sites confirmed on enquiry.",
      },
    ],
    relatedSlugs: [
      "/water-tank-waterproofing-noida/",
      "/industrial-waterproofing-noida/",
      "/wall-seepage-treatment-noida/",
    ],
  },
  {
    slug: "/water-tank-waterproofing-noida/",
    serviceId: "water-tank",
    primaryKeyword: "Water tank waterproofing in Noida",
    breadcrumbLabel: "Water Tank Waterproofing",
    eyebrow: "RCC Overhead & Underground Tanks • Khora, Noida & Nearby NCR",
    h1: "Water Tank Waterproofing in Noida & RCC Tank Leakage Repair",
    seoTitle: "RCC Water Tank Waterproofing in Noida | Suraj Kumar Waterproofing",
    seoDescription:
      "Water tank waterproofing in Noida and leakage repair for overhead and underground RCC water storage tanks across Khora, Noida & Delhi NCR. Book a site check.",
    directAnswer:
      "Water tank waterproofing in Noida seals internal cracks, corner joints, and porous concrete inside overhead and underground RCC water tanks so stored water stops leaking into adjoining walls or roof slabs. Every tank is inspected empty and cleaned before selecting a suitable internal sealing approach.",
    leadSource: "water-tank-page",
    serviceNameForLead: "Water Tank Waterproofing",
    commonProblems: [
      "Continuous wet patches or moss on exterior walls of concrete overhead water tanks",
      "Water level dropping faster than usage or groundwater entering underground RCC sumps",
      "Dampness on the ceiling slab directly beneath a concrete rooftop tank",
      "Cracks along internal tank corners, floor-wall coving, and inlet/outlet pipe sleeves",
    ],
    howItOccurs:
      "RCC water tanks remain under constant water pressure, while external temperature changes and slab vibration stress the tank corners and pipe penetrations. Over time, hairline concrete cracks, deteriorated plaster, or unsealed inlet/outlet sleeves allow stored water to seep outward—or contaminated soil water to seep inward into underground tanks.",
    treatmentApproaches: [
      {
        name: "Tank emptying, descaling & joint preparation",
        summary:
          "Before any coating is evaluated, the tank must be drained, dried, and cleared of loose mortar, algae, and weak surface laitance.",
      },
      {
        name: "Crack & pipe-sleeve sealing",
        summary:
          "Corner angle fillets, structural cracks, and inlet/outlet pipe sleeves are commonly sealed with non-shrink repair mortar or targeted grouting after inspection.",
      },
      {
        name: "Internal polymer-cement or elastomeric tank sealing",
        summary:
          "Multi-coat internal waterproofing systems may be recommended after confirming the tank substrate, usage requirement, and product specification with the property owner.",
      },
    ],
    whenInspectionNeeded:
      "An on-site inspection with the tank drained is needed to check internal plaster soundness, hairline cracks, pipe sleeve gaps, and whether water is leaking through the tank body or an overflow/float-valve pipe. Product selection and curing time are confirmed on site before starting work.",
    photos: [
      {
        src: waterTankService,
        alt: "Grey elastomeric waterproof membrane applied across the exterior surface of a concrete water tank",
        width: 1088,
        height: 680,
        caption: "Elastomeric waterproof barrier coating on a concrete water storage tank.",
      },
      {
        src: shaftParapetCoating,
        alt: "Coated cylindrical concrete water tank structure sealed down to its brick masonry plinth",
        width: 1088,
        height: 680,
        caption: "Protective tank wall and base joint sealing to prevent edge seepage.",
      },
    ],
    faqs: [
      {
        id: "tank-faq-1",
        q: "Does the concrete water tank need to be emptied before inspection and treatment?",
        a: "Yes. While exterior seepage can be observed initially, inspecting internal cracks, floor-wall joints, and pipe sleeves—and applying internal waterproofing—requires the tank to be drained and reasonably dry.",
      },
      {
        id: "tank-faq-2",
        q: "Can underground RCC water tanks leak from outside soil moisture too?",
        a: "Yes. Underground sumps can lose stored water outward through cracks and also absorb surrounding soil or drain water inward when the tank level drops. Negative-side and internal joint sealing are assessed on site.",
      },
      {
        id: "tank-faq-3",
        q: "Why does waterproofing around tank pipe inlets and outlets fail first?",
        a: "Plumbing vibration and thermal expansion create gaps between rigid PVC or GI pipes and concrete walls. Sealing pipe sleeves with appropriate repair mortar and collars is essential during tank treatment.",
      },
      {
        id: "tank-faq-4",
        q: "How long does water tank waterproofing take before refilling?",
        a: "Preparation, application, and curing time depend on tank size, crack repair scope, and the selected material's drying requirement. Expected timelines are confirmed after inspecting the tank.",
      },
      {
        id: "tank-faq-5",
        q: "How do I book an RCC water tank check in Noida or nearby NCR?",
        a: "Share your tank type (overhead or underground), approximate capacity, and locality on WhatsApp or call +91 62093 78221 to schedule an inspection.",
      },
    ],
    relatedSlugs: [
      "/basement-waterproofing-noida/",
      "/terrace-roof-waterproofing-noida/",
      "/bathroom-waterproofing-noida/",
    ],
  },
  {
    slug: "/industrial-waterproofing-noida/",
    serviceId: "industrial",
    primaryKeyword: "Industrial waterproofing in Noida",
    breadcrumbLabel: "Industrial & Commercial Waterproofing",
    eyebrow: "Factory Sheds, Podiums & Expansion Joints • Noida & Delhi NCR",
    h1: "Industrial Waterproofing in Noida & Commercial Structural Protection",
    seoTitle: "Industrial & Commercial Waterproofing in Noida | Suraj Kumar Waterproofing",
    seoDescription:
      "Industrial waterproofing in Noida for factory roofs, podium slabs, expansion joints, and commercial decks across Noida & Delhi NCR. Schedule a site inspection.",
    directAnswer:
      "Industrial waterproofing in Noida protects large-span commercial roofs, warehouse decks, podium slabs, parking areas, and structural expansion joints from water ingress and concrete deterioration. Every industrial or commercial facility is inspected on site to match the waterproofing system to structural movement, equipment plinths, and drainage layout.",
    leadSource: "industrial-page",
    serviceNameForLead: "Industrial and Commercial Waterproofing",
    commonProblems: [
      "Water dripping across wide factory bays, commercial ceilings, or basement parking decks",
      "Expansion joint leakage where adjoining structural slabs move with thermal shifts",
      "Seepage around rooftop HVAC bases, chiller plinths, metal gutters, and skylights",
      "Deteriorated podium waterproofing beneath heavy traffic or landscaped commercial slabs",
    ],
    howItOccurs:
      "Large commercial roofs and podium decks undergo significant thermal expansion and structural load movement. When expansion joint fillers age, membrane seams lift around HVAC equipment bases, or podium drainage clogs, rainwater enters wide slab sections and travels along reinforcement and service conduits.",
    treatmentApproaches: [
      {
        name: "Expansion joint waterproofing",
        summary:
          "Cleaning deteriorated joint fillers, installing backing rods, and applying flexible joint sealants or expansion joint tapes may be recommended after structural inspection.",
      },
      {
        name: "TPO, APP, or liquid-applied roof membranes",
        summary:
          "Hot-air welded sheet membranes, bituminous systems, or reinforced elastomeric coatings may be evaluated for large industrial roof decks and gutter channels.",
      },
      {
        name: "Reinforced mesh & polymer-cement podium coats",
        summary:
          "Fiberglass-mesh-reinforced slurry coats and protective screeds are commonly used across wet commercial zones, equipment plinths, and parapet junctions.",
      },
    ],
    whenInspectionNeeded:
      "Commercial and industrial sites require an on-site technical survey to measure deck area, review expansion joint width, inspect equipment plinth detailing, and assess access constraints. Quotations, material specifications, and phased work schedules are prepared after visiting the facility.",
    photos: [
      {
        src: industrialService,
        alt: "Large industrial roof deck with HVAC units undergoing grey and white liquid waterproofing roller application",
        width: 1088,
        height: 680,
        caption: "Commercial roof deck and equipment plinth waterproofing application.",
      },
      {
        src: industrialTpoMembrane,
        alt: "Industrial roof deck and HVAC equipment bases sealed with grey liquid membrane",
        width: 1088,
        height: 680,
        caption: "Detail sealing around rooftop service plinths and parapet boundaries.",
      },
      {
        src: industrialMeshSlurry,
        alt: "Fiberglass reinforcing mesh embedded into grey polymer-cement waterproofing slurry on a roof deck",
        width: 1280,
        height: 960,
        caption: "Fiberglass mesh reinforcement embedded into polymer-cement slurry coat.",
      },
      {
        src: industrialExpansionJoint,
        alt: "Prepared structural expansion joint channel on a commercial slab prior to joint sealing",
        width: 900,
        height: 1600,
        caption: "Structural expansion joint channel preparation from site archive.",
      },
    ],
    faqs: [
      {
        id: "industrial-faq-1",
        q: "How is expansion joint leakage repaired in commercial buildings?",
        a: "Expansion joint leakage is treated by removing failed filler material, cleaning joint edges, inserting compressible backing where required, and installing flexible joint sealants or joint-bridging membranes suited to expected slab movement.",
      },
      {
        id: "industrial-faq-2",
        q: "Can industrial roof waterproofing be scheduled without halting daily operations?",
        a: "In many facilities, roof and podium deck work can be phased zone by zone to minimize disruption below. Access and scheduling requirements are planned during the initial site inspection.",
      },
      {
        id: "industrial-faq-3",
        q: "What causes leakage around rooftop HVAC units and metal gutter channels?",
        a: "Equipment vibration, sheet overlap gaps, and standing water in roof gutters create concentrated stress points. Reinforced liquid membranes or properly welded detailing around plinths are commonly used to seal these transitions.",
      },
      {
        id: "industrial-faq-4",
        q: "Do you handle commercial waterproofing in Noida Sectors 62, 63, and industrial zones?",
        a: "Yes, Noida Sectors 62 and 63 sit within our primary ~20 km coverage radius from Khora Village. Commercial sites in wider NCR industrial zones are confirmed upon enquiry.",
      },
      {
        id: "industrial-faq-5",
        q: "What information helps before an industrial waterproofing site visit?",
        a: "Sharing approximate square footage, roof or podium type, photos of active seepage points, and your sector/locality helps us prepare the site assessment.",
      },
    ],
    relatedSlugs: [
      "/terrace-roof-waterproofing-noida/",
      "/basement-waterproofing-noida/",
      "/wall-seepage-treatment-noida/",
    ],
  },
  {
    slug: "/wall-seepage-treatment-noida/",
    serviceId: "custom",
    primaryKeyword: "Wall seepage treatment in Noida",
    breadcrumbLabel: "Wall Seepage Treatment",
    eyebrow: "Interior Walls, Balconies & Plumbing Shafts • Khora, Noida & Nearby NCR",
    h1: "Wall Seepage Treatment in Noida & Plumbing Shaft Leakage Repair",
    seoTitle: "Wall Seepage Treatment in Noida | Suraj Kumar Waterproofing",
    seoDescription:
      "Wall seepage treatment in Noida for damp interior walls, peeling paint, balcony floors, and plumbing shaft leakage across Khora, Noida & Delhi NCR.",
    directAnswer:
      "Wall seepage treatment in Noida targets the actual moisture entry point—such as exterior facade cracks, plumbing shaft junctions, balcony floor joints, or rising damp—rather than merely repainting over wet interior plaster. An on-site diagnosis identifies where water is entering so the right substrate-matched barrier can be applied.",
    leadSource: "wall-seepage-page",
    serviceNameForLead: "Wall Seepage and Custom Waterproofing",
    commonProblems: [
      "Dampness, blistering paint, or salt flaking along interior bedroom and living-room walls",
      "Moisture stains appearing around vertical plumbing shafts and pipe-duct walls",
      "Balcony water seeping into adjacent room thresholds or lower exterior ceilings",
      "Wind-driven rainwater soaking through exterior brick or plastered wall cracks",
    ],
    howItOccurs:
      "Interior wall dampness is almost always a symptom of moisture entering elsewhere—through exterior plaster cracks during rain, unsealed gaps around shaft pipes, leaky balcony tiles, or adjacent wet-room floors. Once moisture enters masonry, capillary action pulls it upward and sideways, causing paint and POP to peel repeatedly.",
    treatmentApproaches: [
      {
        name: "Plumbing shaft & pipe-junction sealing",
        summary:
          "Cleaning around complex pipe clusters and applying fiberglass-mesh-reinforced liquid membranes or non-shrink mortar fillets is commonly recommended where shaft seepage occurs.",
      },
      {
        name: "Exterior crack & facade barrier coating",
        summary:
          "For rain-driven wall dampness, filling exterior masonry cracks and applying flexible waterproof exterior coatings may be evaluated after inspection.",
      },
      {
        name: "Damp-wall plaster removal & substrate treatment",
        summary:
          "Where salt-damaged interior plaster cannot hold paint, stripping affected plaster down to brick/concrete and applying damp-resisting barrier coats before replastering may be advised.",
      },
    ],
    whenInspectionNeeded:
      "Inspection is critical for wall seepage because treating only the visible indoor damp patch fails if water continues entering from an outer shaft, neighbouring bathroom, or exterior wall crack. Moisture paths, plaster soundness, and plumbing condition are checked on site before quoting.",
    photos: [
      {
        src: interiorDampWallCoat,
        alt: "Fiberglass mesh and grey waterproof membrane sealed around multi-pipe wall and floor shaft penetrations",
        width: 1088,
        height: 680,
        caption: "Reinforced mesh and liquid membrane treatment around pipe shaft penetrations.",
      },
      {
        src: industrialBitumenCoat,
        alt: "Protective dark waterproofing coat applied along a structural wall and floor junction",
        width: 1280,
        height: 720,
        caption: "Substrate-matched protective coating applied along vulnerable wall junctions.",
      },
    ],
    faqs: [
      {
        id: "wall-faq-1",
        q: "Why does interior wall paint keep bubbling even after waterproof putty?",
        a: "Waterproof putty cannot stop active moisture pressure coming from behind the brick or concrete wall. Unless the source—such as an exterior crack, plumbing shaft, or adjacent bathroom—is sealed, dampness will push new paint off again.",
      },
      {
        id: "wall-faq-2",
        q: "How is plumbing shaft leakage fixed in multi-storey flats?",
        a: "Shaft leakage requires inspecting pipe joints, sleeve collars, and mortar gaps inside the duct. Sealing cracks and reinforcing pipe penetrations with mesh and liquid membrane is commonly recommended after checking plumbing lines.",
      },
      {
        id: "wall-faq-3",
        q: "Can balcony floor leakage cause dampness inside the adjacent room?",
        a: "Yes. Rainwater or washing water on balconies often seeps through open tile joints or door threshold gaps and travels into the adjoining room's flooring and lower wall plaster.",
      },
      {
        id: "wall-faq-4",
        q: "Do I need to wait for the wall to dry before waterproofing?",
        a: "Depending on the chosen treatment, surface moisture levels matter—especially for exterior coatings and final repainting. During inspection, we advise on drying time and sequence before work starts.",
      },
      {
        id: "wall-faq-5",
        q: "Which Noida and NCR areas do you visit for wall seepage checks?",
        a: "We inspect residential and commercial properties around Khora Village, Noida sectors, Indirapuram, Vaishali, Vasundhara, and nearby East Delhi localities within an approximate 20 km radius.",
      },
    ],
    relatedSlugs: [
      "/bathroom-waterproofing-noida/",
      "/terrace-roof-waterproofing-noida/",
      "/basement-waterproofing-noida/",
    ],
  },
];

export function getLandingPageByPath(pathname: string): ServiceLandingPage | undefined {
  const normalized = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return LANDING_PAGES.find((page) => page.slug === normalized);
}

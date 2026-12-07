import type { Brand } from "./types";

/**
 * Curated Indian waterproofing and construction-chemical brands.
 * `verified: true` marks Dr. Fixit as the confirmed starting brand.
 * All other brands remain clearly distinguished as market-available brands until confirmed.
 */
export const BRANDS: Brand[] = [
  { name: "Dr. Fixit", verified: true, note: "Confirmed" },
  { name: "Sika", verified: false },
  { name: "Fosroc", verified: false },
  { name: "Asian Paints SmartCare", verified: false },
  { name: "Berger HomeShield", verified: false },
  { name: "CICO", verified: false },
  { name: "MYK Arment", verified: false },
  { name: "MYK Laticrete", verified: false },
  { name: "STP Limited", verified: false },
  { name: "Ardex Endura", verified: false },
  { name: "MAPEI", verified: false },
  { name: "Saint-Gobain Weber", verified: false },
  { name: "UltraTech", verified: false },
  { name: "MC-Bauchemie", verified: false },
  { name: "Sunanda Speciality Coatings", verified: false },
  { name: "Penetron", verified: false },
  { name: "Kryton", verified: false },
  { name: "Bostik", verified: false },
  { name: "Choksey Chemicals", verified: false },
  { name: "Perma Construction Aids", verified: false },
  { name: "XCHEM", verified: false },
  { name: "Zydex", verified: false },
];

export const BRAND_DISCLAIMER =
  "All brand names and logos belong to their respective owners. Their display is for identification and informational purposes only. Suraj Kumar Waterproofing is not claiming official dealership or distributor status.";

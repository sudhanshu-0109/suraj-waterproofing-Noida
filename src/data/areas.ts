import type { Area } from "./types";

export const COVERAGE_CENTER = {
  name: "Khora Village, Noida",
  lat: 28.628,
  lng: 77.345,
} as const;

export const COVERAGE_RADIUS_KM = 20;

// SVG map projection anchored at (320, 240) = Khora Village, Noida
// Scale: 1 km ≈ 10.0 px -> 20 km circle = 200 px radius inside 640x480 viewBox
const CENTER_X = 320;
const CENTER_Y = 240;
const PX_PER_KM = 10.0;

function projectFromKhora(lat: number, lng: number): { x: number; y: number; distanceKm: number } {
  const dLatKm = (lat - COVERAGE_CENTER.lat) * 111.0;
  const dLngKm = (lng - COVERAGE_CENTER.lng) * 97.7;
  const distanceKm = Math.round(Math.hypot(dLatKm, dLngKm) * 10) / 10;
  return {
    x: Math.round(CENTER_X + dLngKm * PX_PER_KM),
    y: Math.round(CENTER_Y - dLatKm * PX_PER_KM),
    distanceKm,
  };
}

function makeArea(
  id: string,
  name: string,
  zone: string,
  lat: number,
  lng: number,
  verified: boolean,
  isCenter = false
): Area {
  const { x, y, distanceKm } = projectFromKhora(lat, lng);
  return { id, name, zone, x, y, distanceKm, verified, isCenter };
}

/**
 * Editable Delhi NCR localities verified within ~20 km of Khora Village, Noida.
 * Areas outside the 20 km radius require prior confirmation before booking.
 */
export const AREAS: Area[] = [
  makeArea("khora-village", "Khora Village, Noida", "Primary Hub", 28.628, 77.345, true, true),
  makeArea("indirapuram", "Indirapuram, Ghaziabad", "Ghaziabad", 28.641, 77.371, true),
  makeArea("noida-sec-62", "Noida Sector 62 & 63", "Noida", 28.627, 77.374, true),
  makeArea("vaishali-vasundhara", "Vaishali & Vasundhara", "Ghaziabad", 28.649, 77.349, true),
  makeArea("mayur-vihar", "Mayur Vihar & Patparganj", "East Delhi", 28.610, 77.295, true),
  makeArea("noida-sec-15-50", "Noida Sectors 15–18 & 50", "Noida", 28.575, 77.335, true),
  makeArea("laxmi-nagar", "Laxmi Nagar & Preet Vihar", "East Delhi", 28.631, 77.278, true),
  makeArea("noida-ext", "Noida Extension (Gr. Noida W)", "Noida West", 28.605, 77.445, false),
  makeArea("ghaziabad-city", "Ghaziabad City / Crossing", "Ghaziabad", 28.669, 77.442, false),
  makeArea("okhla-jasola", "Okhla, Jasola & Sarita Vihar", "South-East Delhi", 28.545, 77.285, false),
  makeArea("noida-expressway", "Noida Expressway (Sec 93–137)", "Noida", 28.515, 77.395, false),
  makeArea("central-delhi", "Central Delhi (ITO / CP)", "Central Delhi", 28.631, 77.218, false),
];

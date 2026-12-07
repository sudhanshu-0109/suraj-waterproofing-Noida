# Waterproofing AI Visual Asset Requirements

During the visual upgrade build on **2026-12-07**, the configured image generation backend (`gemini-3.1-flash-image`) returned `UNAVAILABLE (HTTP 503): No capacity available on the server`.

Rather than substituting generic stock photography or fabricating assets, the site uses structured architectural SVG cross-section schematics in `Story.tsx` and existing site-archive WebP photographs in `Services.tsx`. Once image generation capacity recovers or studio assets are supplied, drop the 9 optimized WebP files below into `public/images/waterproofing/`.

## Technical Specifications
- **Directory:** `public/images/waterproofing/`
- **Format:** `.webp` (lossy q=82-86, metadata stripped)
- **Aspect Ratio / Resolution:** `16:10` (`1280x800` px)
- **Target File Size:** `<= 120 KB` each
- **Visual Style:** Clean architectural-engineering visualization and daylight construction photography harmonizing with `#09757F` (Teal), `#0D4A54` (Deep Teal), `#E9BA42` (Gold Accent), `#0A2B37` (Ink Navy), and `#FDF9F3` (Cream).
- **Strict Constraints:** No text labels, no watermarks, no company logos, and no callout arrows baked inside the image.

---

## 1. Three-Step Process Stage Assets (`src/components/sections/Story.tsx`)
All three images should share an identical `16:10` perspective cross-section angle, slab thickness, concrete texture, rebar cross-sections, parapet curb, and ceiling soffit proportions:

1. **`slab-seepage.webp`**
   - Standing rainwater on untreated concrete roof terrace surface.
   - Fine visible cracks and concrete pores in the slab matrix with water percolation downward.
   - Damp staining and small droplets forming on the ceiling underside.

2. **`waterproof-barrier.webp`**
   - Same cross-section showing surface prep and continuous `#09757F` elastomeric/polymer waterproof membrane bonding over cleaned concrete.
   - Visible polymer protective coating sealing micro-cracks and pores with contrast between raw concrete and treated zone.

3. **`droplet-deflection.webp`**
   - Continuous cured teal waterproof membrane over the full roof slab and parapet coving.
   - Raindrops beading and deflecting away from the sealed membrane while internal concrete and lower ceiling remain 100% dry.

---

## 2. Six Waterproofing Service Category Assets (`src/data/services.ts`)
Replace the archive preview imports in `src/data/services.ts` with these 6 unique category images:

4. **`terrace-roof.webp`** — Modern flat concrete building rooftop terrace with fresh elastomeric/PU waterproof membrane over parapet coving and roof drain detail.
5. **`bathroom-toilet.webp`** — Modern residential bathroom sunken slab and lower shower wall sealed with uniform pre-tile cementitious polymer waterproofing membrane and pipe-sleeve collar sealing.
6. **`basement-waterproofing.webp`** — Underground reinforced concrete basement retaining walls and slab joint sealed with protective waterproofing membrane against soil/groundwater infiltration.
7. **`water-tank.webp`** — Clean RCC overhead/underground water tank interior with chamfered corner fillets and smooth hygienic food-grade interior waterproofing coat.
8. **`industrial-commercial.webp`** — Large commercial/industrial concrete roof deck featuring white reflective TPO/elastomeric waterproofing membrane seams around HVAC plinths and expansion joints.
9. **`custom-waterproofing.webp`** — Waterproofing specialist inspecting an exterior concrete wall/balcony shaft junction with diagnostic tools for tailored seepage treatment.

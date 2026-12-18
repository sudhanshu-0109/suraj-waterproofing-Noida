import bitumenCoat from "../assets/img/industrial-bitumen-coat.webp";
import expansionJoint from "../assets/img/industrial-expansion-joint.webp";
import industrialTpoMembrane from "../assets/img/industrial-tpo-membrane.webp";
import meshSlurry from "../assets/img/industrial-mesh-slurry.webp";
import pondingTest from "../assets/img/terrace-ponding-test.webp";
import dismantling from "../assets/img/terrace-dismantling.webp";
import commercialCoated from "../assets/img/terrace-commercial-coated.webp";
import groutingPackers from "../assets/img/grouting-packers-ceiling.webp";

export type MediaAssetItem = {
  id: string;
  category:
    | "Terrace"
    | "Roof Treatment"
    | "Bathroom"
    | "Basement"
    | "Industrial & Commercial"
    | "Pressure Grouting"
    | "Site Work";
  title: string;
  sourceFile: string;
  type: "image" | "video";
  src: string;
  poster?: string;
};

export const FIELD_GALLERY_ITEMS: MediaAssetItem[] = [
  {
    id: "field-commercial-roof",
    category: "Roof Treatment",
    title: "Reflective White Elastomeric Roof Deck",
    sourceFile: "media/IMG-20261202-WA0055.jpg",
    type: "image",
    src: commercialCoated,
  },
  {
    id: "field-mesh-slurry",
    category: "Industrial & Commercial",
    title: "Fiberglass Mesh & Polymer Slurry Coat",
    sourceFile: "media/IMG-20261202-WA0077.jpg",
    type: "image",
    src: meshSlurry,
  },
  {
    id: "field-bitumen",
    category: "Industrial & Commercial",
    title: "Liquid Bituminous Membrane Application",
    sourceFile: "media/IMG-20261202-WA0045.jpg",
    type: "image",
    src: bitumenCoat,
  },
  {
    id: "field-expansion-joint",
    category: "Industrial & Commercial",
    title: "Structural Expansion Joint Preparation",
    sourceFile: "media/IMG-20261202-WA0095.jpg",
    type: "image",
    src: expansionJoint,
  },
  {
    id: "field-ponding",
    category: "Terrace",
    title: "Water Ponding Check on Coated Terrace",
    sourceFile: "media/IMG-20261202-WA0098.jpg",
    type: "image",
    src: pondingTest,
  },
  {
    id: "field-dismantling",
    category: "Site Work",
    title: "Old Screed Hacking & Terrace Prep",
    sourceFile: "media/IMG-20261202-WA0076.jpg",
    type: "image",
    src: dismantling,
  },
];

export const FIELD_VIDEOS: MediaAssetItem[] = [
  {
    id: "vid-tpo-weld",
    category: "Industrial & Commercial",
    title: "Automated Hot-Air Membrane Seam Welding",
    sourceFile: "media/VID-20261202-WA0099.mp4",
    type: "video",
    src: "/videos/tpo-seam-welding.mp4",
    poster: industrialTpoMembrane,
  },
  {
    id: "vid-mesh-slurry",
    category: "Terrace",
    title: "Reinforced Polymer-Cement Slurry Layer",
    sourceFile: "media/VID-20261202-WA0083.mp4",
    type: "video",
    src: "/videos/mesh-slurry-application.mp4",
    poster: meshSlurry,
  },
  {
    id: "vid-grouting",
    category: "Pressure Grouting",
    title: "High-Pressure Ceiling Packer Grouting",
    sourceFile: "media/VID-20261202-WA0086.mp4",
    type: "video",
    src: "/videos/pressure-grouting.mp4",
    poster: groutingPackers,
  },
  {
    id: "vid-gutter",
    category: "Roof Treatment",
    title: "Liquid Membrane Channel Waterproofing",
    sourceFile: "media/VID-20261202-WA0070.mp4",
    type: "video",
    src: "/videos/gutter-membrane-coat.mp4",
    poster: commercialCoated,
  },
];

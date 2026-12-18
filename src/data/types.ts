export type Service = {
  id: string;
  slug: string;
  title: string;
  seoTitle: string;
  linkLabel: string;
  inspectionButtonLabel: string;
  blurb: string;
  points: string[];
  waText: string;
  verified: boolean;
  previewImage: string;
  previewAlt: string;
  internalNote?: string;
};

export type Brand = {
  name: string;
  logo?: string;
  verified: boolean;
  note?: string;
};

export type Project = {
  id: string;
  area: string;
  service: string;
  problem: string;
  solution: string;
  result: string;
  before: string;
  after: string;
  consent: boolean;
};

export type Review = {
  id: string;
  name: string;
  locality: string;
  service: string;
  rating: number;
  when: string;
  text: string;
  url: string;
  consent: boolean;
  isSample?: boolean;
};

export type Area = {
  id: string;
  name: string;
  x: number;
  y: number;
  distanceKm: number;
  zone: string;
  verified: boolean;
  isCenter?: boolean;
};

export type Faq = {
  id: string;
  q: string;
  a: string;
};

export type ProcessStep = {
  step: string;
  title: string;
  caption: string;
};

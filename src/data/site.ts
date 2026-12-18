const configuredDomain = import.meta.env.VITE_SITE_URL?.trim().replace(/\/+$/, "");

export const SITE = {
  name: "Suraj Kumar Waterproofing",
  tagline: "Structural Waterproofing & Leakage Solutions — Khora, Noida & Nearby NCR",
  region: "Khora, Noida • ~20 km Radius",
  primaryLocation: "Khora Village, Noida, Uttar Pradesh",
  fullAddress:
    "Karan Vihar, Shiv Park, Khora Colony, Sector 62A, Ghaziabad, Noida, Uttar Pradesh 201020, India",
  streetAddress: "Karan Vihar, Shiv Park, Khora Colony, Sector 62A",
  locality: "Ghaziabad, Noida",
  state: "Uttar Pradesh",
  postalCode: "201020",
  country: "IN",
  whatsapp: "916209378221",
  phone: "+916209378221",
  phoneDisplay: "+91 62093 78221",
  sms: "+916209378221",
  email: "surajkumarwaterproofing@gmail.com",
  domain: configuredDomain || "",
  isDomainConfigured: Boolean(configuredDomain),
  hours: "Hours pending confirmation — call or WhatsApp to schedule",
  isHoursVerified: false,
  googleProfileUrl: "https://share.google/0jGYMS4Sz65XUqpdA",
  isGbpConnected: true,
  isContactVerified: true,
  showSampleReviews: false,
  themeColor: "#0D4A54",
  locale: "en_IN",
  geoRegion: "IN-UP",
  geoPlacename: "Khora Village, Noida",
  ogImagePath: "/og-image.jpg",
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt:
    "White elastomeric waterproof coating applied across a commercial roof deck with parapet walls and service pipes",
} as const;

export const BIZ = {
  name: SITE.name,
  whatsapp: SITE.whatsapp,
  phone: SITE.phone,
  sms: SITE.sms,
  email: SITE.email,
} as const;

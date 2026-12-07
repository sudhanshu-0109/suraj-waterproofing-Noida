const configuredDomain = import.meta.env.VITE_SITE_URL?.trim();

export const SITE = {
  name: "Suraj Kumar Waterproofing",
  tagline: "Structural Waterproofing & Leakage Solutions — Khora, Noida & Nearby NCR",
  region: "Khora, Noida • ~20 km Radius",
  primaryLocation: "Khora Village, Noida, Uttar Pradesh",
  whatsapp: "916209378221",
  phone: "+916209378221",
  phoneDisplay: "+91 62093 78221",
  sms: "+916209378221",
  email: "surajkumarwaterproofing@gmail.com",
  domain: configuredDomain || "",
  isDomainConfigured: Boolean(configuredDomain),
  hours: "Hours pending confirmation — call or WhatsApp to schedule",
  isHoursVerified: false,
  googleProfileUrl: "",
  isGbpConnected: false,
  isContactVerified: true,
} as const;

export const BIZ = {
  name: SITE.name,
  whatsapp: SITE.whatsapp,
  phone: SITE.phone,
  sms: SITE.sms,
  email: SITE.email,
} as const;

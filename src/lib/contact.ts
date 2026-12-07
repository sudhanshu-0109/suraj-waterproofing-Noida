import { BIZ } from "../data/site";
import { isIOS } from "./device";

export type MessageLang = "en" | "hi";

export type Lead = {
  name?: string;
  phone?: string;
  locality?: string;
  service?: string;
  property?: string;
  note?: string;
  source?: string;
};

export function buildMessage(lead: Lead, lang: MessageLang = "en"): string {
  const cleanName = lead.name?.trim();
  const cleanPhone = lead.phone?.trim();
  const cleanLocality = lead.locality?.trim();
  const cleanNote = lead.note?.trim();

  if (lang === "hi") {
    const lines = [
      `Namaste ${BIZ.name},` + (cleanName ? ` mera naam ${cleanName} hai.` : ""),
      lead.service
        ? `Mujhe is kaam ke liye madad chahiye: ${lead.service}.`
        : "Mujhe water leakage problem ke liye inspection chahiye.",
      lead.property && `Property type: ${lead.property}`,
      cleanLocality && `Location: ${cleanLocality}`,
      cleanPhone && `Callback number: ${cleanPhone}`,
      cleanNote && `Details: ${cleanNote}`,
      "Kripya inspection availability share karein. Main photos yahan bhej dunga.",
      lead.source && `(Ref: ${lead.source})`,
    ];
    return lines.filter(Boolean).join("\n");
  }

  const lines = [
    `Hello ${BIZ.name},` + (cleanName ? ` my name is ${cleanName}.` : ""),
    lead.service
      ? `I need help with: ${lead.service}.`
      : "I have a water leakage problem.",
    lead.property && `Property type: ${lead.property}`,
    cleanLocality && `Location: ${cleanLocality}`,
    cleanPhone && `Callback number: ${cleanPhone}`,
    cleanNote && `Details: ${cleanNote}`,
    "Please share inspection availability. I will send photos here.",
    lead.source && `(Ref: ${lead.source})`,
  ];

  return lines.filter(Boolean).join("\n");
}

const enc = encodeURIComponent;

export const links = {
  whatsapp: (lead: Lead = {}, lang: MessageLang = "en"): string =>
    `https://wa.me/${BIZ.whatsapp}?text=${enc(buildMessage(lead, lang))}`,

  sms: (lead: Lead = {}, lang: MessageLang = "en"): string =>
    `sms:${BIZ.sms}${isIOS() ? "&" : "?"}body=${enc(buildMessage(lead, lang))}`,

  email: (lead: Lead = {}, lang: MessageLang = "en"): string => {
    const subject = `Inspection request: ${lead.service ?? "Waterproofing"}${
      lead.locality?.trim() ? ` - ${lead.locality.trim()}` : ""
    }`;
    return `mailto:${BIZ.email}?subject=${enc(subject)}&body=${enc(buildMessage(lead, lang))}`;
  },

  call: (): string => `tel:${BIZ.phone}`,
};

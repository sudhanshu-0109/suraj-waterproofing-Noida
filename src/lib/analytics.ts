export type AnalyticsEvent =
  | { name: "contact_click"; params: { channel: "whatsapp" | "sms" | "email" | "call"; source?: string } }
  | { name: "form_preview"; params: { lang: "en" | "hi"; service?: string } }
  | { name: "form_submit_intent"; params: { channel: "whatsapp" | "sms" | "email" | "call"; service?: string } }
  | { name: "review_link_click"; params: { source: string } }
  | { name: "service_card_open"; params: { service_id: string; via: "spotlight" | "card" } }
  | { name: "scroll_depth"; params: { percent: 25 | 50 | 75 | 100 } };

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let initialized = false;

export function initAnalytics(): void {
  if (initialized || typeof window === "undefined") return;
  const gaId = (
    import.meta.env.VITE_GA_MEASUREMENT_ID || import.meta.env.VITE_GA4_ID
  )?.trim();
  if (!gaId) return;

  initialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag("js", new Date());
  window.gtag("config", gaId);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
  document.head.appendChild(script);
}

export function track<T extends AnalyticsEvent["name"]>(
  eventName: T,
  params: Extract<AnalyticsEvent, { name: T }>["params"]
): void {
  if (typeof window === "undefined") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params as Record<string, unknown>);
  } else if (import.meta.env.DEV) {
    console.debug(`[analytics] ${eventName}`, params);
  }
}

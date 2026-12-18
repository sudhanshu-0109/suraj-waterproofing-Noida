import { LANDING_PAGES } from "./landingPages";
import { SITE } from "./site";

export type PageMeta = {
  pathname: string;
  title: string;
  description: string;
  robots: string;
  canonicalPath: string;
  ogType: "website";
};

export const HOME_META: PageMeta = {
  pathname: "/",
  title: "Waterproofing Services in Noida & Delhi NCR | Suraj Kumar Waterproofing",
  description:
    "Suraj Kumar Waterproofing: terrace, roof, bathroom, basement, water tank & industrial waterproofing in Khora, Noida & Delhi NCR. Book a site inspection.",
  robots: "index,follow,max-image-preview:large",
  canonicalPath: "/",
  ogType: "website",
};

export const NOT_FOUND_META: PageMeta = {
  pathname: "/404.html",
  title: `Page Not Found | ${SITE.name}`,
  description:
    "The requested page could not be found. Visit Suraj Kumar Waterproofing for structural waterproofing services in Khora Village, Noida, and Delhi NCR.",
  robots: "noindex,nofollow",
  canonicalPath: "/",
  ogType: "website",
};

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  const clean = pathname.split("?")[0].split("#")[0];
  if (clean === "/404.html" || clean === "/404") return "/404.html";
  return clean.endsWith("/") ? clean : `${clean}/`;
}

export function getPageMeta(pathname: string): PageMeta {
  const normalized = normalizePathname(pathname);
  if (normalized === "/") return HOME_META;
  if (normalized === "/404.html") return NOT_FOUND_META;

  const landing = LANDING_PAGES.find((p) => p.slug === normalized);
  if (landing) {
    return {
      pathname: landing.slug,
      title: landing.seoTitle,
      description: landing.seoDescription,
      robots: "index,follow,max-image-preview:large",
      canonicalPath: landing.slug,
      ogType: "website",
    };
  }

  return NOT_FOUND_META;
}

export function buildAbsoluteUrl(siteUrl: string, pathname: string): string {
  const base = siteUrl.trim().replace(/\/+$/, "");
  if (!base) return pathname;
  const pathPart = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${base}${pathPart}`;
}

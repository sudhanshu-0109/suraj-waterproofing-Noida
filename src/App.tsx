import { useEffect, useRef, useState } from "react";
import { NotFoundPage } from "./components/pages/NotFoundPage";
import { ServiceLandingPageView } from "./components/pages/ServiceLandingPage";
import { Areas } from "./components/sections/Areas";
import { Brands } from "./components/sections/Brands";
import { Contact } from "./components/sections/Contact";
import { Faq } from "./components/sections/Faq";
import { Hero } from "./components/sections/Hero";
import { Process } from "./components/sections/Process";
import { Projects } from "./components/sections/Projects";
import { Reviews } from "./components/sections/Reviews";
import { Services } from "./components/sections/Services";
import { Story } from "./components/sections/Story";
import { StructuredData } from "./components/seo/StructuredData";
import { ContactSheet } from "./components/ui/ContactSheet";
import { Cursor } from "./components/ui/Cursor";
import { Nav } from "./components/ui/Nav";
import { Preloader } from "./components/ui/Preloader";
import { SiteFooter } from "./components/ui/SiteFooter";
import { StickyBar } from "./components/ui/StickyBar";
import { getLandingPageByPath } from "./data/landingPages";
import { normalizePathname } from "./data/seo";
import { useLenis } from "./hooks/useLenis";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { useScrollDepth } from "./hooks/useScrollDepth";
import { initAnalytics } from "./lib/analytics";
import { isTouchDevice } from "./lib/device";
import { gsap, useGSAP } from "./lib/gsap";

type AppProps = {
  pathname?: string;
  siteUrl?: string;
};

export function App({ pathname, siteUrl }: AppProps) {
  const appRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  useLenis(!reducedMotion);
  useScrollDepth();

  const [sheetOpen, setSheetOpen] = useState(false);

  const currentPathname = normalizePathname(
    pathname ?? (typeof window !== "undefined" ? window.location.pathname : "/")
  );
  const isHome = currentPathname === "/";
  const landingPage = isHome ? undefined : getLandingPageByPath(currentPathname);
  const isSubpage = !isHome;

  useEffect(() => {
    initAnalytics();
  }, []);

  useGSAP(
    () => {
      if (reducedMotion || !appRef.current || !isHome) return;

      const heroRevealEls = appRef.current.querySelectorAll<HTMLElement>(".hero-reveal");
      if (heroRevealEls.length > 0) {
        gsap.from(heroRevealEls, {
          y: 18,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }

      if (isTouchDevice()) return;

      const magnetics = Array.from(
        appRef.current.querySelectorAll<HTMLElement>(".magnetic-cta")
      );

      const cleanups = magnetics.map((btn) => {
        const onMove = (e: MouseEvent) => {
          const rect = btn.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
          gsap.to(btn, { x: dx, y: dy, duration: 0.25, ease: "power2.out" });
        };
        const onLeave = () => {
          gsap.to(btn, { x: 0, y: 0, duration: 0.35, ease: "power2.out" });
        };

        btn.addEventListener("mousemove", onMove);
        btn.addEventListener("mouseleave", onLeave);
        return () => {
          btn.removeEventListener("mousemove", onMove);
          btn.removeEventListener("mouseleave", onLeave);
        };
      });

      return () => {
        cleanups.forEach((fn) => fn());
      };
    },
    { scope: appRef, dependencies: [reducedMotion, isHome] }
  );

  const pageLead = landingPage
    ? { service: landingPage.serviceNameForLead, source: landingPage.leadSource }
    : undefined;

  return (
    <div ref={appRef} className="min-h-screen bg-white text-ink">
      <StructuredData
        pathname={currentPathname}
        landingPage={landingPage}
        siteUrl={siteUrl}
      />
      {isHome && <Preloader />}
      <Cursor />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-tealbrand focus:text-white focus:font-semibold"
      >
        Skip to main content
      </a>

      <Nav
        onOpenSheet={() => setSheetOpen(true)}
        isSubpage={isSubpage}
        leadService={landingPage?.serviceNameForLead}
        leadSource={landingPage?.leadSource ?? "nav"}
      />

      <main id="main-content">
        {isHome ? (
          <>
            <Hero />
            <Brands />
            <Services />
            <Story />
            <Projects />
            <Process />
            <Reviews />
            <Areas />
            <Faq />
            <Contact />
          </>
        ) : landingPage ? (
          <ServiceLandingPageView page={landingPage} />
        ) : (
          <NotFoundPage />
        )}
      </main>

      <SiteFooter isSubpage={isSubpage} />

      <StickyBar onOpenSheet={() => setSheetOpen(true)} lead={pageLead} />
      <ContactSheet open={sheetOpen} onClose={() => setSheetOpen(false)} lead={pageLead} />
    </div>
  );
}

export default App;

import { useEffect, useRef, useState } from "react";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import navLogoWordmark from "../../assets/img/nav-logo-wordmark.webp";
import { SITE } from "../../data/site";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { ContactButton } from "./ContactButton";

const NAV_LINKS = [
  { hash: "#services", label: "Services" },
  { hash: "#projects", label: "Projects" },
  { hash: "#process", label: "Process" },
  { hash: "#brands", label: "Brands" },
  { hash: "#areas", label: "Areas" },
  { hash: "#faq", label: "FAQ" },
  { hash: "#contact", label: "Contact" },
];

type NavProps = {
  onOpenSheet: () => void;
  isSubpage?: boolean;
  leadService?: string;
  leadSource?: string;
};

export function Nav({
  onOpenSheet,
  isSubpage = false,
  leadService,
  leadSource = "nav",
}: NavProps) {
  const reducedMotion = useReducedMotion();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastYRef = useRef(0);

  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      if (reducedMotion || menuOpen) {
        setHidden(false);
        lastYRef.current = y;
        return;
      }

      if (y > 160 && y > lastYRef.current + 8) {
        setHidden(true);
      } else if (y < lastYRef.current - 6 || y <= 80) {
        setHidden(false);
      }
      lastYRef.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reducedMotion, menuOpen]);

  const prefix = isSubpage ? "/" : "";
  const homeHref = isSubpage ? "/" : "#hero";
  const navLead = leadService ? { service: leadService, source: leadSource } : { source: leadSource };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-transform duration-300 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <nav
        aria-label="Primary"
        className={`w-full border-b transition-colors duration-200 ${
          scrolled
            ? "bg-tealbrand-nav/95 backdrop-blur-md border-ink/10 shadow-sm"
            : "bg-tealbrand-nav/90 backdrop-blur-sm border-ink/10"
        }`}
      >
        <div className="mx-auto max-w-7xl px-3 sm:px-6 h-[72px] flex items-center justify-between gap-2 sm:gap-4">
          <a
            href={homeHref}
            aria-label={`${SITE.name} home`}
            className="flex items-center min-h-[44px] py-1 shrink-0 min-w-0"
          >
            <img
              src={navLogoWordmark}
              alt={SITE.name}
              width={429}
              height={96}
              className="h-7 min-[360px]:h-8 sm:h-11 w-auto max-w-[140px] min-[360px]:max-w-none object-contain"
            />
          </a>

          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.hash}>
                <a
                  href={`${prefix}${item.hash}`}
                  className="px-3 py-2 rounded-lg text-sm font-medium text-ink/85 hover:text-tealbrand hover:bg-white/50 transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden md:flex items-center gap-2.5">
              <ContactButton
                channel="call"
                lead={navLead}
                label="Call"
                icon={<Phone className="w-4 h-4" aria-hidden="true" />}
                className="px-4 py-2 rounded-full border border-ink/15 bg-white/80 hover:bg-white text-sm text-ink font-semibold"
              />
              <ContactButton
                channel="whatsapp"
                lead={navLead}
                label="Book Inspection"
                icon={<MessageCircle className="w-4 h-4" aria-hidden="true" />}
                className="px-5 py-2.5 rounded-full bg-tealbrand hover:bg-tealbrand-dark text-sm text-white font-semibold shadow-teal"
              />
            </div>

            <button
              type="button"
              onClick={onOpenSheet}
              className="md:hidden min-h-[44px] px-3 sm:px-4 rounded-full bg-tealbrand text-white text-xs font-semibold shadow-teal shrink-0"
            >
              Enquire
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="lg:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-ink/15 bg-white/80 text-ink shrink-0"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden border-t border-ink/10 bg-white/95 backdrop-blur-md px-4 py-3 shadow-card max-h-[calc(100dvh-72px)] overflow-y-auto"
          >
            <ul className="grid gap-1 max-w-7xl mx-auto">
              {NAV_LINKS.map((item) => (
                <li key={item.hash}>
                  <a
                    href={`${prefix}${item.hash}`}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center min-h-[44px] px-3 rounded-xl text-ink hover:text-tealbrand hover:bg-tealbrand-mint/70 font-medium"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}

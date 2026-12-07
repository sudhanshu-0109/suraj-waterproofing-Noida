import { useEffect } from "react";
import { track } from "../lib/analytics";

const MILESTONES = [25, 50, 75, 100] as const;

export function useScrollDepth(): void {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const fired = new Set<number>();

    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const pct = Math.round((window.scrollY / docHeight) * 100);

      for (const m of MILESTONES) {
        if (pct >= m && !fired.has(m)) {
          fired.add(m);
          track("scroll_depth", { percent: m });
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
}

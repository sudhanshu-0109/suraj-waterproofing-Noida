import { useEffect, useState, type ReactNode } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";

type MarqueeProps<T> = {
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
  reverse?: boolean;
  speedSeconds?: number;
  ariaLabel?: string;
};

export function Marquee<T>({
  items,
  renderItem,
  reverse = false,
  speedSeconds = 28,
  ariaLabel,
}: MarqueeProps<T>) {
  const reducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (reducedMotion) {
    return (
      <div aria-label={ariaLabel} className="flex flex-wrap gap-3">
        {items.map((item, idx) => (
          <div key={idx}>{renderItem(item, idx)}</div>
        ))}
      </div>
    );
  }

  // Render one canonical track in SSR/prerendered HTML and append the aria-hidden clone after hydration.
  const tracks = mounted ? [0, 1] : [0];

  return (
    <div
      aria-label={ariaLabel}
      className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
    >
      <div
        className={`flex w-max gap-4 py-1 ${
          mounted ? (reverse ? "animate-marquee-reverse" : "animate-marquee") : ""
        } group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]`}
        style={{ animationDuration: `${speedSeconds}s` }}
      >
        {tracks.map((dup) => (
          <div key={dup} aria-hidden={dup === 1} className="flex shrink-0 gap-4">
            {items.map((item, idx) => (
              <div key={`${dup}-${idx}`} className="shrink-0">
                {renderItem(item, idx)}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

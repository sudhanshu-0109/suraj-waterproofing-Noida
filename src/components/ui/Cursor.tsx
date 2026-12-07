import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { isTouchDevice } from "../../lib/device";

export function Cursor() {
  const reducedMotion = useReducedMotion();
  const ringRef = useRef<HTMLDivElement>(null);
  const scaleRef = useRef(1);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reducedMotion || isTouchDevice() || typeof window === "undefined") {
      setEnabled(false);
      return;
    }

    setEnabled(true);

    let rafId = 0;
    let rippleTimer = 0;
    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const onDown = () => {
      scaleRef.current = 1.5;
      window.clearTimeout(rippleTimer);
      rippleTimer = window.setTimeout(() => {
        scaleRef.current = 1;
      }, 240);
    };

    const tick = () => {
      curX += (targetX - curX) * 0.22;
      curY += (targetY - curY) * 0.22;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${curX - 15}px, ${curY - 15}px, 0) scale(${scaleRef.current})`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.clearTimeout(rippleTimer);
      window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-50 w-7 h-7 rounded-full border border-tealbrand/45 bg-tealbrand/5 pointer-events-none transition-opacity duration-200 hidden lg:block"
    />
  );
}

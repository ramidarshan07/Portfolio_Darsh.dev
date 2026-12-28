"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let scroll;

    function configure() {
      scroll?.destroy();
      scroll = reducedMotion.matches ? null : new Lenis({
        autoRaf: true,
        wheelMultiplier: 0.75,
        lerp: 0.12,
      });
    }

    configure();
    reducedMotion.addEventListener("change", configure);
    return () => {
      reducedMotion.removeEventListener("change", configure);
      scroll?.destroy();
    };
  }, []);

  return null;
}

"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, initGsap, MQ } from "@/lib/gsap";

declare global {
  interface Window {
    __motionReady?: boolean;
  }
}

/**
 * Boots GSAP + Lenis smooth scrolling once for the whole app and signals the
 * `js` fallback guard (see layout) that animation is available.
 * Smooth scrolling is skipped entirely for reduced-motion users.
 */
export function MotionBoot() {
  useEffect(() => {
    initGsap();
    window.__motionReady = true;

    const reduce = window.matchMedia(MQ.reduce).matches;
    if (reduce) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      anchors: { offset: -72 },
    });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}

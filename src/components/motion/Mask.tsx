"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, initGsap, MQ } from "@/lib/gsap";

type Direction = "up" | "left" | "right" | "center";

type Props = {
  children: ReactNode;
  className?: string;
  direction?: Direction;
  /** Inner image drift in % of its height as the block crosses the viewport. */
  parallax?: number;
  delay?: number;
};

const FROM: Record<Direction, string> = {
  up: "inset(100% 0% 0% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
  center: "inset(22% 22% 22% 22%)",
};
const TO = "inset(0% 0% 0% 0%)";

/**
 * Image reveal. The wrapper is unmasked by clip-path while the inner layer
 * settles from a slight zoom; optional scrubbed parallax runs afterwards.
 * Put exactly one block-level child (e.g. a `.photo`) inside.
 */
export function Mask({
  children,
  className,
  direction = "up",
  parallax = 0,
  delay = 0,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    initGsap();
    const el = ref.current;
    const layer = inner.current;
    if (!el || !layer) return;
    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      gsap.set(el, { clipPath: FROM[direction], visibility: "visible" });
      gsap.set(layer, { scale: 1.25 });
      const tl = gsap.timeline({
        delay,
        scrollTrigger: { trigger: el, start: "top 88%", once: true, end: "max" },
      });
      tl.to(el, { clipPath: TO, duration: 1.5, ease: "expo.inOut" }, 0).to(
        layer,
        { scale: 1, duration: 1.8, ease: "expo.out" },
        0,
      );

      if (parallax) {
        gsap.fromTo(
          layer,
          { yPercent: -parallax },
          {
            yPercent: parallax,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }
    });
    return () => mm.revert();
  }, [direction, parallax, delay]);

  return (
    <div ref={ref} className={className} style={{ overflow: "hidden" }} data-mask>
      <div ref={inner} className="h-full w-full" style={{ willChange: "transform" }}>
        {children}
      </div>
    </div>
  );
}

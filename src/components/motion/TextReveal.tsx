"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { gsap, initGsap, MQ } from "@/lib/gsap";

type Props = {
  /** Each entry becomes one masked line. */
  lines: ReactNode[];
  as?: ElementType;
  className?: string;
  /** Seconds before the reveal starts once triggered. */
  delay?: number;
  /** Trigger on mount instead of on scroll (used above the fold). */
  immediate?: boolean;
};

/** Staggered, masked line-by-line headline reveal. */
export function TextReveal({
  lines,
  as: Tag = "h2",
  className,
  delay = 0,
  immediate = false,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    initGsap();
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      const spans = el.querySelectorAll(".split-line > span");
      gsap.set(spans, { yPercent: 115, opacity: 1 });
      gsap.to(spans, {
        yPercent: 0,
        duration: 1.35,
        ease: "expo.out",
        stagger: 0.11,
        delay,
        scrollTrigger: immediate
          ? undefined
          : { trigger: el, start: "top 86%", once: true, end: "max" },
      });
    });
    return () => mm.revert();
  }, [delay, immediate]);

  return (
    <Tag ref={ref} className={className} data-split>
      {lines.map((line, i) => (
        <span className="split-line" key={i}>
          <span>{line}</span>
        </span>
      ))}
    </Tag>
  );
}

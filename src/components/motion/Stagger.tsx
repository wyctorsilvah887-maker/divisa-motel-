"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { gsap, initGsap, MQ } from "@/lib/gsap";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** "rise" lifts items; "line" draws hairlines; "slide" enters from the side. */
  variant?: "rise" | "slide" | "line";
  /** CSS selector for the items to stagger. Defaults to direct children. */
  items?: string;
  delay?: number;
};

/** Scroll-triggered staggered entrance for a group of items. */
export function Stagger({
  children,
  as: Tag = "div",
  className,
  variant = "rise",
  items,
  delay = 0,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    initGsap();
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      const targets = items ? el.querySelectorAll(items) : Array.from(el.children);
      const from =
        variant === "line"
          ? { scaleX: 0, transformOrigin: "left center" }
          : variant === "slide"
            ? { opacity: 0, x: -28 }
            : { opacity: 0, y: 34 };
      gsap.set(el, { opacity: 1 });
      gsap.from(targets, {
        ...from,
        duration: variant === "line" ? 1.6 : 1.1,
        ease: "expo.out",
        stagger: variant === "line" ? 0.12 : 0.09,
        delay,
        scrollTrigger: { trigger: el, start: "top 86%", once: true, end: "max" },
      });
    });
    return () => mm.revert();
  }, [variant, items, delay]);

  return (
    <Tag ref={ref} className={className} data-stagger>
      {children}
    </Tag>
  );
}

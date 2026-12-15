import { gsap, ScrollTrigger } from "@/lib/gsap";

export const HUD_LABELS = [
  "01 · Divisa Motel",
  "02 · Entrada discreta",
  "03 · WhatsApp",
  "04 · 24 horas",
  "05 · PB/PE",
] as const;

const FULL = "inset(0% 0% 0% 0%)";

/**
 * One scrubbed timeline (10 units) behind a single pinned stage.
 * Units are relative; ScrollTrigger maps them onto ~4 viewport heights of
 * scroll (3.6 on phones, where the sequence is tightened).
 *
 * Every scene n>1 starts fully hidden (clip-path/visibility) so nothing from
 * a later scene leaks into an earlier frame, and scenes are switched off once
 * fully covered to keep the compositor light.
 */
export function buildHeroTimeline(
  root: HTMLElement,
  isMobile: boolean,
  onScene: (index: number) => void,
) {
  const q = <T extends Element = HTMLElement>(sel: string) =>
    root.querySelector<T>(sel)!;
  const scene = (n: number) => q(`[data-scene="${n}"]`);
  const part = (n: number, sel: string) =>
    scene(n).querySelector<HTMLElement>(sel)!;
  const parts = (n: number, sel: string) =>
    scene(n).querySelectorAll<HTMLElement>(sel);

  const stage = q(".cine__stage");
  const vh = window.innerHeight;

  // ── Initial states ──
  gsap.set(scene(5), { autoAlpha: 0 });
  gsap.set(
    [part(2, "[data-media]"), part(3, "[data-media]"), part(4, "[data-media]")],
    { willChange: "clip-path" },
  );
  gsap.set(part(2, "[data-media]"), { clipPath: "inset(50% 50% 50% 50%)" });
  gsap.set(part(3, "[data-media]"), { clipPath: "inset(100% 0% 0% 0%)" });
  gsap.set(part(4, "[data-media]"), {
    clipPath: isMobile ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 0% 100%)",
  });
  gsap.set(part(4, "[data-panel]"), isMobile ? { yPercent: -100 } : { xPercent: -100 });
  gsap.set(
    [parts(3, "[data-line]"), parts(4, "[data-line]"), parts(5, "[data-line]")],
    { opacity: 0, y: 36 },
  );
  gsap.set(part(2, "[data-copy] > div"), { opacity: 0, y: 36 });
  gsap.set(part(3, "[data-copy]"), { opacity: 1, y: 0 });
  gsap.set(part(4, "[data-copy]"), { opacity: 1, y: 0 });
  gsap.set(part(5, "[data-copy]"), { opacity: 1, y: 0 });

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: stage,
      start: "top top",
      end: () => `+=${vh * (isMobile ? 3.6 : 4.2)}`,
      pin: true,
      scrub: 0.9,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const t = self.progress * 10;
        onScene(t < 1.6 ? 0 : t < 4.0 ? 1 : t < 6.7 ? 2 : t < 8.8 ? 3 : 4);
      },
    },
  });

  // 01 — the camera pushes toward the architecture while the copy lifts away
  tl.fromTo(part(1, "[data-img]"), { scale: 1 }, { scale: 1.45, duration: 2.8, ease: "power1.in" }, 0);
  tl.to(part(1, "[data-copy]"), { opacity: 0, y: -70, duration: 0.9, ease: "power2.in" }, 0.15);
  tl.to(part(1, ".scroll-cue"), { opacity: 0, duration: 0.3 }, 0);

  // 01 → 02 — the frame opens like a doorway as the exterior rushes past
  tl.to(part(2, "[data-media]"), { clipPath: FULL, duration: 1.7, ease: "power2.inOut" }, 1.0);
  tl.fromTo(part(2, "[data-img]"), { scale: 1.6 }, { scale: 1.02, duration: 2.2, ease: "power2.out" }, 1.0);
  tl.set(scene(1), { autoAlpha: 0 }, 2.8);
  tl.to(part(2, "[data-copy] > div"), { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, 2.0);
  tl.to(part(2, "[data-copy] > div"), { opacity: 0, y: -40, duration: 0.5, ease: "power2.in" }, 3.2);
  tl.to(part(2, "[data-img]"), { scale: 1.2, duration: 1.6 }, 3.2); // slight push as we leave

  // 02 → 03 — a rising wipe into the interior, camera easing forward
  tl.to(part(3, "[data-media]"), { clipPath: FULL, duration: 1.5, ease: "power2.inOut" }, 3.6);
  tl.fromTo(part(3, "[data-img]"), { scale: 1.25, yPercent: 6 }, { scale: 1.08, yPercent: 0, duration: 3.2, ease: "power1.out" }, 3.6);
  tl.set(scene(2), { autoAlpha: 0 }, 5.2);
  tl.to(parts(3, "[data-line]"), { opacity: 1, y: 0, duration: 0.6, stagger: 0.45, ease: "power2.out" }, 4.4);
  tl.to(part(3, "[data-copy]"), { opacity: 0, duration: 0.5, ease: "power2.in" }, 6.1);

  // 03 → 04 — a lateral beat: copy panel slides in, the frame is drawn beside it
  tl.to(part(4, "[data-panel]"), isMobile ? { yPercent: 0, duration: 1.2, ease: "power3.inOut" } : { xPercent: 0, duration: 1.2, ease: "power3.inOut" }, 6.0);
  tl.to(part(4, "[data-media]"), { clipPath: isMobile ? "inset(44% 0% 0% 0%)" : "inset(0% 0% 0% 42%)", duration: 1.3, ease: "power3.inOut" }, 6.0);
  tl.fromTo(part(4, "[data-img]"), { scale: 1.3, xPercent: isMobile ? 0 : 6 }, { scale: 1.04, xPercent: 0, duration: 2.6, ease: "power2.out" }, 6.0);
  tl.set(scene(3), { autoAlpha: 0 }, 7.4);
  tl.to(parts(4, "[data-line]"), { opacity: 1, y: 0, duration: 0.6, stagger: 0.3, ease: "power2.out" }, 6.9);

  // 04 → 05 — the framed view expands to full bleed for the invitation
  tl.to(scene(5), { autoAlpha: 1, duration: 0.4 }, 8.0);
  tl.fromTo(
    part(5, "[data-media]"),
    { clipPath: isMobile ? "inset(44% 0% 0% 0%)" : "inset(8% 0% 8% 42%)" },
    { clipPath: FULL, duration: 1.4, ease: "power2.inOut" },
    8.0,
  );
  tl.fromTo(part(5, "[data-img]"), { scale: 1.3 }, { scale: 1.0, duration: 2.0, ease: "power2.out" }, 8.0);
  tl.to(parts(4, "[data-line]"), { opacity: 0, duration: 0.4 }, 8.0);
  tl.set(scene(4), { autoAlpha: 0 }, 9.5);
  tl.to(parts(5, "[data-line]"), { opacity: 1, y: 0, duration: 0.5, stagger: 0.22, ease: "power2.out" }, 8.9);
  tl.to({}, { duration: 0.4 }, 9.8); // short hold so the CTA rests before unpinning

  ScrollTrigger.refresh();
  return tl;
}

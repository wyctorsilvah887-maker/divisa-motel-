"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap, initGsap, MQ } from "@/lib/gsap";
import { img } from "@/content/images";
import { waLink } from "@/content/site";
import { TextReveal } from "@/components/motion/TextReveal";
import { Arrow } from "@/components/ui/Icons";
import { buildHeroTimeline, HUD_LABELS } from "./heroTimeline";

/**
 * Five connected scenes drawn from one property, choreographed as a single
 * scroll-driven camera move:
 *
 *   01 Arrival      slow push-in on the exterior, headline reveal
 *   02 Entrance     the frame "opens" like a doorway while the exterior is
 *                   pushed past and the entrance settles into place
 *   03 Interior     a wipe up from below with a gentle rise in scale
 *   04 Experience   a different rhythm: lateral split-frame beside a copy panel
 *   05 Destination  the frame expands to full bleed for the closing invitation
 *
 * This is deliberately layered photography rather than WebGL: real photographs
 * stay undistorted and the page stays light. Without JS or with reduced motion
 * the scenes simply render as five stacked, fully legible sections.
 */
export function CinematicHero() {
  const root = useRef<HTMLElement>(null);
  const hudLabel = useRef<HTMLSpanElement>(null);
  const hudDots = useRef<HTMLOListElement>(null);

  useEffect(() => {
    initGsap();
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();

    mm.add(MQ.motion, () => {
      el.classList.add("is-live");
      const curtain = el.querySelector(".cine__curtain");
      const intro = gsap.timeline();
      if (curtain) intro.to(curtain, { opacity: 0, duration: 1.8, ease: "power2.out" });

      const isMobile = window.matchMedia(MQ.mobile).matches;
      const tl = buildHeroTimeline(el, isMobile, (i) => {
        if (hudLabel.current) hudLabel.current.textContent = HUD_LABELS[i];
        hudDots.current?.querySelectorAll("li").forEach((d, n) => {
          d.style.opacity = n === i ? "1" : "0.3";
          d.style.transform = n === i ? "scaleX(1)" : "scaleX(0.5)";
        });
      });

      return () => {
        intro.kill();
        el.classList.remove("is-live");
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="cine on-dark" aria-label="Divisa Motel">
      <div className="cine__stage">
        {/* ───── 01 ARRIVAL ───── */}
        <div className="cine__scene" data-scene="1">
          <div className="cine__media photo">
            <div className="cine__img" data-img>
              <Image src={img.chegada.src} alt={img.chegada.alt} fill priority sizes="100vw" className="object-cover" style={{ objectPosition: img.chegada.focus }} />
            </div>
          </div>
          <div
            className="cine__shade"
            style={{
              background:
                "linear-gradient(180deg, rgb(13 10 18 / .45) 0%, rgb(13 10 18 / 0) 30%, rgb(13 10 18 / .15) 55%, rgb(13 10 18 / .82) 100%)",
            }}
          />
          <div className="cine__copy absolute inset-x-0 bottom-0 z-10" data-copy>
            <div className="wrap pb-[clamp(2.5rem,8vh,6rem)] pt-[calc(var(--nav-h)+1rem)]">
              <p className="eyebrow mb-6 [@media(max-height:780px)]:hidden" data-fade>Divisa Motel · Teixeira · PB/PE</p>
              <TextReveal
                as="h1"
                immediate
                delay={0.5}
                className="display max-w-[18ch] text-[clamp(2.4rem,min(8.4vw,12vh),8.25rem)]"
                lines={["Sua parada na divisa,", <em key="s">com total discrição</em>]}
              />
              <div className="mt-8 flex flex-col gap-8 md:mt-10 md:flex-row md:items-end md:justify-between">
                <p className="lede max-w-[30rem] text-ivory" data-fade>
                  Suítes confortáveis na divisa entre a Paraíba e Pernambuco, a poucos minutos de Teixeira. Reserve pelo WhatsApp, sem burocracia e sem exposição.
                </p>
                <div className="flex flex-wrap items-center gap-4" data-fade>
                  <a href={waLink()} target="_blank" rel="noopener" className="btn btn--solid">
                    Reservar pelo WhatsApp <Arrow />
                  </a>
                  <Link href="/#suites" className="btn btn--ghost-light">
                    Ver suítes e preços
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="scroll-cue absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 text-[0.6rem] font-semibold uppercase tracking-[0.4em] text-ivory/80 lg:block" aria-hidden="true">
            ↓
          </div>
          <div className="cine__curtain pointer-events-none absolute inset-0 z-20 bg-forest-deep opacity-0 [.is-live_&]:opacity-100" aria-hidden="true" />
        </div>

        {/* ───── 02 ENTRANCE ───── */}
        <div className="cine__scene" data-scene="2">
          <div className="cine__media photo" data-media>
            <div className="cine__img" data-img>
              <Image src={img.entrada.src} alt={img.entrada.alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: img.entrada.focus }} />
            </div>
          </div>
          <div className="cine__shade" style={{ background: "linear-gradient(90deg, rgb(13 10 18 / .1) 40%, rgb(13 10 18 / .72) 100%), linear-gradient(0deg, rgb(13 10 18 / .5), transparent 45%)" }} />
          <div className="cine__copy absolute inset-0 z-10 flex items-end md:items-center md:justify-end" data-copy>
            <div className="wrap md:max-w-none md:w-[48%] md:pr-[var(--gutter)] pb-24 md:pb-0 md:pl-0">
              <p className="eyebrow mb-5">Divisa Motel</p>
              <h2 className="display h-lg">
                Entrada <em>discreta</em>
              </h2>
              <p className="lede mt-6 text-ivory">
                Garagem privativa e atendimento rápido, do seu jeito.
              </p>
            </div>
          </div>
        </div>

        {/* ───── 03 INTERIOR ───── */}
        <div className="cine__scene" data-scene="3">
          <div className="cine__media photo" data-media>
            <div className="cine__img" data-img>
              <Image src={img.reserva.src} alt={img.reserva.alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: img.reserva.focus }} />
            </div>
          </div>
          <div className="cine__shade" style={{ background: "linear-gradient(180deg, rgb(13 10 18 / .75) 0%, rgb(13 10 18 / .3) 45%, rgb(13 10 18 / .75) 100%)" }} />
          <div className="cine__copy absolute inset-0 z-10 flex flex-col justify-between py-[calc(var(--nav-h)+2rem)]" data-copy>
            <div className="wrap">
              <p className="eyebrow" data-line>Divisa Motel</p>
            </div>
            <div className="wrap grid gap-6 md:grid-cols-12">
              <h2 className="display h-lg md:col-span-7" data-line>
                Reserva pelo <em>WhatsApp</em>
              </h2>
              <div className="md:col-span-4 md:col-start-9 md:self-end">
                <p className="lede text-ivory" data-line>
                  Consulte disponibilidade e reserve em menos de um minuto.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ───── 04 EXPERIENCE (split frame) ───── */}
        <div className="cine__scene cine__scene--split" data-scene="4">
          <div className="cine__media photo" data-media>
            <div className="cine__img" data-img>
              <Image src={img.aberto.src} alt={img.aberto.alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: img.aberto.focus }} />
            </div>
          </div>
          <div className="cine__panel" data-panel />
          <div className="cine__copy absolute inset-x-0 top-0 z-10 flex h-[44%] items-center md:inset-y-0 md:h-auto md:w-[42%]" data-copy>
            <div className="px-[var(--gutter)] pt-16 md:pt-0 md:pr-12">
              <p className="eyebrow mb-4" data-line>Divisa Motel</p>
              <h2 className="display h-md" data-line>
                Aberto <em>24 horas</em>
              </h2>
              <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-ivory/80" data-line>
                Chegou de viagem a qualquer hora, a gente te recebe.
              </p>
            </div>
          </div>
        </div>

        {/* ───── 05 DESTINATION ───── */}
        <div className="cine__scene" data-scene="5">
          <div className="cine__media photo" data-media>
            <div className="cine__img" data-img>
              <Image src={img.divisa.src} alt={img.divisa.alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: img.divisa.focus }} />
            </div>
          </div>
          <div className="cine__shade" style={{ background: "radial-gradient(ellipse at 50% 55%, rgb(13 10 18 / .55), rgb(13 10 18 / .15) 70%), linear-gradient(0deg, rgb(13 10 18 / .6), transparent 50%)" }} />
          <div className="cine__copy absolute inset-0 z-10 flex flex-col items-center justify-center px-[var(--gutter)] text-center" data-copy>
            <p className="eyebrow mb-5" data-line>Divisa Motel</p>
            <h2 className="display h-lg max-w-[16ch]" data-line>
              Na divisa <em>PB/PE</em>
            </h2>
            <p className="lede mt-6 text-ivory" data-line>
              Parada estratégica para quem viaja entre os dois estados.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4" data-line>
              <a href={waLink()} target="_blank" rel="noopener" className="btn btn--solid">
                    Reservar pelo WhatsApp <Arrow />
                  </a>
                  <Link href="/#suites" className="btn btn--ghost-light">
                    Ver suítes e preços
                  </Link>
            </div>
          </div>
        </div>

        {/* progress HUD (live mode only) */}
        <div
          className="cine__hud pointer-events-none absolute bottom-6 right-[var(--gutter)] z-30 hidden items-center gap-4 text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-ivory/80 [.is-live_&]:flex"
          aria-hidden="true"
        >
          <span ref={hudLabel}>{HUD_LABELS[0]}</span>
          <ol ref={hudDots} className="flex gap-1.5">
            {HUD_LABELS.map((l, i) => (
              <li key={l} className="h-px w-6 origin-right bg-ivory transition-all duration-500" style={{ opacity: i === 0 ? 1 : 0.3 }} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

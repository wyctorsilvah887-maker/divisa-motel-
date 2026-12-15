"use client";

import { useState } from "react";
import { periods, rooms, waLink, type PeriodId } from "@/content/site";
import { img } from "@/content/images";
import { Photo } from "@/components/ui/Photo";
import { Mask } from "@/components/motion/Mask";
import { TextReveal } from "@/components/motion/TextReveal";
import { Stagger } from "@/components/motion/Stagger";
import { Arrow } from "@/components/ui/Icons";

export function Rooms() {
  const [period, setPeriod] = useState<PeriodId>("2h");
  const nome = periods.find((p) => p.id === period)!.nome;

  return (
    <section id="suites" className="section-pad bg-cream">
      <div className="wrap">
        <header className="mb-10">
          <p className="eyebrow mb-7">Suítes</p>
          <TextReveal className="display h-lg" lines={["Suítes", <em key="a">e períodos</em>]} />
        </header>

        <div className="sticky top-[var(--nav-h)] z-20 mb-16 py-3 md:mb-24">
          <div role="group" aria-label="Período" className="inline-grid w-full max-w-md grid-cols-3 border hairline bg-paper/95 p-1">
            {periods.map((p) => (
              <button key={p.id} type="button" aria-pressed={period === p.id} onClick={() => setPeriod(p.id)}
                className={`btn justify-center !border-0 !px-2 ${period === p.id ? "btn--solid" : ""}`}>
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-24 md:space-y-36">
          {rooms.map((room, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={room.slug} className="group grid items-center gap-8 md:grid-cols-12 md:gap-12">
                <Mask direction={flip ? "right" : "left"} parallax={4} className={`md:col-span-7 ${flip ? "md:order-2" : ""}`}>
                  <div className="relative">
                    <Photo photo={img[room.photo]} ratio="4/3" zoom sizes="(min-width:768px) 58vw, 100vw" />
                    <span className="display absolute inset-0 grid place-items-center text-[clamp(2rem,4vw,3.5rem)] italic" aria-hidden="true">{room.name}</span>
                  </div>
                </Mask>

                <Stagger className={`md:col-span-4 ${flip ? "md:order-1 md:col-start-2" : "md:col-start-9"}`}>
                  <p className="eyebrow mb-5">{String(i + 1).padStart(2, "0")} / {String(rooms.length).padStart(2, "0")}</p>
                  <h3 className="display h-md">{room.name}</h3>
                  <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[0.78rem] uppercase tracking-[0.16em] text-stone">
                    {room.details.map((d) => (
                      <li key={d} className="flex items-center gap-2">
                        <span className="h-px w-3 bg-champagne-deep" aria-hidden="true" />
                        {d}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8" aria-live="polite">
                    <p className="text-xs text-stone">a partir de · {nome} · valor de exemplo</p>
                    <p className="display h-md">R$ {room.precos[period]}</p>
                  </div>
                  <div className="mt-7">
                    <a href={waLink(`Olá! Quero reservar a ${room.name} (${nome}). Está disponível?`)} target="_blank" rel="noopener" className="btn btn--ghost-dark">
                      Reservar esta suíte <Arrow />
                    </a>
                  </div>
                </Stagger>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

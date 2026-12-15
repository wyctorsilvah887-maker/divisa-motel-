import { img } from "@/content/images";
import { Photo } from "@/components/ui/Photo";
import { Mask } from "@/components/motion/Mask";
import { TextReveal } from "@/components/motion/TextReveal";
import { Stagger } from "@/components/motion/Stagger";

/**
 * Three editorial "chapters", each composed differently so the section
 * doesn't settle into one repeated layout.
 */
export function Experiences() {
  return (
    <section id="como-funciona" className="section-pad">
      <div className="wrap">
        <header className="mb-20 md:mb-32">
          <p className="eyebrow mb-7">Passo a passo</p>
          <TextReveal
            className="display h-lg max-w-[18ch]"
            lines={["Como", <em key="e">funciona</em>]}
          />
        </header>

        {/* I — Water: wide image, small inset, text tucked underneath */}
        <div className="grid gap-y-12 md:grid-cols-12">
          <Mask direction="left" parallax={6} className="md:col-span-8">
            <Photo photo={img.reserva} ratio="16/10" sizes="(min-width:768px) 66vw, 100vw" />
          </Mask>
          <Mask direction="up" delay={0.2} className="hidden md:col-span-3 md:col-start-10 md:mt-40 md:block">
            <Photo photo={img.aberto} ratio="3/4" sizes="25vw" />
          </Mask>
          <Stagger className="md:col-span-5 md:col-start-2 md:-mt-12 md:bg-paper md:p-10 md:pl-0">
            <p className="eyebrow mb-4">Passo 1</p>
            <h3 className="display h-md text-ivory">1. Chama no WhatsApp</h3>
            <p className="lede mt-4 text-ivory">
              Diga a suíte e o horário.
            </p>
          </Stagger>
        </div>

        {/* II — Stillness: reversed, portrait-led */}
        <div className="mt-28 grid items-center gap-y-12 md:mt-48 md:grid-cols-12">
          <Stagger className="order-2 md:order-1 md:col-span-4 md:col-start-2">
            <p className="eyebrow mb-4">Passo 2</p>
            <h3 className="display h-md text-ivory">2. A gente confirma</h3>
            <p className="lede mt-4 text-ivory">
              Disponibilidade confirmada na hora, sem cadastro.
            </p>
          </Stagger>
          <div className="order-1 grid grid-cols-5 gap-4 md:order-2 md:col-span-6 md:col-start-7">
            <Mask direction="up" parallax={5} className="col-span-3">
              <Photo photo={img.entrada} ratio="3/4" sizes="(min-width:768px) 30vw, 60vw" />
            </Mask>
            <Mask direction="up" delay={0.2} className="col-span-2 mt-16">
              <Photo photo={img.chegada} ratio="3/5" sizes="(min-width:768px) 20vw, 40vw" />
            </Mask>
          </div>
        </div>
      </div>

      {/* III — Evenings: full-bleed band with overlaid type */}
      <div className="relative mt-28 md:mt-48">
        <Mask direction="center" parallax={8} className="relative h-[78svh] min-h-[28rem]">
          <Photo photo={img.divisa} sizes="100vw" className="!h-full" />
        </Mask>
        <div className="on-dark pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-forest-deep/70 via-transparent to-transparent">
          <div className="wrap pb-12 text-ivory md:pb-20">
            <p className="eyebrow mb-4">Passo 3</p>
            <TextReveal
              className="display h-lg"
              lines={["3. É só", <em key="v">chegar</em>]}
            />
            <p className="lede mt-5 text-ivory">
              Entrada rápida e discreta, pagamento na chegada.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

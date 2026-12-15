import { img } from "@/content/images";
import { Photo } from "@/components/ui/Photo";
import { Mask } from "@/components/motion/Mask";
import { TextReveal } from "@/components/motion/TextReveal";
import { Stagger } from "@/components/motion/Stagger";

const principles = [
  ["Entrada discreta", "Garagem privativa e atendimento rápido, do seu jeito."],
  ["Reserva pelo WhatsApp", "Consulte disponibilidade e reserve em menos de um minuto."],
  ["Aberto 24 horas", "Chegou de viagem a qualquer hora, a gente te recebe."],
  ["Na divisa PB/PE", "Parada estratégica para quem viaja entre os dois estados."],
];

/** Asymmetric editorial introduction — no centred heading + three cards. */
export function Welcome() {
  return (
    <section id="welcome" className="section-pad relative overflow-hidden">
      <div className="wrap grid items-start gap-y-16 md:grid-cols-12">
        <div className="md:col-span-5 md:pt-24">
          <p className="eyebrow mb-7">Divisa Motel</p>
          <TextReveal
            className="display h-lg"
            lines={["Na divisa,", <em key="k">com discrição.</em>]}
          />
          <Stagger as="ul" variant="slide" className="mt-14 max-w-md border-t hairline">
            {principles.map(([t, d]) => (
              <li key={t} className="flex items-baseline justify-between gap-6 border-b hairline py-5">
                <span className="font-serif text-2xl text-forest">{t}</span>
                <span className="max-w-[15rem] text-right text-sm text-stone">{d}</span>
              </li>
            ))}
          </Stagger>
        </div>

        <div className="relative md:col-span-6 md:col-start-7">
          <Mask direction="up" parallax={5} className="relative">
            <Photo photo={img.divisa} ratio="4/5" sizes="(min-width:768px) 48vw, 100vw" />
          </Mask>
          <Mask
            direction="left"
            delay={0.25}
            className="absolute -bottom-12 -left-6 hidden w-[44%] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.5)] md:block lg:-left-24"
          >
            <Photo photo={img.luxo} ratio="4/3" sizes="22vw" />
          </Mask>
        </div>
      </div>
    </section>
  );
}

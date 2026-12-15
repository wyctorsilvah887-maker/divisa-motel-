import { MAPS_URL } from "@/content/site";
import { img } from "@/content/images";
import { Photo } from "@/components/ui/Photo";
import { Mask } from "@/components/motion/Mask";
import { TextReveal } from "@/components/motion/TextReveal";
import { Stagger } from "@/components/motion/Stagger";
import { Arrow } from "@/components/ui/Icons";

export function Location() {
  return (
    <section id="location" className="section-pad">
      <div className="wrap grid items-center gap-y-14 md:grid-cols-12 md:gap-x-12">
        <div className="md:col-span-5">
          <p className="eyebrow mb-7">Teixeira · PB</p>
          <TextReveal className="display h-lg" lines={["Localização"]} />
          <Stagger className="mt-9">
            <p className="lede">Na divisa entre a Paraíba e Pernambuco, próximo a Teixeira-PB.</p>
            <a href={MAPS_URL} target="_blank" rel="noopener" className="btn btn--ghost-dark mt-10">
              Como chegar <Arrow />
            </a>
          </Stagger>
        </div>
        <Mask direction="center" className="md:col-span-7">
          <Photo photo={img.chegada} ratio="4/3" sizes="(min-width:768px) 58vw, 100vw" />
        </Mask>
      </div>
    </section>
  );
}

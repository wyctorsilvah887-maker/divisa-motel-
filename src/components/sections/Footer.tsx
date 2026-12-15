import Link from "next/link";
import { nav, waLink, WHATSAPP_EXIBIDO } from "@/content/site";
import { Wordmark, Arrow } from "@/components/ui/Icons";
import { Stagger } from "@/components/motion/Stagger";

export function Footer() {
  return (
    <footer id="contact" className="on-dark bg-forest-deep text-ivory">
      <div className="wrap pb-28 pt-24 md:pt-32">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="display h-md max-w-[18ch]">Divisa Motel — <em>divisa PB/PE, região de Teixeira-PB</em></p>
            <a href={waLink()} target="_blank" rel="noopener" className="btn btn--solid mt-10">
              Reservar pelo WhatsApp <Arrow />
            </a>
          </div>
          <Stagger className="grid grid-cols-2 gap-10 md:col-span-6 md:pl-10" items="div">
            <div>
              <ul className="space-y-3 text-sm">
                {nav.map((n) => (
                  <li key={n.label}><Link href={n.href} className="nav-link !tracking-[0.12em]">{n.label}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <ul className="space-y-3 text-sm text-ivory/80">
                <li>WhatsApp: {WHATSAPP_EXIBIDO}</li>
                <li>Atendimento 24h</li>
              </ul>
            </div>
          </Stagger>
        </div>
        <div className="mt-24 border-t hairline pt-10 md:mt-32">
          <p aria-hidden="true" className="display select-none text-center text-[clamp(3.5rem,17vw,16rem)] leading-[0.85] tracking-[0.12em] text-ivory/[0.07]">DIVISA</p>
          <div className="mt-10 flex flex-col justify-between gap-4 text-xs text-ivory/55 md:flex-row">
            <Wordmark className="scale-75 origin-left text-ivory" />
            <p>Proibida a entrada de menores de 18 anos.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

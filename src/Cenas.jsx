// Capa em três cenas reveladas pela rolagem. As ilustrações ocupam o lugar das fotos oficiais.
import { useEffect, useRef } from "react";
import { waLink } from "./hotel.js";

const R = "#b794ff", V = "#dc2626", F = "#f3eefa";

function Arte({ children, luz }) {
  return (
    <div className="cena-arte absolute inset-0" style={{ background: luz }}>
      <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="h-full w-full" fill="none" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
        {children}
      </svg>
    </div>
  );
}

const cenas = [
  {
    sobre: "Teixeira · PB/PE",
    titulo: "Sua parada na divisa, com total discrição",
    texto: "Suítes confortáveis na divisa entre a Paraíba e Pernambuco, a poucos minutos de Teixeira. Reserve pelo WhatsApp, sem burocracia e sem exposição.",
    arte: ( // estrada à noite
      <Arte luz="radial-gradient(60% 55% at 75% 30%, #dc262677, transparent), radial-gradient(70% 60% at 25% 40%, #7c3aedaa, transparent), #170f26">
        <path d="M-100 600 L380 300 H420 L900 600Z" fill="#100b19" />
        <path d="M-100 600 L380 300 M900 600 L420 300" stroke={R} opacity=".6" />
        <path d="M400 600 V300" stroke={V} strokeWidth="6" strokeDasharray="34 26" />
        <path d="M0 300 H180 L250 262 L310 300 H490 L580 248 L660 300 H800" stroke={R} opacity=".35" />
      </Arte>
    ),
  },
  {
    sobre: "Divisa Motel",
    titulo: "Entrada discreta",
    texto: "Garagem privativa e atendimento rápido, do seu jeito.",
    arte: ( // portão da garagem
      <Arte luz="radial-gradient(55% 60% at 68% 55%, #dc262688, transparent), linear-gradient(160deg, #2b1028, #100b19)">
        <g className="desenho">
        <path d="M400 520 V210 L560 130 L720 210 V520" stroke={R} />
        <rect x="435" y="270" width="250" height="250" fill="#130d1f" stroke={F} opacity=".8" />
        {[305, 340, 375, 410, 445].map((y) => <path key={y} d={`M435 ${y} H685`} stroke={R} opacity=".45" />)}
        <path d="M435 500 H685" stroke={V} strokeWidth="7" />
        <path d="M0 520 H800" stroke={R} opacity=".5" />
        </g>
      </Arte>
    ),
  },
  {
    sobre: "Divisa Motel",
    titulo: "Aberto 24 horas",
    texto: "Chegou de viagem a qualquer hora, a gente te recebe.",
    arte: ( // suíte à noite
      <Arte luz="radial-gradient(50% 55% at 70% 40%, #7c3aedcc, transparent), linear-gradient(200deg, #32175e, #100b19 75%)">
        <g className="desenho">
        <circle cx="650" cy="140" r="46" stroke={F} opacity=".7" />
        <path d="M360 500 V300 M360 430 H740 V500 M740 430 V385 a30 30 0 0 0 -30 -30 H470 V430" stroke={F} opacity=".85" />
        <rect x="385" y="380" width="72" height="42" rx="14" stroke={R} />
        <path d="M300 500 H800" stroke={V} strokeWidth="5" />
        </g>
      </Arte>
    ),
  },
];

const faixa = (v, a, b) => Math.min(1, Math.max(0, (v - a) / (b - a)));

export default function Cenas() {
  const raiz = useRef(null);

  useEffect(() => {
    const el = raiz.current;
    const parado = matchMedia("(prefers-reduced-motion: reduce)");
    let quadro = 0;
    const desenha = () => {
      quadro = 0;
      const camadas = el.querySelectorAll(".cena");
      el.classList.toggle("viva", !parado.matches);
      if (parado.matches) {
        camadas.forEach((c) => c.querySelectorAll("[style-anim]").forEach((n) => n.removeAttribute("style")));
        return;
      }
      const palco = el.firstElementChild;
      const p = faixa(palco.getBoundingClientRect().top - el.getBoundingClientRect().top, 0, el.offsetHeight - palco.offsetHeight);
      const troca = [faixa(p, 0.18, 0.4), faixa(p, 0.58, 0.8)];
      camadas.forEach((c, i) => {
        const entra = i === 0 ? 1 : troca[i - 1];
        const sai = i === 2 ? 0 : troca[i];
        c.style.clipPath = `inset(${(1 - entra) * 100}% 0 0 0)`;
        c.querySelector(".cena-arte").style.transform = `scale(${1.25 - 0.25 * entra + 0.1 * sai})`;
        const texto = c.querySelector(".cena-texto");
        const ve = faixa(entra, 0.45, 1) * (1 - faixa(sai, 0, 0.55));
        texto.style.opacity = ve;
        texto.style.visibility = ve < 0.02 ? "hidden" : "visible";
        texto.style.transform = `translateY(${(1 - faixa(entra, 0.45, 1)) * 60 - faixa(sai, 0, 0.55) * 60}px)`;
      });
      el.querySelectorAll(".marcador").forEach((m, i) => (m.style.opacity = i === (troca[1] > 0.5 ? 2 : troca[0] > 0.5 ? 1 : 0) ? 1 : 0.3));
    };
    const pede = () => (quadro ||= requestAnimationFrame(desenha));
    desenha();
    addEventListener("scroll", pede, { passive: true });
    addEventListener("resize", pede);
    parado.addEventListener("change", pede);
    return () => {
      cancelAnimationFrame(quadro);
      removeEventListener("scroll", pede);
      removeEventListener("resize", pede);
      parado.removeEventListener("change", pede);
    };
  }, []);

  return (
    <section ref={raiz} className="cenas">
      <div className="palco">
        {cenas.map((c, i) => {
          const H = i === 0 ? "h1" : "h2";
          return (
            <div key={c.titulo} className="cena">
              {c.arte}
              <div className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />
              <div className="cena-texto relative mx-auto flex h-full w-full max-w-6xl flex-col justify-end px-6 pb-28 md:pb-20 text-primary-foreground">
                <p className="text-sm uppercase tracking-[0.3em]">{c.sobre}</p>
                <H className="mt-4 max-w-3xl text-5xl leading-tight sm:text-7xl">{c.titulo}</H>
                <p className="mt-4 max-w-xl opacity-85">{c.texto}</p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a href={waLink()} target="_blank" rel="noopener" className="bg-accent px-6 py-3 text-accent-foreground uppercase tracking-widest text-sm">Reservar pelo WhatsApp</a>
                  <a href="#suites" className="border border-primary-foreground px-6 py-3 uppercase tracking-widest text-sm">Ver suítes e preços</a>
                </div>
              </div>
            </div>
          );
        })}
        <div className="pontos absolute right-4 top-1/2 flex -translate-y-1/2 flex-col gap-2" aria-hidden="true">
          {cenas.map((c) => <span key={c.titulo} className="marcador h-6 w-0.5 bg-foreground" />)}
        </div>
      </div>
    </section>
  );
}

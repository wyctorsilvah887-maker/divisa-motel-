// Layout adaptado de nexodesupport/hotel-website-template (MIT, ver LICENSE-hotel-website-template)
import { useState } from "react";
import { MAPS_URL, PERIODOS, SUITES, WHATSAPP_EXIBIDO, waLink } from "./hotel.js";

const nav = [["#suites", "Suítes"], ["#como-funciona", "Como funciona"], ["#localizacao", "Localização"]];
const perks = [
  ["Entrada discreta", "Garagem privativa e atendimento rápido, do seu jeito."],
  ["Reserva pelo WhatsApp", "Consulte disponibilidade e reserve em menos de um minuto."],
  ["Aberto 24 horas", "Chegou de viagem a qualquer hora, a gente te recebe."],
  ["Na divisa PB/PE", "Parada estratégica para quem viaja entre os dois estados."],
];
const passos = [
  ["1. Chama no WhatsApp", "Diga a suíte e o horário."],
  ["2. A gente confirma", "Disponibilidade confirmada na hora, sem cadastro."],
  ["3. É só chegar", "Entrada rápida e discreta, pagamento na chegada."],
];
const faq = [
  ["Precisa reservar antes?", "Não é obrigatório, mas reservando pelo WhatsApp você garante a suíte no horário que quer."],
  ["Quais as formas de pagamento?", "Pix, cartão e dinheiro, direto na chegada."],
  ["O atendimento é discreto?", "Totalmente. Garagem privativa e equipe treinada para atender com rapidez e sigilo."],
  ["Funciona a noite toda?", "Sim, atendimento 24 horas, todos os dias."],
];
const externo = { target: "_blank", rel: "noopener" };

function Titulo({ sobre, children }) {
  return (
    <>
      <p className="text-sm uppercase tracking-[0.3em] text-highlight">{sobre}</p>
      <h2 className="mt-2 text-4xl sm:text-5xl">{children}</h2>
    </>
  );
}

export default function App() {
  const [periodo, setPeriodo] = useState("2h");
  const nomePeriodo = PERIODOS.find(([id]) => id === periodo)[2];

  return (
    <div className="min-h-screen flex flex-col">
      <p className="bg-card px-4 py-2 text-center text-xs text-muted-foreground">
        Prévia demonstrativa para apresentação. Não é o site oficial; preços, contato e endereço são de exemplo.
      </p>
      <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="font-display text-2xl tracking-wide text-highlight">Divisa Motel</a>
          <nav className="flex items-center gap-6 text-sm uppercase tracking-widest">
            {nav.map(([to, label]) => (
              <a key={to} href={to} className="hidden md:inline hover:text-highlight">{label}</a>
            ))}
            <a href={waLink()} {...externo} className="bg-primary px-4 py-2 text-primary-foreground hover:bg-primary/90">Reservar</a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative h-[88vh] min-h-[560px] overflow-hidden">
          <div className="absolute inset-0" style={{ background: "radial-gradient(60% 55% at 75% 25%, #dc262688, transparent), radial-gradient(70% 60% at 25% 45%, #7c3aedaa, transparent), #1a1028" }} />
          <div className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />
          <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-end px-6 pb-28 md:pb-20 text-primary-foreground">
            <p className="text-sm uppercase tracking-[0.3em]">Teixeira · PB/PE</p>
            <h1 className="mt-4 max-w-3xl text-5xl leading-tight sm:text-7xl">Sua parada na divisa, com total discrição</h1>
            <p className="mt-4 max-w-xl opacity-85">Suítes confortáveis na divisa entre a Paraíba e Pernambuco, a poucos minutos de Teixeira. Reserve pelo WhatsApp, sem burocracia e sem exposição.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={waLink()} {...externo} className="bg-accent px-6 py-3 text-accent-foreground uppercase tracking-widest text-sm">Reservar pelo WhatsApp</a>
              <a href="#suites" className="border border-primary-foreground px-6 py-3 uppercase tracking-widest text-sm">Ver suítes e preços</a>
            </div>
          </div>
        </section>

        <section id="suites" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
          <Titulo sobre="Suítes">Suítes e períodos</Titulo>
          <div role="group" aria-label="Período" className="mt-8 inline-flex border">
            {PERIODOS.map(([id, label]) => (
              <button key={id} type="button" aria-pressed={periodo === id} onClick={() => setPeriodo(id)}
                className={`cursor-pointer px-5 py-3 text-sm uppercase tracking-widest ${periodo === id ? "bg-primary text-primary-foreground" : "hover:text-highlight"}`}>
                {label}
              </button>
            ))}
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {SUITES.map((s) => (
              <a key={s.nome} href={waLink(`Olá! Quero reservar a ${s.nome} (${nomePeriodo}). Está disponível?`)} {...externo} className="group flex flex-col bg-card border">
                <div className="overflow-hidden">
                  <div style={{ background: s.fundo }} className="flex aspect-[4/3] w-full items-center justify-center font-display text-3xl italic transition-transform duration-700 group-hover:scale-105">{s.nome}</div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-2xl">{s.nome}</h3>
                  <p className="mt-1 flex-1 text-sm text-muted-foreground">{s.itens}</p>
                  <p className="mt-4 text-sm">a partir de <strong className="text-2xl">R$ {s.precos[periodo]}</strong> / {nomePeriodo}</p>
                  <p className="text-xs text-muted-foreground">valor de exemplo</p>
                  <span className="mt-4 bg-primary py-3 text-center text-sm uppercase tracking-widest text-primary-foreground">Reservar esta suíte</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="bg-secondary">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map(([t, d]) => (
              <div key={t} className="border-t border-accent pt-4">
                <h3 className="text-2xl">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="como-funciona" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
          <Titulo sobre="Passo a passo">Como funciona</Titulo>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {passos.map(([t, d]) => (
              <div key={t} className="border-t border-accent pt-4">
                <h3 className="text-2xl">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="localizacao" className="scroll-mt-20 bg-secondary">
          <div className="mx-auto max-w-3xl px-6 py-24">
            <Titulo sobre="Teixeira · PB">Localização</Titulo>
            <p className="mt-8 text-lg leading-relaxed">Na divisa entre a Paraíba e Pernambuco, próximo a Teixeira-PB.</p>
            <a href={MAPS_URL} {...externo} className="mt-8 inline-block bg-primary px-6 py-3 text-sm uppercase tracking-widest text-primary-foreground">Como chegar</a>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-6 py-24">
          <Titulo sobre="Dúvidas">Perguntas frequentes</Titulo>
          <div className="mt-10">
            {faq.map(([q, a]) => (
              <details key={q} className="border-b">
                <summary className="cursor-pointer py-5 font-display text-2xl">{q}</summary>
                <p className="pb-5 text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 pt-12 pb-28 md:pb-12 sm:grid-cols-3 text-sm">
          <div>
            <p className="font-display text-2xl">Divisa Motel</p>
            <p className="mt-2 opacity-80">Divisa Motel — divisa PB/PE, região de Teixeira-PB</p>
          </div>
          <div className="opacity-80">
            <p>WhatsApp: {WHATSAPP_EXIBIDO}</p>
            <p>Atendimento 24h</p>
          </div>
          <p className="opacity-80">Proibida a entrada de menores de 18 anos.</p>
        </div>
      </footer>

      <a href={waLink()} {...externo} className="fixed inset-x-4 bottom-4 z-50 bg-accent px-6 py-3 text-center text-sm uppercase tracking-widest text-accent-foreground shadow-xl md:left-auto md:right-6">
        Reserva rápida no WhatsApp
      </a>
    </div>
  );
}

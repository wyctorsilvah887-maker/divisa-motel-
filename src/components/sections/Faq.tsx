import { TextReveal } from "@/components/motion/TextReveal";
import { Stagger } from "@/components/motion/Stagger";

const perguntas = [
  ["Precisa reservar antes?", "Não é obrigatório, mas reservando pelo WhatsApp você garante a suíte no horário que quer."],
  ["Quais as formas de pagamento?", "Pix, cartão e dinheiro, direto na chegada."],
  ["O atendimento é discreto?", "Totalmente. Garagem privativa e equipe treinada para atender com rapidez e sigilo."],
  ["Funciona a noite toda?", "Sim, atendimento 24 horas, todos os dias."],
];

export function Faq() {
  return (
    <section id="faq" className="section-pad bg-cream">
      <div className="wrap">
        <TextReveal className="display h-lg mb-16" lines={["Perguntas", <em key="f">frequentes</em>]} />
        <Stagger className="border-t hairline">
          {perguntas.map(([q, a]) => (
            <details key={q} className="border-b hairline">
              <summary className="cursor-pointer py-7 font-serif text-2xl">{q}</summary>
              <p className="lede pb-7">{a}</p>
            </details>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

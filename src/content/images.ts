/** Fundos em gradiente no lugar das fotos. Trocar pelas fotos oficiais após o fechamento. */
export type Photo = { src: string; alt: string; width: number; height: number; focus?: string };
const p = (name: string): Photo => ({ src: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/${name}.jpg`, alt: "", width: 1800, height: 1200 });
export const img = {
  chegada: p("chegada"),
  entrada: p("entrada"),
  reserva: p("reserva"),
  aberto: p("aberto"),
  divisa: p("divisa"),
  standard: p("standard"),
  luxo: p("luxo"),
  master: p("master"),
};

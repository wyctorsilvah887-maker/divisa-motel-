/** Trocar após fechamento: WhatsApp, link do mapa e preços (valores de exemplo). */
export const WHATSAPP = "5583000000000"; // trocar após fechamento (55 + DDD + número)
export const WHATSAPP_EXIBIDO = "(83) 00000-0000"; // trocar após fechamento
export const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Teixeira+PB"; // trocar após fechamento

export const periods = [
  { id: "2h", label: "2h", nome: "2 horas" },
  { id: "4h", label: "4h", nome: "4 horas" },
  { id: "pernoite", label: "Pernoite", nome: "pernoite" },
] as const;
export type PeriodId = (typeof periods)[number]["id"];

export const rooms = [ // preços: trocar após fechamento
  { slug: "standard", name: "Suíte Standard", photo: "standard", details: ["Cama de casal", "Ar-condicionado", "TV", "Frigobar", "Ducha quente"], precos: { "2h": 50, "4h": 70, pernoite: 110 } },
  { slug: "luxo", name: "Suíte Luxo", photo: "luxo", details: ["Tudo da Standard", "Banheira", "Iluminação especial", "Mais espaço"], precos: { "2h": 80, "4h": 110, pernoite: 170 } },
  { slug: "master", name: "Suíte Master", photo: "master", details: ["A maior da casa", "Banheira de hidromassagem", "Área de estar", "O máximo de conforto"], precos: { "2h": 130, "4h": 180, pernoite: 260 } },
] as const;

export const waLink = (msg = "Olá! Quero fazer uma reserva no Divisa Motel.") =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

export const site = {
  name: "Divisa Motel",
  description: "Suítes confortáveis com total discrição na divisa entre a Paraíba e Pernambuco. Reserve pelo WhatsApp, atendimento 24 horas.",
} as const;

export const nav = [
  { label: "Suítes", href: "/#suites" },
  { label: "Como funciona", href: "/#como-funciona" },
  { label: "Localização", href: "/#location" },
  { label: "Dúvidas", href: "/#faq" },
] as const;

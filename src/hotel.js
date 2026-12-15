/* ===== trocar após fechamento ===== */
export const WHATSAPP = "5583000000000"; // trocar após fechamento (55 + DDD + número)
export const WHATSAPP_EXIBIDO = "(83) 00000-0000"; // trocar após fechamento
export const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Teixeira+PB"; // trocar após fechamento

export const PERIODOS = [["2h", "2h", "2 horas"], ["4h", "4h", "4 horas"], ["pernoite", "Pernoite", "pernoite"]];

export const SUITES = [ // preços de exemplo, trocar após fechamento
  { nome: "Suíte Standard", itens: "Cama de casal, ar-condicionado, TV, frigobar e ducha quente.", precos: { "2h": 50, "4h": 70, pernoite: 110 }, fundo: "radial-gradient(circle at 50% 100%, #7c3aed99, transparent 70%), linear-gradient(160deg, #2a1b4a, #100b18)" },
  { nome: "Suíte Luxo", itens: "Tudo da Standard, banheira, iluminação especial e mais espaço.", precos: { "2h": 80, "4h": 110, pernoite: 170 }, fundo: "radial-gradient(circle at 15% 0%, #b794ff77, transparent 65%), linear-gradient(155deg, #4c1d95, #2b0d18)" },
  { nome: "Suíte Master", itens: "A maior da casa: banheira de hidromassagem, área de estar e o máximo de conforto.", precos: { "2h": 130, "4h": 180, pernoite: 260 }, fundo: "radial-gradient(circle at 85% 10%, #dc262699, transparent 65%), linear-gradient(155deg, #7f1d1d, #2e1065)" },
];

export const waLink = (msg = "Olá! Quero fazer uma reserva no Divisa Motel.") =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

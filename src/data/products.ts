export type PaymentType = "pix" | "parcelado";

export interface Product {
  id: number;
  name: string;
  mainImage: string;
  images: string[];
  price: number;
  description: string;

  processor?: string;
  grapicVideo?: string;
  motherboard?: string;
  waterCooler?: string;
  ram?: string;
  fans?: string;
  powerSupply?: string;
  storage?: string;
  case?: string;

  keyboard?: string;
  keycaps?: string;
  switch?: string;
  mouse?: string;
  monitor?: string;

  payment: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Computador Gamer Completo",
    mainImage: "/images/pc/pc-principal.jpg",
    images: [
      "/images/pc/pc-principal.jpg",
      "/images/pc/pc-principal-2.jpg",
      "/images/pc/pc.jpg",
      "/images/pc/monitor.jpg",
      "/images/pc/mouse.jpg",
      "/images/pc/teclado.jpg",
      "/images/pc/switch.jpg",
      "/images/pc/keycaps.jpg",
      "/images/pc/keycap-original.jpg",
      "/images/pc/caixas.jpg",
    ],
    price: 3000,
    description:
      "Computador impecável funcionando muito bem / Troca de pasta termica feita no dia 19/03 / Teclado mod, com espuma e fita dentro, switch trocado, e borrachas nas keycaps. (Acompanha as keycaps originais dele também)",

    processor: "I7 6700",
    grapicVideo: "RX 580 8GB 51RISC",
    motherboard: "H110M-C/BR",
    waterCooler: "RISE MODE RGB 120MM",
    ram: "2X HYPERX 4GB DDR4 2666MHZ",
    fans: "RISE SMART 3X120MM RGB",
    powerSupply: "FONTE 500W TGT",
    storage: "MANCER BLINK 240GB",
    case: "AIGO DARKFLASH DK100",

    keyboard: "MACHENIKE K500",
    keycaps: "REDRAGON CRYSTAL",
    switch: "ATTACK SHARK GLASS",
    mouse: "ATTACK SHARK X11",
    monitor: "INFOWAY 20P",

    payment: "pix",
  },
];

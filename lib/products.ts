export type ArtKind = "recorder" | "wallet" | "radio" | "terminal" | "watch" | "speaker";

export type Category = "Audio" | "Security" | "Wearables" | "Computing";

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  category: Category;
  /** Price in ZAR, whole rand */
  price: number;
  badge?: string;
  art: ArtKind;
  description: string;
  specs: [string, string][];
};

export const categories: Category[] = ["Audio", "Security", "Wearables", "Computing"];

export const products: Product[] = [
  {
    slug: "tp-7-voice-recorder",
    name: "TP-7 Field Recorder",
    tagline: "A tape-deck soul with a titanium shell.",
    category: "Audio",
    price: 17999,
    badge: "New drop",
    art: "recorder",
    description:
      "A pocket field recorder built around a tactile jog dial. 24-bit capture, an on-device assistant and a machined shell that ages like a camera body.",
    specs: [["Capture", "24-bit / 96 kHz"], ["Battery", "Lithium, 14 h"], ["Shell", "Machined titanium"], ["Storage", "128 GB"]],
  },
  {
    slug: "cipher-zero-wallet",
    name: "Cipher Zero Vault",
    tagline: "Cold storage in a card-sized slab.",
    category: "Security",
    price: 3499,
    badge: "Best seller",
    art: "wallet",
    description:
      "An air-gapped hardware wallet with a fingerprint reader, OLED screen and a stainless recovery-seed punch card in the box.",
    specs: [["Display", "OLED 1.3 in"], ["Auth", "Fingerprint + PIN"], ["Body", "Beryllium-grey alloy"], ["Backup", "Punch-card seed"]],
  },
  {
    slug: "neon-pocket-radio",
    name: "Neon Pocket Radio",
    tagline: "FM, DAB and a glow-in-the-dark dial.",
    category: "Audio",
    price: 1899,
    art: "radio",
    description:
      "A palm-sized receiver with a real telescopic antenna, analogue tuning feel and modern DSP underneath.",
    specs: [["Bands", "FM / DAB+"], ["Battery", "USB-C, 30 h"], ["Speaker", "40 mm full-range"], ["Finish", "Powder-coat"]],
  },
  {
    slug: "deck-one-terminal",
    name: "Deck One Terminal",
    tagline: "A pocket Linux terminal with a hardware keyboard.",
    category: "Computing",
    price: 12499,
    badge: "Limited",
    art: "terminal",
    description:
      "Clamshell-free, thumb-typable and entirely yours. Boots to a shell in two seconds and runs for days on a charge.",
    specs: [["CPU", "8-core ARM"], ["Screen", "4.2 in e-paper hybrid"], ["Keys", "Mechanical, 52"], ["OS", "Open Linux"]],
  },
  {
    slug: "chrono-pulse-watch",
    name: "Chrono Pulse",
    tagline: "Seven-segment style, seven-day battery.",
    category: "Wearables",
    price: 4299,
    art: "watch",
    description:
      "A reflective-display smartwatch that looks like 1983 and tracks like 2026.",
    specs: [["Display", "Reflective LCD"], ["Battery", "7 days"], ["Water", "10 ATM"], ["Sensors", "HR, SpO2, GPS"]],
  },
  {
    slug: "orbit-speaker",
    name: "Orbit Speaker",
    tagline: "360° sound from a retro-futurist puck.",
    category: "Audio",
    price: 2799,
    art: "speaker",
    description:
      "A tabletop speaker with a perforated aluminium grille, ambient light ring and stereo pairing.",
    specs: [["Output", "30 W"], ["Battery", "18 h"], ["Link", "Bluetooth 6"], ["Light", "RGB ring"]],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const formatPrice = (n: number) => `R${n.toLocaleString("en-ZA").replace(/,/g, " ")}`;

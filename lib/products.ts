export type ArtKind =
  | "recorder" | "wallet" | "radio" | "terminal" | "watch" | "speaker" // brand-board / legacy art
  | "minipc" | "sbc" | "dac" | "phone";

export type Category = "Computing" | "Audio" | "Rugged phones";

/** A labelled callout on the product visual. Positions are percentages of the visual box. */
export type Callout = {
  title: string;
  text: string;
  side: "left" | "right"; // which edge the label chip sits on
  y: number; // chip top, % of box height
  ax: number; // anchor point the leader line points to, % of box width
  ay: number; // anchor point, % of box height
};

export type Feature = { title: string; text: string };

export type Product = {
  slug: string;
  name: string;
  brand: string;
  tagline: string;
  category: Category;
  /**
   * Price in whole ZAR. `null` = not priced yet: the product shows "Price coming soon",
   * cannot be added to the cart and is rejected by the checkout API. Set a number to put it on sale.
   */
  price: number | null;
  badge?: string;
  featured?: boolean;
  art: ArtKind;
  /** Photos served from /public, e.g. "/products/mind-2-1.jpg". Only use images you have the rights to. */
  images?: string[];
  description: string;
  /** Three labelled callouts drawn around the product visual. Re-position the anchors when real photos are added. */
  callouts: Callout[];
  /** Two short feature cards shown with the product in the hero. */
  features: Feature[];
  specs: [string, string][];
  /** Where the specs were taken from, so they can be re-checked. */
  specSource: string;
};

export const categories: Category[] = ["Computing", "Audio", "Rugged phones"];

// Reference list prices (USD, early 2026) to help set ZAR prices: Mind 2 from ~799, VIM4 ~200,
// Edge2 from ~230, Tone2 Pro ~200, RugKing 3 Pro ~120-145, Xever 7 Pro ~660-730.
export const products: Product[] = [
  {
    slug: "khadas-mind-2",
    name: "Khadas Mind 2",
    brand: "Khadas",
    tagline: "A palm-sized aluminium workstation.",
    category: "Computing",
    price: null,
    badge: "Featured",
    featured: true,
    art: "minipc",
    description:
      "A pocketable unibody mini PC built on Intel Core Ultra. Thunderbolt 4 and USB4 handle power and data over one cable, and a dedicated link connects Khadas expansion modules such as the dock and eGPU.",
    callouts: [
      { title: "Core Ultra 5 / 7", text: "Intel 125H or 155H processor", side: "left", y: 8, ax: 42, ay: 44 },
      { title: "Thunderbolt 4 / USB4", text: "Fast data and display over one cable", side: "right", y: 28, ax: 76, ay: 60 },
      { title: "Up to 64 GB", text: "Memory for heavy multitasking", side: "left", y: 74, ax: 30, ay: 70 },
    ],
    features: [
      { title: "Build", text: "A 435 g aluminium body, just 20 mm thick." },
      { title: "Software", text: "Ships with Windows 11 Home, ready to go." },
    ],
    specs: [
      ["Processor", "Intel Core Ultra 5 125H or Ultra 7 155H"],
      ["Memory", "Up to 64 GB"],
      ["Ports", "Thunderbolt 4 / USB4"],
      ["Weight", "435 g"],
      ["Thickness", "20 mm"],
      ["OS", "Windows 11 Home"],
    ],
    specSource: "https://www.khadas.com/mind-2",
  },
  {
    slug: "khadas-edge2",
    name: "Khadas Edge2",
    brand: "Khadas",
    tagline: "Credit-card-sized ARM PC with a 6 TOPS NPU.",
    category: "Computing",
    price: null,
    art: "sbc",
    description:
      "An ultra-thin single-board computer on the Rockchip RK3588S: eight cores, a Mali-G610 GPU and a built-in AI accelerator, in a board thinner than most phones. Available as a Basic or Pro memory configuration.",
    callouts: [
      { title: "RK3588S", text: "4× A76 + 4× A55 cores", side: "left", y: 8, ax: 32, ay: 40 },
      { title: "6 TOPS NPU", text: "On-device AI acceleration", side: "right", y: 28, ax: 61, ay: 40 },
      { title: "5.7 mm thin", text: "82 × 57.5 mm, only 25 g", side: "left", y: 74, ax: 30, ay: 66 },
    ],
    features: [
      { title: "Size", text: "Credit-card sized and about as thin as a phone." },
      { title: "Memory", text: "8 GB + 32 GB, or 16 GB + 64 GB eMMC." },
    ],
    specs: [
      ["SoC", "Rockchip RK3588S, 4× A76 @ 2.25 GHz + 4× A55"],
      ["GPU", "Mali-G610 MP4"],
      ["NPU", "6 TOPS"],
      ["Memory", "8 GB + 32 GB eMMC (Basic) / 16 GB + 64 GB (Pro)"],
      ["Wireless", "Wi-Fi 6, Bluetooth 5.0"],
      ["Size", "82 × 57.5 × 5.7 mm, 25 g"],
    ],
    specSource: "https://www.khadas.com/edge2",
  },
  {
    slug: "khadas-vim4",
    name: "Khadas VIM4",
    brand: "Khadas",
    tagline: "Octa-core SBC with HDMI input and Wi-Fi 6.",
    category: "Computing",
    price: null,
    art: "sbc",
    description:
      "A single-board computer for makers, digital signage and media projects. It pairs an eight-core Amlogic A311D2 with 4K HDMI in and out, Wi-Fi 6 and a built-in NPU.",
    callouts: [
      { title: "Amlogic A311D2", text: "4× A73 + 4× A53 octa-core", side: "left", y: 8, ax: 32, ay: 40 },
      { title: "HDMI in + out", text: "Capture and display video", side: "right", y: 28, ax: 61, ay: 40 },
      { title: "Wi-Fi 6", text: "With Bluetooth 5.1", side: "left", y: 74, ax: 30, ay: 66 },
    ],
    features: [
      { title: "Graphics", text: "Mali-G52 MP8 GPU and a 3.2 TOPS NPU." },
      { title: "Memory", text: "8 GB LPDDR4X with 32 GB eMMC 5.1 storage." },
    ],
    specs: [
      ["SoC", "Amlogic A311D2, 4× A73 @ 2.2 GHz + 4× A53 @ 2.0 GHz"],
      ["GPU", "Mali-G52 MP8"],
      ["NPU", "3.2 TOPS (current revision)"],
      ["Memory", "8 GB LPDDR4X + 32 GB eMMC 5.1"],
      ["Wireless", "Wi-Fi 6, Bluetooth 5.1"],
      ["Size", "82 × 58 × 13 mm"],
    ],
    specSource: "https://www.khadas.com/vim4",
  },
  {
    slug: "khadas-tone2-pro",
    name: "Khadas Tone2 Pro",
    brand: "Khadas",
    tagline: "Desktop DAC and balanced headphone amp.",
    category: "Audio",
    price: null,
    badge: "Featured",
    featured: true,
    art: "dac",
    description:
      "A slim aluminium DAC and headphone amplifier with a balanced RCA output, a 4.4 mm balanced and a 3.5 mm headphone jack, and full MQA decoding. Two people can listen at once.",
    callouts: [
      { title: "ESS ES9038Q2M", text: "High-resolution DAC chip", side: "left", y: 8, ax: 34, ay: 55 },
      { title: "4.4 mm balanced", text: "Plus 3.5 mm and balanced RCA", side: "right", y: 26, ax: 64, ay: 49 },
      { title: "MQA decoding", text: "Up to 32-bit / 768 kHz, DSD512", side: "left", y: 76, ax: 70, ay: 62 },
    ],
    features: [
      { title: "Amp stage", text: "Four TI OPA1612 op-amps drive your headphones." },
      { title: "Clean signal", text: "THD+N of 0.000126% (−118 dB)." },
    ],
    specs: [
      ["DAC", "ESS ES9038Q2M"],
      ["USB chip", "XMOS XU216, MQA full decoder"],
      ["Outputs", "4.4 mm balanced, 3.5 mm, balanced RCA"],
      ["Formats", "Up to 32-bit / 768 kHz, DSD512"],
      ["THD+N", "0.000126% (−118 dB)"],
      ["Amp stage", "4× TI OPA1612"],
    ],
    specSource: "https://www.khadas.com/tone2pro",
  },
  {
    slug: "ulefone-rugking-3-pro",
    name: "Ulefone RugKing 3 Pro",
    brand: "Ulefone",
    tagline: "A slim, sealed rugged phone with a big battery.",
    category: "Rugged phones",
    price: null,
    art: "phone",
    description:
      "An affordable rugged phone that stays slimmer than most. IP68 and IP69K sealing, a 120 Hz screen, a 5700 mAh battery and a built-in torch.",
    callouts: [
      { title: "IP68 / IP69K", text: "Sealed against dust and water", side: "left", y: 10, ax: 36, ay: 20 },
      { title: "5700 mAh", text: "Large battery, 10 W charging", side: "right", y: 40, ax: 62, ay: 62 },
      { title: "120 Hz display", text: "6.56 in HD+ screen", side: "left", y: 72, ax: 40, ay: 84 },
    ],
    features: [
      { title: "Toughness", text: "IP68 and IP69K sealing in a 286 g body." },
      { title: "Platform", text: "Android 15 with 8 GB RAM and 128 GB plus microSD." },
    ],
    specs: [
      ["Display", "6.56 in, 720 × 1612, 120 Hz"],
      ["Chipset", "Unisoc T7250"],
      ["Memory", "8 GB RAM + 128 GB, microSD slot"],
      ["Battery", "5700 mAh, 10 W charging"],
      ["Protection", "IP68 / IP69K"],
      ["Weight", "286 g"],
      ["OS", "Android 15"],
    ],
    specSource: "https://store.ulefone.com/products/rugking-3-pro",
  },
  {
    slug: "rugone-xever-7-pro",
    name: "RugOne Xever 7 Pro",
    brand: "RugOne",
    tagline: "5G rugged flagship with a swappable battery.",
    category: "Rugged phones",
    price: null,
    badge: "Featured",
    featured: true,
    art: "phone",
    description:
      "A premium rugged 5G phone with an AMOLED display, a user-removable battery and a night-vision and thermal camera setup. Built for site, field and trail work.",
    callouts: [
      { title: "Night vision + thermal", text: "64 MP night camera, thermal sensor", side: "left", y: 10, ax: 36, ay: 20 },
      { title: "Removable battery", text: "5550 mAh with 33 W charging", side: "right", y: 40, ax: 62, ay: 62 },
      { title: "6.67 in AMOLED", text: "1080 × 2400, Dimensity 7025 5G", side: "left", y: 72, ax: 40, ay: 84 },
    ],
    features: [
      { title: "Battery", text: "Swap it yourself. 5550 mAh, 33 W wired charging." },
      { title: "Cameras", text: "50 MP main, 64 MP night vision and a thermal sensor." },
    ],
    specs: [
      ["Display", "6.67 in AMOLED, 1080 × 2400"],
      ["Chipset", "MediaTek Dimensity 7025, 5G"],
      ["Memory", "12 GB RAM + 512 GB UFS 3.1, microSD"],
      ["Battery", "5550 mAh removable, 33 W charging"],
      ["Cameras", "50 MP main, 64 MP night vision, thermal sensor"],
      ["Weight", "325 g"],
      ["OS", "Android 15"],
    ],
    specSource: "https://www.gsmarena.com/rugone_xever_7_pro_5g-14386.php",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const formatPrice = (n: number) => `R${n.toLocaleString("en-ZA").replace(/,/g, " ")}`;
export const priceLabel = (n: number | null) => (n === null ? "Price coming soon" : formatPrice(n));

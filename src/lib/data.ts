export const BRAND = {
  name: "NOIR",
  tagline: "Specialty Dark Roastery",
  address: "Vinohradská 42, Praha 2",
  phone: "+420 777 123 456",
  email: "info@noir-roastery.cz",
  instagram: "@noir.roastery",
};

export const NAV_LINKS = [
  { label: "Nabídka", href: "#drinks" },
  { label: "Příběh", href: "#story" },
  { label: "Naše zrna", href: "#beans" },
  { label: "Atmosféra", href: "#atmosphere" },
  { label: "Menu", href: "#menu" },
  { label: "Navštivte nás", href: "#visit" },
];

export interface Drink {
  name: string;
  subtitle: string;
  description: string;
  notes: string[];
  price: string;
  image: string;
}

export const SIGNATURE_DRINKS: Drink[] = [
  {
    name: "Espresso",
    subtitle: "Dvojitý ristretto",
    description:
      "Intenzivní, sametový shot s bohatou crema. Základ všeho, co děláme.",
    notes: ["Hořká čokoláda", "Pražený ořech", "Karamelový dozvuk"],
    price: "65 Kč",
    image: "/images/espresso.jpg",
  },
  {
    name: "Cappuccino",
    subtitle: "Klasická harmonie",
    description:
      "Espresso, hedvábná mikropěna a jemná latte art. Dokonalý poměr 1:1:1.",
    notes: ["Smetanová textura", "Sladký kakao", "Jemný finish"],
    price: "95 Kč",
    image: "/images/cappuccino.jpg",
  },
  {
    name: "Flat White",
    subtitle: "Sametový ritual",
    description:
      "Dvojitý ristretto s vrstvou hedvábného mléka. Silnější, hladší, intimnější.",
    notes: ["Karamel", "Lískový oříšek", "Vanilka"],
    price: "105 Kč",
    image: "/images/flat-white.jpg",
  },
  {
    name: "Pour Over",
    subtitle: "Filtrovaná čistota",
    description:
      "Pomalé, ruční lití přes Hario V60. Odhaluje původ a charakter každého zrna.",
    notes: ["Citrusová svěžest", "Květinový tón", "Čajová jemnost"],
    price: "115 Kč",
    image: "/images/pour-over.jpg",
  },
  {
    name: "Noir Signature",
    subtitle: "Sezónní speciál",
    description:
      "Espresso tonic s domácím kořeněným sirupem a studenou pěnou. Jen u nás.",
    notes: ["Tonizující hořkost", "Kardamom", "Pomerančová kůra"],
    price: "135 Kč",
    image: "/images/seasonal.jpg",
  },
];

export interface Bean {
  name: string;
  origin: string;
  region: string;
  process: string;
  roastLevel: string;
  altitude: string;
  notes: string[];
  description: string;
  price: string;
}

export const FEATURED_BEAN: Bean = {
  name: "Ethiopia Yirgacheffe",
  origin: "Etiopie",
  region: "Gedeo, Yirgacheffe",
  process: "Praný (washed)",
  roastLevel: "Střední-tmavý",
  altitude: "1 800 – 2 200 m n. m.",
  notes: ["Borůvka", "Jasmin", "Tmavá čokoláda", "Bergamot"],
  description:
    "Zrna z kolébky kávy. Pěstovaná ve stínu původních lesů v nadmořské výšce přes 1 800 metrů. Praný proces odhaluje květinovou eleganci a ovocnou komplexnost, kterou završuje hluboký čokoládový základ.",
  price: "420 Kč / 250g",
};

export const MENU_CATEGORIES = [
  {
    title: "Espresso",
    items: [
      { name: "Espresso", price: "65 Kč" },
      { name: "Doppio", price: "85 Kč" },
      { name: "Ristretto", price: "65 Kč" },
      { name: "Lungo", price: "75 Kč" },
      { name: "Macchiato", price: "75 Kč" },
    ],
  },
  {
    title: "Mléčné nápoje",
    items: [
      { name: "Cappuccino", price: "95 Kč" },
      { name: "Flat White", price: "105 Kč" },
      { name: "Latte", price: "105 Kč" },
      { name: "Cortado", price: "85 Kč" },
      { name: "Mocha", price: "115 Kč" },
    ],
  },
  {
    title: "Filtrovaná káva",
    items: [
      { name: "Pour Over V60", price: "115 Kč" },
      { name: "AeroPress", price: "105 Kč" },
      { name: "Chemex (2 šálky)", price: "195 Kč" },
      { name: "Cold Brew", price: "105 Kč" },
      { name: "Batch Brew", price: "75 Kč" },
    ],
  },
  {
    title: "Pečivo & sladké",
    items: [
      { name: "Croissant", price: "75 Kč" },
      { name: "Pain au chocolat", price: "85 Kč" },
      { name: "Banana bread", price: "85 Kč" },
      { name: "Cheesecake", price: "105 Kč" },
      { name: "Cookie", price: "65 Kč" },
    ],
  },
  {
    title: "Zrna s sebou",
    items: [
      { name: "Espresso blend (250g)", price: "350 Kč" },
      { name: "Single origin (250g)", price: "420 Kč" },
      { name: "Filter blend (250g)", price: "380 Kč" },
      { name: "Decaf (250g)", price: "390 Kč" },
      { name: "Dárkový set", price: "890 Kč" },
    ],
  },
];

export const OPENING_HOURS = [
  { day: "Pondělí — Pátek", hours: "7:00 — 20:00" },
  { day: "Sobota", hours: "8:00 — 20:00" },
  { day: "Neděle", hours: "9:00 — 18:00" },
];

export const ATMOSPHERE_IMAGES = [
  { src: "/images/cafe-interior.jpg", alt: "Interiér kavárny NOIR", span: "large" as const },
  { src: "/images/cafe-detail.jpg", alt: "Portafilter s čerstvě namletou kávou", span: "small" as const },
  { src: "/images/pastry.jpg", alt: "Croissant s espressem", span: "small" as const },
  { src: "/images/roast-process.jpg", alt: "Pražení kávových zrn", span: "large" as const },
];

export interface LookPiece {
  id: string;
  category: "SAREE" | "BLOUSE" | "CHOKER" | "JHUMKAS" | "OTTIYANAM" | "BANGLES";
  name: string;
  price: number;
  image: string;
}

export interface TryLook {
  id: string;
  title: string;
  modelImage: string;
  hueClass?: string;
  pieces: LookPiece[];
}

export const TRY_LOOKS: TryLook[] = [
  {
    id: "look-1",
    title: "Tirupati Crimson",
    modelImage: "/images/mood-wedding.jpg",
    pieces: [
      { id: "l1-s", category: "SAREE", name: "Crimson Dharmavaram Pattu with Temple Border", price: 34500, image: "/images/mood-wedding.jpg" },
      { id: "l1-b", category: "BLOUSE", name: "Antique Gold Zari Silk Blouse", price: 4600, image: "/images/hanger-saree-cutout.png" },
      { id: "l1-c", category: "CHOKER", name: "Lakshmi Kasu Temple Choker", price: 11200, image: "/images/mood-zari.jpg" },
      { id: "l1-j", category: "JHUMKAS", name: "Gold Kemp Bell Jhumkas", price: 4800, image: "/images/mood-zari.jpg" },
      { id: "l1-o", category: "OTTIYANAM", name: "Lepakshi Heritage Vaddanam", price: 16500, image: "/images/hanger-saree-cutout.png" },
      { id: "l1-bg", category: "BANGLES", name: "Crimson & Gold Zari Bangle Stack", price: 3900, image: "/images/mood-wedding.jpg" },
    ],
  },
  {
    id: "look-2",
    title: "Uppada Rani",
    modelImage: "/images/mood-kanchipuram.jpg",
    pieces: [
      { id: "l2-s", category: "SAREE", name: "Rani Pink & Emerald Uppada Jamdani Pattu", price: 32400, image: "/images/mood-kanchipuram.jpg" },
      { id: "l2-b", category: "BLOUSE", name: "Emerald Raw Silk Blouse", price: 4200, image: "/images/hanger-saree-cutout.png" },
      { id: "l2-c", category: "CHOKER", name: "Ruby & Pearl Kemp Choker", price: 9800, image: "/images/mood-zari.jpg" },
      { id: "l2-j", category: "JHUMKAS", name: "Kemp Stone Jhumkas", price: 4400, image: "/images/mood-zari.jpg" },
      { id: "l2-o", category: "OTTIYANAM", name: "Peacock Motif Vaddanam", price: 14500, image: "/images/hanger-saree-cutout.png" },
      { id: "l2-bg", category: "BANGLES", name: "Emerald & Gold Kada Pair", price: 4100, image: "/images/mood-kanchipuram.jpg" },
    ],
  },
  {
    id: "look-3",
    title: "Godavari Plum",
    modelImage: "/images/mood-banarasi.jpg",
    pieces: [
      { id: "l3-s", category: "SAREE", name: "Deep Plum Gold Brocade Gadwal Pattu", price: 38000, image: "/images/mood-banarasi.jpg" },
      { id: "l3-b", category: "BLOUSE", name: "Plum Zari Tissue Blouse", price: 4800, image: "/images/hanger-saree-cutout.png" },
      { id: "l3-c", category: "CHOKER", name: "Polki & Emerald Heritage Choker", price: 12400, image: "/images/mood-zari.jpg" },
      { id: "l3-j", category: "JHUMKAS", name: "Meenakari Pearl Jhumkas", price: 5100, image: "/images/mood-zari.jpg" },
      { id: "l3-o", category: "OTTIYANAM", name: "Floral Filigree Waist Belt", price: 13800, image: "/images/hanger-saree-cutout.png" },
      { id: "l3-bg", category: "BANGLES", name: "Antique Gold Bangle Set", price: 4500, image: "/images/mood-banarasi.jpg" },
    ],
  },
  {
    id: "look-4",
    title: "Mangalagiri Saffron",
    modelImage: "/images/mood-festive.jpg",
    pieces: [
      { id: "l4-s", category: "SAREE", name: "Saffron Turmeric Mangalagiri Nizam Pattu", price: 24600, image: "/images/mood-festive.jpg" },
      { id: "l4-b", category: "BLOUSE", name: "Saffron Raw Silk Blouse", price: 3600, image: "/images/hanger-saree-cutout.png" },
      { id: "l4-c", category: "CHOKER", name: "Mango Mala Gold Choker", price: 9200, image: "/images/mood-zari.jpg" },
      { id: "l4-j", category: "JHUMKAS", name: "Temple Bell Gold Jhumkas", price: 4200, image: "/images/mood-zari.jpg" },
      { id: "l4-o", category: "OTTIYANAM", name: "Slim Coin Vaddanam", price: 12900, image: "/images/hanger-saree-cutout.png" },
      { id: "l4-bg", category: "BANGLES", name: "Turmeric & Gold Glass Bangles", price: 3200, image: "/images/mood-festive.jpg" },
    ],
  },
  {
    id: "look-5",
    title: "Gadwal Bottle Green",
    modelImage: "/images/mood-zari.jpg",
    pieces: [
      { id: "l5-s", category: "SAREE", name: "Bottle Green & Antique Gold Gadwal Kuttu", price: 36200, image: "/images/mood-zari.jpg" },
      { id: "l5-b", category: "BLOUSE", name: "Maroon Zari Silk Blouse", price: 4400, image: "/images/hanger-saree-cutout.png" },
      { id: "l5-c", category: "CHOKER", name: "Nakshi Temple Choker", price: 11800, image: "/images/mood-zari.jpg" },
      { id: "l5-j", category: "JHUMKAS", name: "Gold Jhumkas with Pearl Drops", price: 4600, image: "/images/mood-zari.jpg" },
      { id: "l5-o", category: "OTTIYANAM", name: "Lakshmi Temple Vaddanam", price: 15500, image: "/images/hanger-saree-cutout.png" },
      { id: "l5-bg", category: "BANGLES", name: "Green & Gold Bangle Stack", price: 3800, image: "/images/mood-zari.jpg" },
    ],
  },
  {
    id: "look-6",
    title: "Amaravati Emerald",
    modelImage: "/images/model-emerald-cutout.png",
    pieces: [
      { id: "l6-s", category: "SAREE", name: "Emerald Dharmavaram with Temple Zari", price: 33800, image: "/images/model-emerald-cutout.png" },
      { id: "l6-b", category: "BLOUSE", name: "Mustard Silk Contrast Blouse", price: 3900, image: "/images/hanger-saree-cutout.png" },
      { id: "l6-c", category: "CHOKER", name: "Temple Gold Collar Choker", price: 10500, image: "/images/mood-zari.jpg" },
      { id: "l6-j", category: "JHUMKAS", name: "Antique Gold Jhumkas", price: 4500, image: "/images/mood-zari.jpg" },
      { id: "l6-o", category: "OTTIYANAM", name: "Carved Gold Vaddanam", price: 14900, image: "/images/hanger-saree-cutout.png" },
      { id: "l6-bg", category: "BANGLES", name: "Emerald & Gold Stack", price: 3600, image: "/images/model-emerald-cutout.png" },
    ],
  },
  {
    id: "look-7",
    title: "Lepakshi Ivory",
    modelImage: "/images/model-ivory-cutout.png",
    pieces: [
      { id: "l7-s", category: "SAREE", name: "Ivory Dharmavaram with Elephant Border", price: 32000, image: "/images/model-ivory-cutout.png" },
      { id: "l7-b", category: "BLOUSE", name: "Dusty Rose Silk Blouse", price: 4200, image: "/images/hanger-saree-cutout.png" },
      { id: "l7-c", category: "CHOKER", name: "Pink Stone Temple Choker", price: 9400, image: "/images/mood-zari.jpg" },
      { id: "l7-j", category: "JHUMKAS", name: "Jhumkas with Pearl Drops", price: 4600, image: "/images/mood-zari.jpg" },
      { id: "l7-o", category: "OTTIYANAM", name: "Lepakshi Motif Vaddanam", price: 15000, image: "/images/hanger-saree-cutout.png" },
      { id: "l7-bg", category: "BANGLES", name: "Gold and Dusty Rose Bangle Stack", price: 3800, image: "/images/model-ivory-cutout.png" },
    ],
  },
  {
    id: "look-8",
    title: "Penukonda Terracotta",
    modelImage: "/images/mood-festive.jpg",
    pieces: [
      { id: "l8-s", category: "SAREE", name: "Burnt Orange Medallion Dharmavaram Pattu", price: 31500, image: "/images/mood-festive.jpg" },
      { id: "l8-b", category: "BLOUSE", name: "Peacock Teal Silk Blouse", price: 4100, image: "/images/hanger-saree-cutout.png" },
      { id: "l8-c", category: "CHOKER", name: "Antique Gold Coin Choker", price: 9900, image: "/images/mood-zari.jpg" },
      { id: "l8-j", category: "JHUMKAS", name: "Temple Dome Jhumkas", price: 4300, image: "/images/mood-zari.jpg" },
      { id: "l8-o", category: "OTTIYANAM", name: "Heritage Gold Vaddanam", price: 14200, image: "/images/hanger-saree-cutout.png" },
      { id: "l8-bg", category: "BANGLES", name: "Teal & Gold Bangle Stack", price: 3500, image: "/images/mood-festive.jpg" },
    ],
  },
];

export interface SilkCard {
  id: string;
  titleLine1: string;
  titleLine2: string;
  bgColor: string;
  titleColor: string;
  price: number;
  image: string;
  imageFilter?: string;
  rotateDeg: number;
  translateY: number;
}

export const PICK_SILK_CARDS: SilkCard[] = [
  {
    id: "silk-sindoor",
    titleLine1: "SINDOOR",
    titleLine2: "PATTU",
    bgColor: "#EC8F2E",
    titleColor: "#FFFFFF",
    price: 26400,
    image: "/images/model-emerald-cutout.png",
    rotateDeg: -10,
    translateY: 42,
  },
  {
    id: "silk-uppada",
    titleLine1: "UPPADA",
    titleLine2: "SHO SILK",
    bgColor: "#6A2C91",
    titleColor: "#FFFFFF",
    price: 29800,
    image: "/images/model-ivory-cutout.png",
    rotateDeg: -6.5,
    translateY: 20,
  },
  {
    id: "silk-gadwal",
    titleLine1: "GADWAL",
    titleLine2: "CHECK",
    bgColor: "#A61C2E",
    titleColor: "#FFFFFF",
    price: 19900,
    image: "/images/model-emerald-cutout.png",
    rotateDeg: -3,
    translateY: 6,
  },
  {
    id: "silk-mangalagiri",
    titleLine1: "MANGALAGIRI",
    titleLine2: "GARDEN",
    bgColor: "#F2A93B",
    titleColor: "#1A1412",
    price: 24600,
    image: "/images/model-ivory-cutout.png",
    rotateDeg: 0,
    translateY: 0,
  },
  {
    id: "silk-dharmavaram",
    titleLine1: "DHARMAVARAM",
    titleLine2: "RANI",
    bgColor: "#C8103E",
    titleColor: "#FFFFFF",
    price: 32400,
    image: "/images/model-emerald-cutout.png",
    rotateDeg: 3,
    translateY: 6,
  },
  {
    id: "silk-venkatagiri",
    titleLine1: "VENKATAGIRI",
    titleLine2: "GOLD",
    bgColor: "#F6BE00",
    titleColor: "#1A1412",
    price: 41800,
    image: "/images/model-ivory-cutout.png",
    rotateDeg: 6.5,
    translateY: 20,
  },
  {
    id: "silk-pochampally",
    titleLine1: "POCHAMPALLY",
    titleLine2: "GREEN",
    bgColor: "#1E824C",
    titleColor: "#FFFFFF",
    price: 18600,
    image: "/images/model-emerald-cutout.png",
    rotateDeg: 10,
    translateY: 42,
  },
];

export type RackCategory =
  | "All pieces"
  | "Silk Sarees"
  | "Half Sarees"
  | "Full-Sleeve Blouses"
  | "Half-Sleeve Blouses"
  | "Checked Sarees"
  | "Zari & Brocade";

export interface RackItem {
  id: string;
  name: string;
  price: number;
  image: string;
  hueFilter?: string;
  categories: RackCategory[];
  fabricNote: string;
}

export const RACK_CATEGORIES: RackCategory[] = [
  "All pieces",
  "Silk Sarees",
  "Half Sarees",
  "Full-Sleeve Blouses",
  "Half-Sleeve Blouses",
  "Checked Sarees",
  "Zari & Brocade",
];

export const RACK_ITEMS: RackItem[] = [
  {
    id: "rack-1",
    name: "SRI DHARMAVARAM MAROON PATOLA",
    price: 26500,
    image: "/images/hanger-saree-cutout.png",
    hueFilter: "hue-rotate-[-15deg] saturate-110",
    categories: ["Silk Sarees", "Checked Sarees"],
    fabricNote: "Pure Mulberry Pattu · Handloom Check",
  },
  {
    id: "rack-2",
    name: "SRI DHARMAVARAM ROYAL COBALT ZARI",
    price: 29400,
    image: "/images/hanger-saree-cutout.png",
    hueFilter: "hue-rotate-[175deg] saturate-125",
    categories: ["Silk Sarees", "Zari & Brocade"],
    fabricNote: "Dharmavaram Pattu · Silver-Core Zari",
  },
  {
    id: "rack-3",
    name: "SRI DHARMAVARAM IVORY LEPAKSHI WEAVE",
    price: 31200,
    image: "/images/hanger-saree-cutout.png",
    hueFilter: "saturate-50 brightness-110",
    categories: ["Silk Sarees", "Half Sarees"],
    fabricNote: "Ivory Mulberry · Butti Motifs",
  },
  {
    id: "rack-4",
    name: "SRI DHARMAVARAM MANGALAGIRI CHECK",
    price: 21800,
    image: "/images/hanger-saree-cutout.png",
    hueFilter: "hue-rotate-[35deg] saturate-90",
    categories: ["Silk Sarees", "Checked Sarees", "Half Sarees"],
    fabricNote: "Andhra Handloom · Heritage Plaid",
  },
  {
    id: "rack-5",
    name: "SRI DHARMAVARAM UPPADA RANI KORVAI",
    price: 34000,
    image: "/images/hanger-saree-cutout.png",
    categories: ["Silk Sarees", "Zari & Brocade"],
    fabricNote: "Korvai Temple Border · Pure Zari",
  },
  {
    id: "rack-6",
    name: "SRI DHARMAVARAM TIRUPATI GOLD BROCADE",
    price: 32000,
    image: "/images/hanger-saree-cutout.png",
    categories: ["Silk Sarees", "Zari & Brocade"],
    fabricNote: "Tissue Gold Brocade · Bridal Edit",
  },
  {
    id: "rack-7",
    name: "SRI DHARMAVARAM AMARAVATI STRIPE SILK",
    price: 23400,
    image: "/images/hanger-saree-cutout.png",
    hueFilter: "hue-rotate-[15deg] contrast-105",
    categories: ["Silk Sarees", "Checked Sarees", "Half Sarees"],
    fabricNote: "Handwoven Stripe · Temple Pallu",
  },
  {
    id: "rack-8",
    name: "SRI DHARMAVARAM GODAVARI EMERALD CHECK",
    price: 27900,
    image: "/images/hanger-saree-cutout.png",
    hueFilter: "hue-rotate-[110deg] saturate-105",
    categories: ["Silk Sarees", "Checked Sarees", "Zari & Brocade"],
    fabricNote: "Emerald & Gold · Pure Silk",
  },
  {
    id: "rack-9",
    name: "SRI DHARMAVARAM PENUKONDA KATTAM",
    price: 24500,
    image: "/images/hanger-saree-cutout.png",
    hueFilter: "hue-rotate-[-5deg] brightness-95",
    categories: ["Silk Sarees", "Checked Sarees", "Half Sarees"],
    fabricNote: "Rosewood Kattam · Contrast Border",
  },
  {
    id: "rack-10",
    name: "SRI DHARMAVARAM SAFFRON RAW SILK BLOUSE",
    price: 3600,
    image: "/images/hanger-saree-cutout.png",
    categories: ["Half-Sleeve Blouses"],
    fabricNote: "Raw Mulberry Silk · Zari Neckline",
  },
  {
    id: "rack-11",
    name: "SRI DHARMAVARAM SAGE ZARI BLOUSE",
    price: 3800,
    image: "/images/hanger-saree-cutout.png",
    hueFilter: "hue-rotate-[95deg] saturate-75",
    categories: ["Half-Sleeve Blouses", "Full-Sleeve Blouses"],
    fabricNote: "Sage Silk · Hand Embroidered",
  },
  {
    id: "rack-12",
    name: "SRI DHARMAVARAM RANI VELVET-TRIM BLOUSE",
    price: 4200,
    image: "/images/hanger-saree-cutout.png",
    hueFilter: "hue-rotate-[-45deg] saturate-125",
    categories: ["Full-Sleeve Blouses", "Half-Sleeve Blouses"],
    fabricNote: "Full-Sleeve Silk · Gold Sleeve Cuff",
  },
  {
    id: "rack-13",
    name: "SRI DHARMAVARAM SLATE BLUE SILK BLOUSE",
    price: 3900,
    image: "/images/hanger-saree-cutout.png",
    hueFilter: "hue-rotate-[165deg] saturate-70",
    categories: ["Full-Sleeve Blouses", "Half-Sleeve Blouses"],
    fabricNote: "Handwoven Silk · Tailored Fit",
  },
];

export interface MuseReel {
  id: string;
  number: string;
  duration: string;
  fabric: string;
  title: string;
  location: string;
  image: string;
}

export const MUSE_REELS: MuseReel[] = [
  {
    id: "reel-1",
    number: "REEL 01",
    duration: "0:16",
    fabric: "TISSUE DHARMAVARAM",
    title: "Dharmavaram Gold",
    location: "Weaving hall, Anantapur",
    image: "/images/mood-zari.jpg",
  },
  {
    id: "reel-2",
    number: "REEL 02",
    duration: "0:31",
    fabric: "MANGALAGIRI COTTON SILK",
    title: "Rushikonda Morning",
    location: "Visakhapatnam by the sea",
    image: "/images/mood-festive.jpg",
  },
  {
    id: "reel-3",
    number: "REEL 03",
    duration: "0:17",
    fabric: "GADWAL KATAN",
    title: "Gadwal Kuttu",
    location: "Studio, Godavari red",
    image: "/images/mood-banarasi.jpg",
  },
  {
    id: "reel-4",
    number: "REEL 04",
    duration: "0:15",
    fabric: "DHARMAVARAM PATTU",
    title: "Tirumala Pattu",
    location: "The bride's chamber",
    image: "/images/mood-kanchipuram.jpg",
  },
  {
    id: "reel-5",
    number: "REEL 05",
    duration: "0:38",
    fabric: "UPPADA JAMDANI",
    title: "Vijayawada Sindoor",
    location: "Old-town lanes",
    image: "/images/mood-wedding.jpg",
  },
];

export interface BridalSaree {
  id: string;
  name: string;
  note: string;
  price: number;
  discount?: string;
  image: string;
}

export const BRIDAL_SAREES: BridalSaree[] = [
  {
    id: "bridal-1",
    name: "Lepakshi Temple Crimson",
    note: "Dharmavaram · Antique gold pallu",
    price: 42500,
    image: "/images/mood-zari.jpg",
  },
  {
    id: "bridal-2",
    name: "Tirupati Sindoor Silk",
    note: "Pure Pattu · Temple border",
    price: 36800,
    image: "/images/mood-festive.jpg",
  },
  {
    id: "bridal-3",
    name: "Godavari Muhurtham Pattu",
    note: "Pattu · Zari floral jaal",
    price: 39200,
    discount: "-8%",
    image: "/images/mood-wedding.jpg",
  },
  {
    id: "bridal-4",
    name: "Sri Dharmavaram Kalyanam",
    note: "Pattu · Red-gold pallu",
    price: 27300,
    image: "/images/mood-kanchipuram.jpg",
  },
  {
    id: "bridal-5",
    name: "Nallamala Sage Bridal",
    note: "Uppada Silk · Dual zari",
    price: 34900,
    discount: "-10%",
    image: "/images/mood-bridal.jpg",
  },
  {
    id: "bridal-6",
    name: "Amaravati Plum Heirloom",
    note: "Gadwal Katan · Gold border",
    price: 44000,
    image: "/images/mood-banarasi.jpg",
  },
  {
    id: "bridal-7",
    name: "Swarna Uppada Bridal",
    note: "Tissue Gold · Handwoven pallu",
    price: 48500,
    discount: "-12%",
    image: "/images/mood-festive.jpg",
  },
];

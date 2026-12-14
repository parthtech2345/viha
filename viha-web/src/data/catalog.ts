export interface SpecRow {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  model: string;
  category: string;
  categorySlug: string;
  subtitle?: string;
  description: string;
  specs: SpecRow[];
  secondarySpecsTitle?: string;
  secondarySpecs?: SpecRow[];
}

export interface PPStrapRow {
  itemCode: string;
  width: string;
  thickness: string;
  avgWeight: string;
  avgLength: string;
  avgBreakLoad: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  content: string[];
}

export const COMPANY_INFO = {
  name: "VIHA ENTERPRISES",
  tagline: "THE MOTION BEHIND MODERN PACKAGING",
  heroDescription:
    "Industrial packaging solutions serving the PP/PET domain and multiple industries with dependable supply, practical expertise and a streamlined business approach.",
  experience: "12+ Years of Experience",
  established: "2015",
  phones: ["+91 99740 15469", "+91 93270 59590", "+91 90543 59590"],
  email: "vihapack14@gmail.com",
  website: "www.vihaenterprise.com",
  address:
    "Gala No. B-19, Infinity Industrial Park, Plot No. 165/C/1, Near Via Ground, GIDC, Vapi – 396 195",
};

export const ABOUT_CONTENT = {
  paragraphs: [
    "Established in 2015, Viha Enterprises is a Vapi-based company specializing in the supply of industrial packaging machinery, materials and solutions across diverse industry sectors.",
    "Backed by a skilled team of engineers and professionals, we combine technical understanding with a customer-focused approach to meet evolving industrial requirements.",
    "Our commitment to quality, competitive pricing, timely deliveries and transparent business practices forms the foundation of lasting customer relationships. We strive to deliver solutions that enhance operational efficiency and create long-term value for every business we serve.",
  ],
  qualityAssurance:
    "At Viha Enterprises, quality is an integral part of our commitment to customer satisfaction. Our solutions undergo stringent quality checks to ensure reliable performance, operational efficiency and consistency. We focus on delivering dependable solutions that meet industrial requirements while ensuring ease of operation and maintenance.",
  vision:
    "To be a preferred partner in industrial packaging, recognized for quality, reliability and innovative solutions that contribute to the growth and efficiency of industries.",
  mission:
    "To deliver dependable and cost-effective packaging solutions through technical expertise, consistent quality, timely service and transparent business practices, while building long-term customer relationships.",
};

export const WHY_CHOOSE_US = [
  {
    title: "Quality-Driven Approach",
    description:
      "Stringent quality checks ensure reliable performance, operational efficiency, and consistency.",
  },
  {
    title: "Experienced Team",
    description:
      "Backed by skilled engineers and professionals with 12+ years of industrial packaging expertise.",
  },
  {
    title: "Competitive Pricing",
    description:
      "Cost-effective packaging machinery and consumables engineered for long-term operational value.",
  },
  {
    title: "Timely Delivery",
    description:
      "Dependable supply chain and prompt dispatch to keep your production lines moving.",
  },
  {
    title: "Transparent Dealings",
    description:
      "Honest, straightforward business practices that build lasting customer partnerships.",
  },
  {
    title: "Customer-Centric Approach",
    description:
      "Tailored machinery and strapping solutions matched to your exact industrial requirements.",
  },
];

export const CLIENTELE: { name: string; logo?: string }[] = [
  { name: "Shree Gitanjali Packwell", logo: "/images/clients/shree-gitanjali.png" },
  { name: "KEI Wires & Cables", logo: "/images/clients/kei.png" },
  { name: "Ronch", logo: "/images/clients/ronch.png" },
  { name: "Midmark", logo: "/images/clients/midmark.png" },
  { name: "Uniphos" },
  { name: "Apple", logo: "/images/clients/apple.png" },
  { name: "Strata Geosystems (India) Pvt. Ltd.", logo: "/images/clients/strata.png" },
  { name: "X-Chem Polymer & Adhesive", logo: "/images/clients/x-chem.png" },
  { name: "Haikawa Appliances", logo: "/images/clients/haikawa.png" },
  { name: "Mehta Tubes Ltd.", logo: "/images/clients/mehta-tubes.png" },
  { name: "Wellpet", logo: "/images/clients/wellpet.png" },
  { name: "Nice Pack", logo: "/images/clients/nice-pack.png" },
  { name: "Megapet", logo: "/images/clients/megapet.png" },
  { name: "Olive Ecopak Pvt. Ltd.", logo: "/images/clients/olive-ecopak.png" },
  { name: "KGN", logo: "/images/clients/kgn.png" },
  { name: "Linc Pens", logo: "/images/clients/linc-pens.png" },
  { name: "Crown Spout Caps & Closures Pvt. Ltd.", logo: "/images/clients/crown.png" },
  { name: "Joyo", logo: "/images/clients/joyo.png" },
  { name: "Donear Industries Ltd.", logo: "/images/clients/donear.png" },
];

export const PRODUCT_CATEGORIES = [
  { slug: "all", name: "All Products" },
  { slug: "semi-auto-strapping", name: "Semi-Automatic Strapping" },
  { slug: "pneumatic-strapping", name: "Pneumatic Strapping" },
  { slug: "fully-auto-strapping", name: "Fully Automatic Strapping" },
  { slug: "carton-sealing", name: "Carton Sealing & Tapping" },
  { slug: "band-sealer", name: "Continuous Band Sealer" },
  { slug: "battery-strapping", name: "Battery Strapping Tool" },
  { slug: "shrink-l-sealer", name: "Shrink Tunnel & L-Sealers" },
  { slug: "pp-strap", name: "PP Strap / Strapping Tape" },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: "ve-90",
    model: "PP BOX STRAPPING MACHINE – VE-90",
    category: "Semi-Automatic Strapping Machine",
    categorySlug: "semi-auto-strapping",
    description:
      "Compact, reliable semi-automatic PP box strapping machine ideal for medium-volume carton strapping.",
    specs: [
      { label: "Power Supply", value: "220V 50Hz 1Ph, 0.65KW" },
      { label: "Speed", value: "1.5 Sec / Strap" },
      { label: "Machine Tension", value: "5–40 KGS" },
      { label: "Strap Width", value: "8–15 mm" },
      { label: "Strap Thickness", value: "0.50–0.80 mm" },
      { label: "Minimum Package Size", value: "10 cm" },
      { label: "Maximum Package Size", value: "No limit" },
      { label: "Machine Weight", value: "80 Kg" },
      { label: "Machine Dimension", value: "895mm (L) × 565mm (W) × 735mm (H)" },
    ],
  },
  {
    id: "ve-306",
    model: "PP BOX STRAPPING MACHINE – VE-306",
    category: "Semi-Automatic Strapping Machine",
    categorySlug: "semi-auto-strapping",
    subtitle: "Cabinet Close Type",
    description:
      "Heavy-duty closed-cabinet semi-automatic strapping machine with multi-voltage support.",
    specs: [
      { label: "Model", value: "VE-306 (Cabinet close type)" },
      { label: "Speed", value: "1.5 Sec / Strap" },
      { label: "Machine Tension", value: "5–45 KGS" },
      { label: "Strap Width", value: "9–15 mm" },
      { label: "Strap Thickness", value: "0.50–0.80 mm" },
      { label: "Minimum Package Size", value: "10 cm" },
      { label: "Maximum Package Size", value: "No limit" },
      { label: "Machine Weight", value: "85 Kgs" },
      { label: "Power Supply", value: "110/220/230/240V, 50/60Hz 1Ph, 0.65KW" },
      { label: "Machine Dimension", value: "895mm (L) × 565mm (W) × 735mm (H)" },
    ],
  },
  {
    id: "ve-504h",
    model: "PP BOX STRAPPING MACHINE – VE-504H",
    category: "Semi-Automatic Strapping Machine",
    categorySlug: "semi-auto-strapping",
    subtitle: "High-Tension Cabinet Close Type",
    description:
      "High-tension closed-cabinet semi-automatic strapping machine up to 60 KGS tension.",
    specs: [
      { label: "Model", value: "VE-504H (Cabinet close type)" },
      { label: "Machine Tension", value: "5–60 KGS" },
      { label: "Speed", value: "1.5 Sec / Strap" },
      { label: "Strap Width", value: "9–15 mm" },
      { label: "Strap Thickness", value: "0.50–0.80 mm" },
      { label: "Minimum Package Size", value: "10 cm" },
      { label: "Maximum Package Size", value: "No limit" },
      { label: "Machine Weight", value: "94 Kgs" },
      { label: "Power Supply", value: "110/220/230/240V, 50/60Hz 1Ph, 0.65KW" },
      { label: "Machine Dimension", value: "895mm (L) × 565mm (W) × 735mm (H)" },
    ],
  },
  {
    id: "hd-aqd-19",
    model: "HD-AQD-19",
    category: "Pneumatic Strapping Tool",
    categorySlug: "pneumatic-strapping",
    description:
      "Heavy-duty pneumatic friction-welding strapping tool for PET & PP straps up to 4500 N max tension.",
    specs: [
      { label: "Size", value: "280 × 160 × 180 mm" },
      { label: "Weight", value: "3.8 Kg / 8.4 Lb" },
      { label: "Strap Material", value: "PET Strap & PP Strap" },
      { label: "Strap Width", value: "13 mm to 19 mm" },
      { label: "Air Pressure", value: "5–8 Bar" },
      { label: "Tensioning Force", value: "350 Kg" },
      { label: "Sealing Mode", value: "Friction Welding" },
      { label: "Strap Thickness", value: "0.5–1.27 mm" },
      { label: "Welding Time", value: "2.5 to 4 Sec" },
      { label: "Max Tension", value: "4500 N" },
    ],
  },
  {
    id: "aqd-19",
    model: "AQD-19",
    category: "Pneumatic Strapping Tool",
    categorySlug: "pneumatic-strapping",
    description:
      "Versatile pneumatic strapping tool for 12–19 mm PET & PP straps with friction-weld sealing.",
    specs: [
      { label: "Size", value: "280 × 160 × 180 mm" },
      { label: "Weight", value: "3.8 Kg / 8.4 Lb" },
      { label: "Strap Material", value: "PET Strap & PP Strap" },
      { label: "Strap Width", value: "12 mm to 19 mm" },
      { label: "Air Pressure", value: "5–8 Bar" },
      { label: "Tensioning Force", value: "350 Kg" },
      { label: "Sealing Mode", value: "Friction Welding" },
      { label: "Strap Thickness", value: "0.6–1.27 mm" },
      { label: "Welding Time", value: "2.5 to 4 Sec" },
      { label: "Max Tension", value: "3500 N" },
    ],
  },
  {
    id: "pw-0860ac",
    model: "PW 0860AC",
    category: "Fully Automatic Strapping Machine",
    categorySlug: "fully-auto-strapping",
    description:
      "3-phase fully automatic arch strapping machine with heat sealing and 90 kg maximum tension.",
    specs: [
      { label: "Power Supply", value: "3 Phase, 450 Volt, 50 Hz" },
      { label: "Power Consumption", value: "850W (0.85 kW)" },
      { label: "Sealing Method", value: "Heat Sealing" },
      { label: "Speed", value: "2.4 Sec / Strap" },
      { label: "PP Strap Width", value: "12 mm" },
      { label: "Requirement Size", value: "12 mm × 0.7 mm" },
      { label: "Min. Box Packing Size", value: "90 mm × 90 mm" },
      { label: "Max. Packing Size", value: "W 800 mm × L 580 mm × H 500 mm" },
      { label: "Arch Size", value: "W 850 mm × H 600 mm" },
      { label: "Machine Dimension", value: "L 1140 mm × W 640 mm × H 1535 mm" },
      { label: "Tension Force", value: "Maximum 90 kg" },
      { label: "Machine Weight", value: "250 kg" },
    ],
  },
  {
    id: "ve-2860ac",
    model: "VE-2860AC",
    category: "Fully Automatic Strapping Machine",
    categorySlug: "fully-auto-strapping",
    description:
      "Wide-arch fully automatic strapping machine for larger cartons up to 1250 mm width.",
    specs: [
      { label: "Power Supply", value: "3 Ph. 450-volt 50 Hz" },
      { label: "Power Consumption", value: "850W (0.85 kW)" },
      { label: "Sealing Method", value: "Heat Sealing" },
      { label: "Speed", value: "2.4 Sec / Strap" },
      { label: "PP Strap Width", value: "12 mm" },
      { label: "Requirement Size", value: "12 mm × 0.7 mm" },
      { label: "Min. Box Packing Size", value: "400 mm × 400 mm" },
      { label: "Max. Packing Size", value: "W 1250 mm × L 580 mm × H 500 mm" },
      { label: "Arch Size", value: "W 1250 mm × H 600 mm" },
      { label: "Tension Force", value: "Maximum 90 kg" },
      { label: "Machine Weight", value: "320 kg" },
    ],
  },
  {
    id: "ve-q80u",
    model: "VE-Q80U",
    category: "Fully Automatic Strapping Machine",
    categorySlug: "fully-auto-strapping",
    description:
      "High-speed 1.1 sec/cycle automatic strapping machine with DC motor for narrow 5 mm PP straps.",
    specs: [
      { label: "Power Supply", value: "220V/110V 50/60Hz 1Ph, 500W" },
      { label: "Motor", value: "China VTV DC" },
      { label: "Working Table Height", value: "750 mm" },
      { label: "Speed", value: "1.1 S / Cycle" },
      { label: "Strapping Tension", value: "20–400 N" },
      { label: "Arch Size", value: "W 1250 × H 400 mm" },
      { label: "Strapping Width", value: "5 mm × 0.45 mm" },
      { label: "Strapping Thickness", value: "0.35–0.65 mm" },
      { label: "Core Inner Dia", value: "200 mm" },
      { label: "Min. Packing Size", value: "W 100 × H 50 mm" },
      { label: "Max. Packing Size", value: "W 1200 × H 400 mm" },
    ],
  },
  {
    id: "ve-0860as2r",
    model: "VE-0860AS2R",
    category: "Fully Automatic Strapping Machine",
    categorySlug: "fully-auto-strapping",
    description:
      "28 strap/min automatic strapping machine supporting 9, 12, 15, and 19 mm PP straps.",
    specs: [
      { label: "Power", value: "3Ø 220V/380V/415V/440V, 50/60Hz" },
      { label: "Strapping Head", value: "Standard Type" },
      { label: "Standard Arch Size (W×H)", value: "850 × 600 mm" },
      { label: "PP Strap Width", value: "9, 12, 15, 19 mm" },
      { label: "Strapping Tension", value: "0–70 kg" },
      { label: "Strapping Speed", value: "28 strap/min" },
      { label: "Max. Load", value: "20 kg" },
      { label: "Working Height", value: "810 mm" },
      { label: "Machine Size (L×W×H)", value: "1094 × 640 × 1517 mm" },
    ],
  },
  {
    id: "combo-machine",
    model: "COMBO MACHINE (Carton Sealing & Strapping Line)",
    category: "Automatic Carton Sealing & Strapping Machine Line",
    categorySlug: "carton-sealing",
    description:
      "Integrated automatic carton taping and strapping line for high-throughput end-of-line packaging.",
    specs: [
      { label: "Voltage (V/Hz)", value: "AC 380/50 220/60 3 Phase" },
      { label: "Power", value: "1000 W" },
      { label: "Strapping Speed", value: "≤2.5 Sec / Cycle" },
      { label: "Max. Packaging Size (W×H)", value: "700 × 600 / 800 × 500 mm" },
      { label: "Strapping Force", value: "25–700 N (Adjustable)" },
      { label: "Strap Used", value: "Plastic Strap 12 mm, Thickness 0.7 mm" },
      { label: "Height of Table", value: "750 mm" },
      { label: "External Dimensions", value: "1400 × 620 × 1470 mm" },
      { label: "Max. Loading Weight", value: "30 Kg" },
      { label: "Net Weight", value: "190 Kg" },
    ],
    secondarySpecsTitle: "Carton Sealing Machine Specs",
    secondarySpecs: [
      { label: "Voltage (V/Hz)", value: "AC 380/50 220/60 110/60" },
      { label: "Gross Power", value: "1050 W" },
      { label: "Max. Carton Size (L×W×H)", value: "600 × 500 × 500 mm" },
      { label: "Min. Carton Size (L×W×H)", value: "300 × 130 × 180 mm" },
      { label: "Speed", value: "16 M/Min (600 Pcs/H)" },
      { label: "Height of Table", value: "750 or 830 mm" },
      { label: "External Dimensions", value: "2650 × 1420 × 1565 mm" },
      { label: "Net Weight", value: "385 Kg" },
      { label: "Adhesive Tape", value: "BOPP, PVC, Water-Free Tape Width 72 mm" },
      { label: "Auto Strapping Conveyor", value: "1 Mtr Length" },
    ],
  },
  {
    id: "ve-fxl-6050",
    model: "VE-FXL-6050",
    category: "Carton Tapping – Top and Bottom Drive",
    categorySlug: "carton-sealing",
    description:
      "Top and bottom belt-driven carton taping machine capable of sealing up to 30 cartons/min.",
    specs: [
      { label: "Voltage (V/Hz)", value: "AC 220/50 110/60" },
      { label: "Power", value: "200 W" },
      { label: "Max. Carton Size (W×H)", value: "500 × 600 mm" },
      { label: "Min. Carton Size (W×H)", value: "180 × 130 mm" },
      { label: "Adhesive Tape Materials", value: "BOPP, PVC, Water-free adhesive tape" },
      { label: "Width of Adhesive Tape", value: "48, 60, 76 mm (optional)" },
      { label: "Speed", value: "20 m/min (30 cartons/min)" },
      { label: "External Dimensions", value: "1755 × 800 × (960–1605) mm" },
      { label: "Height of Table", value: "635–780 mm" },
      { label: "Net Weight", value: "30 Kg" },
    ],
  },
  {
    id: "ve-4am",
    model: "VE-4AM",
    category: "Carton Tapping – Top and Bottom Drive",
    categorySlug: "carton-sealing",
    description:
      "Industrial carton taping machine with 3-inch drive head and 500 mm infeed/outfeed roller conveyors.",
    specs: [
      { label: "Tapping Head", value: "3 inches Drive" },
      { label: "Belt Width", value: "50 mm" },
      { label: "Belt Speed", value: "20 meters per minute" },
      { label: "Power Supply", value: "230 V (0.4 KW)" },
      { label: "Drive Motor", value: "0.25 hp – 2 no's Belt" },
      { label: "Maximum Box Size", value: "450 mm (W), 500 mm (H)" },
      { label: "Case Dimensions", value: "L: 200mm–∞ | W: 160–450mm | H: 125–500mm" },
      { label: "Case Weight / Ply", value: "2 to 30 kg | Min. 3 ply" },
      { label: "Machine Size", value: "1080 (L) × 670 (W) × 1460 (H) mm" },
      { label: "Weight", value: "150 kg" },
    ],
  },
  {
    id: "frb-770i",
    model: "FRB-770I / FRB-770IW",
    category: "Continuous Band Sealer",
    categorySlug: "band-sealer",
    description:
      "Horizontal/vertical continuous band sealer in SS/MS body with digital temperature control up to 300°C.",
    specs: [
      { label: "Machine Body", value: "SS / MS" },
      { label: "Voltage", value: "AC 220V / 50Hz" },
      { label: "Motor Power", value: "50 / 100 W" },
      { label: "Sealing Power", value: "300 × 2 W" },
      { label: "Speed", value: "0–16 (0–24) m/min" },
      { label: "Seal Width", value: "10 mm" },
      { label: "Temperature Range", value: "0–300°C" },
      { label: "Conveyor Size (L×W)", value: "844 × 153 mm" },
      { label: "Overall Conveyor Loading", value: "≤ 10 kg" },
      { label: "External Dimensions", value: "844 × 375 × 310 mm" },
      { label: "Net Weight", value: "21.5 Kg" },
    ],
  },
  {
    id: "v-2",
    model: "V-2",
    category: "Battery Power Strapping Tool",
    categorySlug: "battery-strapping",
    description:
      "Cordless battery-powered friction-weld strapping tool with 4500 N max tension for PET & PP straps.",
    specs: [
      { label: "Size", value: "280 × 160 × 180 mm" },
      { label: "Weight", value: "3.8 Kg / 8.4 Lb" },
      { label: "Strap Material", value: "PET Strap & PP Strap" },
      { label: "Strap Width", value: "13 mm to 19 mm" },
      { label: "Tensioning Force", value: "350 Kg" },
      { label: "Sealing Mode", value: "Friction Welding" },
      { label: "Strap Thickness", value: "0.5–1.2 mm" },
      { label: "Welding Time", value: "2.5 to 4 Sec" },
      { label: "Max Tension", value: "4500 N" },
    ],
  },
  {
    id: "jdc-13-16",
    model: "JDC/13-16",
    category: "Battery Power Strapping Tool",
    categorySlug: "battery-strapping",
    description:
      "Ergonomic battery-powered strapping tool for 9–19 mm PET & PP straps with 3500 N max tension.",
    specs: [
      { label: "Size", value: "280 × 160 × 180 mm" },
      { label: "Weight", value: "3.8 Kg / 8.4 Lb" },
      { label: "Strap Material", value: "PET Strap & PP Strap" },
      { label: "Strap Width", value: "9 mm to 19 mm" },
      { label: "Tensioning Force", value: "350 Kg" },
      { label: "Sealing Mode", value: "Friction Welding" },
      { label: "Strap Thickness", value: "0.6–1.27 mm" },
      { label: "Welding Time", value: "2.5 to 4 Sec" },
      { label: "Max Tension", value: "3500 N" },
    ],
  },
  {
    id: "bs-9525",
    model: "BS-9525",
    category: "Shrink Tunnel Machine",
    categorySlug: "shrink-l-sealer",
    description:
      "3-phase shrink tunnel machine with silicon-coated roller conveyor and digital temperature controller.",
    specs: [
      { label: "Power Supply", value: "3-phase AC 380–415V, 50/60 Hz" },
      { label: "Power", value: "6–8 KW" },
      { label: "Machine Size (L×W×H)", value: '39" × 18" × 10"' },
      { label: "Tunnel Chamber", value: '39" long' },
      { label: "Blower", value: "Single Blower, AC Motor 1400 RPM" },
      { label: "Conveyor", value: "Roller type silicon coated tube" },
      { label: "Speed", value: "Variable Speed (PMDC + Gear box)" },
      { label: "Temp. Controller", value: "Digital 0 to 180°C" },
      { label: "Heater", value: "S.S Type tube heater" },
      { label: "Body & Insulation", value: 'MS Powder Coated | Glass Wool 2.5"' },
    ],
  },
  {
    id: "customised-shrink",
    model: "CUSTOMISED SHRINK TUNNEL",
    category: "Shrink Tunnel Machine",
    categorySlug: "shrink-l-sealer",
    description:
      "Customised shrink tunnel with 7 U-type heaters, Multispan TC49 controller, and AC drive.",
    specs: [
      { label: "Power Supply", value: "3 Phase, AC 380/415V (5 KW)" },
      { label: "Machine Length", value: '52"' },
      { label: "Chamber Size (LWH)", value: '36" × 18" × 12"' },
      { label: "Blower", value: "AC motor (0.18 hp) 2800 RPM" },
      { label: "Motor", value: "0.5 hp gear box with AC motor" },
      { label: "Conveyor", value: "8 mm continuous rod with silicon sleeve" },
      { label: "Speed", value: "Variable speed (1 hp AC drive)" },
      { label: "Temp Controller", value: "Digital 0 to 300°C Multispan TC49" },
      { label: "Heater", value: "U Type heater (7 nos)" },
      { label: "Body & Insulation", value: "MS Powder Coated | Glass wool 25 mm" },
    ],
  },
  {
    id: "auto-l-sealer",
    model: "AUTOMATIC L-SEALER & SHRINK MACHINE (HSN: 84224000)",
    category: "Automatic L-Sealer & Shrink Machine",
    categorySlug: "shrink-l-sealer",
    description:
      "Fully automatic POF L-sealer paired with a high-capacity 3-phase shrink tunnel (0–30 pcs/min).",
    specs: [
      { label: "Auto L-Sealer Power", value: "220V/50–60Hz, 1.4 KW" },
      { label: "Capacity", value: "0–30 Pcs/Min (20 M/Min)" },
      { label: "Air Pressure", value: "0.5–0.8 MPA (200 L/Min)" },
      { label: "Max. Film Width / Dia", value: "500 mm / 300 mm (POF)" },
      { label: "L-Sealer Dimensions", value: "1660 × 890 × 1440 mm (300 Kg)" },
    ],
    secondarySpecsTitle: "Shrink Tunnel Specifications",
    secondarySpecs: [
      { label: "Power Supply", value: "380V/50–60Hz, 3 Phase (10 KW)" },
      { label: "Conveyor Speed", value: "0–13 M/Min" },
      { label: "Max. Packaging Size (WH)", value: "400 × 180 mm" },
      { label: "Suitable Film", value: "POF, PVC, PE, etc." },
      { label: "Load Capacity", value: "20 Kg" },
      { label: "External Dimensions", value: "1608 × 705 × 1220 mm (185 Kg)" },
    ],
  },
  {
    id: "l-sealers",
    model: "L SEALERS (WITH & WITHOUT CONVEYOR)",
    category: "L Sealers",
    categorySlug: "shrink-l-sealer",
    description:
      "MS powder-coated L-sealers with 2-second sealing time, available with or without take-away conveyor.",
    specs: [
      { label: "Cutting Size", value: 'L-20", W-15", H-8" inch' },
      { label: "Machine Size", value: "W-27 × L-43 × H-38 inch" },
      { label: "Sealing Time", value: "2 seconds" },
      { label: "Power Consumption", value: "2 kW" },
      { label: "Conveyor Speed Controller", value: "Timer" },
      { label: "Conveyor Motor", value: "1/4 HP" },
      { label: "Body", value: "MS Powder Coated" },
      { label: "Weight", value: "65 kg Approx" },
      { label: "Conv. Belt Thickness (With Conveyor)", value: "2 mm" },
    ],
  },
];

export const PP_STRAP_INFO = {
  description:
    "We are trading in PP straps available in different widths and colors through sophisticated, hi-tech imported fully automatic plant and machinery.",
  availableWidths: "6mm, 8mm, 9mm, 11mm, 12mm, 15mm, 18mm",
  standardColors:
    "Transparent, White, Golden Yellow, Lemon Yellow, Red, Blue, Green, etc.",
  printingFacility:
    "Available as per requirements of quality, sizes & available range of colors.",
  customization: "Entertained with specific requirement.",
  rows: [
    { itemCode: "SA 905", width: "9.00", thickness: "0.50", avgWeight: "5.00", avgLength: "2000", avgBreakLoad: "65–70" },
    { itemCode: "FA 906", width: "9.00", thickness: "0.60", avgWeight: "6.00", avgLength: "2000", avgBreakLoad: "75–80" },
    { itemCode: "SA 1105", width: "11.00", thickness: "0.50", avgWeight: "6.00", avgLength: "2000", avgBreakLoad: "80–85" },
    { itemCode: "FA 1106", width: "11.00", thickness: "0.60", avgWeight: "7.00", avgLength: "2000", avgBreakLoad: "90–95" },
    { itemCode: "SA 1205", width: "12.00", thickness: "0.50", avgWeight: "7.00", avgLength: "2000", avgBreakLoad: "90–95" },
    { itemCode: "FA 1206", width: "12.00", thickness: "0.60", avgWeight: "8.00", avgLength: "2000", avgBreakLoad: "105–110" },
    { itemCode: "SA 1505", width: "15.00", thickness: "0.50", avgWeight: "5.00", avgLength: "1000", avgBreakLoad: "125–130" },
    { itemCode: "FA 1506", width: "15.00", thickness: "0.60", avgWeight: "6.00", avgLength: "1000", avgBreakLoad: "130–135" },
    { itemCode: "FA 1507", width: "15.00", thickness: "0.70", avgWeight: "7.00", avgLength: "1000", avgBreakLoad: "145–150" },
    { itemCode: "FA 1508", width: "15.00", thickness: "0.80", avgWeight: "8.00", avgLength: "1000", avgBreakLoad: "155–160" },
    { itemCode: "SA 1805", width: "18.00", thickness: "0.50", avgWeight: "6.00", avgLength: "1000", avgBreakLoad: "160–165" },
    { itemCode: "SA 1806", width: "18.00", thickness: "0.60", avgWeight: "7.00", avgLength: "1000", avgBreakLoad: "165–170" },
    { itemCode: "SA 1807", width: "18.00", thickness: "0.70", avgWeight: "8.00", avgLength: "1000", avgBreakLoad: "170–175" },
    { itemCode: "SA 1808", width: "18.00", thickness: "0.80", avgWeight: "9.00", avgLength: "1000", avgBreakLoad: "175–180" },
  ] as PPStrapRow[],
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "semi-automatic-vs-fully-automatic-strapping-machines",
    title: "Semi-Automatic vs. Fully Automatic Strapping Machines: Which Fits Your Line?",
    excerpt:
      "Compare throughput, tension range, and ROI between semi-automatic models like VE-90/VE-504H and fully automatic arch machines like PW 0860AC.",
    date: "December 2026",
    category: "Machinery Guide",
    readTime: "4 min read",
    content: [
      "Choosing the right strapping machine depends on your daily carton volume, operator availability, and conveyor integration.",
      "Semi-automatic machines such as the VE-90, VE-306, and VE-504H deliver 1.5 sec/strap cycle times with adjustable tension from 5 to 60 KGS, making them ideal for flexible, medium-volume packing stations.",
      "For high-speed, automated production lines, fully automatic arch strapping machines like the PW 0860AC, VE-2860AC, and VE-0860AS2R (up to 28 straps/min) eliminate manual strap feeding and integrate seamlessly with carton sealers.",
    ],
  },
  {
    slug: "choosing-right-pp-strap-width-and-break-load",
    title: "How to Choose the Right PP Strap Width, Thickness, and Break Load",
    excerpt:
      "A practical breakdown of 9mm to 18mm PP strapping rolls, break load ratings, and custom printing options for industrial cartons.",
    date: "November 2026",
    category: "Consumables",
    readTime: "3 min read",
    content: [
      "Polypropylene (PP) strapping is the backbone of cost-effective carton and pallet unitization. Selecting the right grade prevents strap snapping during transit.",
      "For light-to-medium cartons (65–95 kg break load), 9mm and 11mm straps (SA 905, FA 906, SA 1105) offer excellent economy with 2000-meter roll lengths.",
      "Heavy-duty loads requiring 125–180 kg break load benefit from 15mm and 18mm straps (SA 1505 through SA 1808). Custom brand printing is also available across standard colors.",
    ],
  },
  {
    slug: "pneumatic-vs-battery-strapping-tools",
    title: "Pneumatic vs. Battery-Powered Strapping Tools for Heavy PET & PP Strapping",
    excerpt:
      "Comparing friction-welding tools like HD-AQD-19 and V-2 for palletized loads up to 4500 N tension.",
    date: "October 2026",
    category: "Tools & Equipment",
    readTime: "4 min read",
    content: [
      "Both pneumatic tools (HD-AQD-19, AQD-19) and battery-powered tools (V-2, JDC/13-16) use friction welding to create high-strength seals without metal clips.",
      "Pneumatic tools excel at fixed packing stations with compressed air lines (5–8 Bar), while battery-powered tools give operators complete mobility across warehouses and loading docks.",
    ],
  },
  {
    slug: "optimizing-shrink-tunnel-and-l-sealer-packaging",
    title: "Optimizing Shrink Tunnel & L-Sealer Packaging for POF & PVC Films",
    excerpt:
      "How digital temperature control, silicon-coated rollers, and automatic L-sealers improve finish quality and reduce film waste.",
    date: "September 2026",
    category: "Shrink Packaging",
    readTime: "3 min read",
    content: [
      "Clean, tight shrink wrapping requires matching the L-sealer's cutting capacity with a properly insulated shrink tunnel.",
      "Machines like the BS-9525 and Customised Shrink Tunnel feature digital temperature controllers and variable-speed conveyors to handle POF, PVC, and PE films consistently.",
    ],
  },
];

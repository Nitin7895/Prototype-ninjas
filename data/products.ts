export type CategoryId =
  | "schreibgeraete"
  | "taschen"
  | "textilien"
  | "tassen-flaschen"
  | "elektronik"
  | "kalender"
  | "suesswaren"
  | "praesentpakete";

export type ImageKey =
  | "umbrella"
  | "pen"
  | "bag"
  | "bottle"
  | "notebook"
  | "polo"
  | "usb"
  | "powerbank"
  | "mug"
  | "calendar"
  | "giftset"
  | "board"
  | "sweets"
  | "cap";

export type ProductPhoto = { src: string; alt: string; width: number; height: number };

export type Colour = { name: string; hex: string };

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: CategoryId;
  shortDescription: string;
  description: string;
  articleNumber: string; // placeholder numbers
  features: string[];
  colours: Colour[];
  priceFrom: number; // indicative, net, per unit
  unit: string;
  minimumQuantity: number; // placeholder values
  finishingOptions: string[];
  badge?: "Neu" | "Angebot";
  imageKey: ImageKey; // maps to the placeholder illustration in ProductImage
  /** Real photo (from ex-add.de, draft). When set it replaces the illustration. */
  image?: ProductPhoto;
  featured?: boolean;
  specs: { size: string; material: string; printArea: string };
};

const allCategories: { id: CategoryId; label: string }[] = [
  { id: "schreibgeraete", label: "Schreibgeräte" },
  { id: "taschen", label: "Taschen & Schirme" },
  { id: "textilien", label: "Textilien" },
  { id: "tassen-flaschen", label: "Tassen & Flaschen" },
  { id: "elektronik", label: "Elektronik & Technik" },
  { id: "kalender", label: "Kalender" },
  { id: "suesswaren", label: "Süßwaren" },
  { id: "praesentpakete", label: "Präsentpakete" },
];

export const categoryLabel = (id: CategoryId) =>
  allCategories.find((c) => c.id === id)?.label ?? id;

const navy = { name: "Marineblau", hex: "#172c3d" };
const black = { name: "Schwarz", hex: "#1F2937" };
const white = { name: "Weiß", hex: "#FFFFFF" };
const red = { name: "Rot", hex: "#B42318" };
const silver = { name: "Silber", hex: "#C3CAD4" };
const sky = { name: "Himmelblau", hex: "#4F83CC" };


export const products: Product[] = [
  {
    id: "p-001",
    slug: "taschenschirm-nordwind",
    name: "Taschenschirm Nordwind",
    category: "taschen",
    shortDescription: "Sturmfester Taschenschirm mit großer Druckfläche.",
    description:
      "Der Taschenschirm Nordwind passt in jede Aktentasche und hält auch bei kräftigem Wind stand. Das Gestänge aus Glasfaser ist flexibel und leicht, die Druckfläche auf den Bahnen bietet viel Platz für Ihr Logo.",
    articleNumber: "EA-10021",
    features: [
      "Windfestes Glasfasergestänge",
      "Automatisches Öffnen per Knopfdruck",
      "Wasserabweisender Pongee-Stoff",
      "Inklusive Schutzhülle",
    ],
    colours: [navy, black, red, sky],
    priceFrom: 6.9,
    unit: "Stück",
    minimumQuantity: 100,
    finishingOptions: ["Siebdruck", "Tampondruck"],
    badge: "Neu",
    imageKey: "umbrella",
    image: { src: "/products/taschenschirm-nordwind.webp", alt: "Blauer Taschenschirm, aufgespannt", width: 640, height: 480 },
    featured: true,
    specs: {
      size: "Ø 98 cm, Länge zusammengeklappt 28 cm",
      material: "Pongee-Polyester, Glasfaser",
      printArea: "bis 25 × 25 cm je Bahn",
    },
  },
  {
    id: "p-002",
    slug: "kugelschreiber-classic-alu",
    name: "Kugelschreiber Classic Alu",
    category: "schreibgeraete",
    shortDescription: "Der Klassiker mit Aluminiumschaft und blauer Mine.",
    description:
      "Ein Werbeartikel, der täglich in der Hand liegt: Der Classic Alu schreibt gleichmäßig, liegt gut in der Hand und lässt sich präzise bedrucken oder gravieren. Ideal für große Auflagen.",
    articleNumber: "EA-10034",
    features: [
      "Schaft aus Aluminium",
      "Großraummine, blau schreibend",
      "Druckmechanik mit Metallclip",
      "Auch für große Auflagen geeignet",
    ],
    colours: [silver, navy, black, red],
    priceFrom: 1.54,
    unit: "Stück",
    minimumQuantity: 100,
    finishingOptions: ["Tampondruck", "Gravur"],
    imageKey: "pen",
    image: { src: "/products/kugelschreiber-classic-alu.webp", alt: "Orangefarbener Kugelschreiber aus Aluminium mit Metallclip", width: 640, height: 480 },
    featured: true,
    specs: {
      size: "Länge 14,0 cm, Ø 1,1 cm",
      material: "Aluminium, Kunststoff",
      printArea: "bis 45 × 7 mm",
    },
  },
  {
    id: "p-003",
    slug: "baumwolltasche-mit-reissverschluss",
    name: "Baumwolltasche mit Reißverschluss",
    category: "taschen",
    shortDescription: "Vielseitige Tasche aus Baumwolle mit Reißverschluss.",
    description:
      "Die Baumwolltasche mit Reißverschluss eignet sich als Etui, Kulturbeutel oder Aufbewahrung für Kleinteile. Die glatte Fläche lässt sich großflächig mit Ihrem Logo bedrucken.",
    articleNumber: "EA-10047",
    features: [
      "Baumwollgewebe in Naturfarbe",
      "Reißverschluss",
      "Große Druckfläche",
      "Vielseitig als Etui oder Kulturbeutel",
    ],
    colours: [{ name: "Natur", hex: "#EDE6D3" }],
    priceFrom: 1.89,
    unit: "Stück",
    minimumQuantity: 100,
    finishingOptions: ["Siebdruck", "Stick"],
    imageKey: "bag",
    image: { src: "/products/baumwolltasche-mit-reissverschluss.webp", alt: "Cremefarbene Baumwolltasche mit Reißverschluss", width: 640, height: 480 },
    featured: true,
    specs: {
      size: "Maße auf Anfrage",
      material: "Baumwolle",
      printArea: "Maße auf Anfrage",
    },
  },
  {
    id: "p-004",
    slug: "thermosflasche-thermo-500",
    name: "Thermosflasche Thermo 500",
    category: "tassen-flaschen",
    shortDescription: "Doppelwandig isoliert, hält Getränke stundenlang warm oder kalt.",
    description:
      "Die Thermo 500 begleitet Ihre Kunden zur Arbeit, auf Reisen und in der Freizeit. Die doppelwandige Edelstahlflasche hält Getränke lange auf Temperatur und ist dank Schraubverschluss auslaufsicher.",
    articleNumber: "EA-10052",
    features: [
      "Doppelwandiger Edelstahl, 500 ml",
      "Hält Getränke lange warm oder kalt",
      "Auslaufsicherer Schraubverschluss",
      "Passt in gängige Getränkehalter",
    ],
    colours: [silver, navy, black, white],
    priceFrom: 8.4,
    unit: "Stück",
    minimumQuantity: 100,
    finishingOptions: ["Gravur", "Siebdruck"],
    badge: "Angebot",
    imageKey: "bottle",
    image: { src: "/products/thermosflasche-thermo-500.webp", alt: "Thermosflasche aus Edelstahl mit grünem Griffband", width: 640, height: 480 },
    featured: true,
    specs: {
      size: "Höhe 24,5 cm, Ø 6,8 cm",
      material: "Edelstahl, Kunststoffdeckel",
      printArea: "bis 60 × 60 mm",
    },
  },
  {
    id: "p-005",
    slug: "notizbuch-leder-optik-a5",
    name: "Notizbuch Leder-Optik A5",
    category: "schreibgeraete",
    shortDescription: "Notizbuch im Format A5 mit Einband in Leder-Optik.",
    description:
      "Das Notizbuch im Format A5 hat einen Einband in Leder-Optik mit Verschlusslasche und Lesebändchen. Der Einband lässt sich mit Ihrem Logo prägen oder bedrucken.",
    articleNumber: "EA-10068",
    features: [
      "Format A5",
      "Einband in Leder-Optik",
      "Verschlusslasche",
      "Lesebändchen",
    ],
    colours: [{ name: "Rotbraun", hex: "#7A2E2A" }],
    priceFrom: 3.2,
    unit: "Stück",
    minimumQuantity: 100,
    finishingOptions: ["Prägung", "Siebdruck"],
    imageKey: "notebook",
    image: { src: "/products/notizbuch-leder-optik-a5.webp", alt: "Notizbuch im Format A5 mit rotbraunem Einband in Leder-Optik und Verschlusslasche", width: 640, height: 480 },
    featured: true,
    specs: {
      size: "Format A5",
      material: "Einband in Leder-Optik",
      printArea: "Maße auf Anfrage",
    },
  },
  {
    id: "p-006",
    slug: "poloshirt-business",
    name: "Poloshirt Business",
    category: "textilien",
    shortDescription: "Pflegeleichtes Poloshirt für Team und Auftritt.",
    description:
      "Das Poloshirt Business sitzt bequem, bleibt formstabil und sieht auch nach vielen Wäschen gepflegt aus. Mit gesticktem Logo wird es zur einheitlichen Arbeitskleidung für Ihr gesamtes Team.",
    articleNumber: "EA-10073",
    features: [
      "Baumwollpiqué, 200 g/m²",
      "Formstabiler Kragen, 3-Knopf-Leiste",
      "Herren- und Damenschnitt erhältlich",
      "Waschbar bis 60 °C",
    ],
    colours: [navy, white, red, black],
    priceFrom: 12.9,
    unit: "Stück",
    minimumQuantity: 100,
    finishingOptions: ["Stick", "Siebdruck"],
    imageKey: "polo",
    image: { src: "/products/poloshirt-business.webp", alt: "Schwarzes Poloshirt mit Knopfleiste", width: 640, height: 480 },
    featured: true,
    specs: {
      size: "Größen S bis 3XL",
      material: "100 % Baumwolle, Piqué",
      printArea: "Brust bis 10 × 10 cm",
    },
  },
  {
    id: "p-007",
    slug: "usb-stick-swing-32gb",
    name: "USB-Stick Swing 32 GB",
    category: "elektronik",
    shortDescription: "Kompakter USB-Stick mit schwenkbarem Bügel.",
    description:
      "Der Swing schützt den Anschluss mit einem drehbaren Metallbügel, ganz ohne Kappe, die verloren gehen kann. Auf Wunsch laden wir Ihre Kataloge oder Preislisten vorab auf den Stick.",
    articleNumber: "EA-10085",
    features: [
      "32 GB Speicher, USB 3.0",
      "Schwenkbügel ohne Kappe",
      "Optional mit Daten vorbespielt",
      "Schlüsselring-Öse",
    ],
    colours: [silver, black, navy, red],
    priceFrom: 3.95,
    unit: "Stück",
    minimumQuantity: 100,
    finishingOptions: ["Tampondruck", "Gravur"],
    imageKey: "usb",
    image: { src: "/products/usb-stick-swing-32gb.webp", alt: "USB-Sticks in Silber, Weiß, Blau, Rot und Schwarz", width: 640, height: 480 },
    featured: true,
    specs: {
      size: "5,8 × 1,9 × 0,9 cm",
      material: "Metall, Kunststoff",
      printArea: "bis 25 × 10 mm",
    },
  },
  {
    id: "p-009",
    slug: "keramiktasse-cafe",
    name: "Keramiktasse Café",
    category: "tassen-flaschen",
    shortDescription: "Klassische Tasse mit 300 ml Fassungsvermögen.",
    description:
      "Die Keramiktasse Café ist spülmaschinenfest und lässt sich rundum großflächig bedrucken. Ein Werbeartikel, der im Büro, in der Küche und am Empfang täglich gebraucht wird.",
    articleNumber: "EA-10104",
    features: [
      "300 ml Fassungsvermögen",
      "Spülmaschinen- und mikrowellengeeignet",
      "Rundumdruck möglich",
      "Hochwertige Keramik",
    ],
    colours: [white, navy, red],
    priceFrom: 2.35,
    unit: "Stück",
    minimumQuantity: 100,
    finishingOptions: ["Siebdruck", "Digitaldruck"],
    badge: "Angebot",
    imageKey: "mug",
    featured: true,
    image: { src: "/products/keramiktasse-cafe.webp", alt: "Schwarze Tasse aus Keramik mit Henkel", width: 640, height: 480 },
    specs: {
      size: "Höhe 9,5 cm, Ø 8 cm",
      material: "Keramik",
      printArea: "bis 20 × 8 cm",
    },
  },
  {
    id: "p-011",
    slug: "praesentset-genuss",
    name: "Präsentset Genuss",
    category: "praesentpakete",
    shortDescription: "Geschenkset mit Kaffee, Gebäck und Tasse.",
    description:
      "Mit dem Präsentset Genuss sagen Sie Danke: Es enthält eine Tasse, gemahlenen Kaffee und feines Gebäck in einer stabilen Geschenkbox. Auf Wunsch legen wir Ihre Grußkarte bei.",
    articleNumber: "EA-10127",
    features: [
      "Tasse, Kaffee 125 g und Gebäck",
      "Stabile Geschenkbox mit Banderole",
      "Grußkarte auf Wunsch",
      "Einzeln verpackt und versandfertig",
    ],
    colours: [{ name: "Natur", hex: "#C9A66B" }],
    priceFrom: 14.9,
    unit: "Set",
    minimumQuantity: 100,
    finishingOptions: ["Banderole mit Logo", "Grußkarte"],
    imageKey: "giftset",
    image: { src: "/products/praesentset-genuss.webp", alt: "Präsentkorb mit Wein, Pralinen und Schokolade", width: 640, height: 480 },
    specs: {
      size: "Box 24 × 18 × 9 cm",
      material: "Karton, Keramik, Lebensmittel",
      printArea: "Banderole 24 × 6 cm",
    },
  },
];

/**
 * DISABLED: no matching real photo yet, so these products are hidden from the grid,
 * filters, search, category tiles and product pages. To re-enable one, add its
 * photo under /public/products/, set its `image` field and move it into `products` above.
 */
export const productsAwaitingPhotos: Product[] = [
  {
    id: "p-008",
    slug: "powerbank-slim-5000",
    name: "Powerbank Slim 5000",
    category: "elektronik",
    shortDescription: "Flache Powerbank für unterwegs, 5.000 mAh.",
    description:
      "Wenn der Akku schwächelt, ist sie zur Stelle: Die Slim 5000 passt in jede Jackentasche und lädt ein Smartphone unterwegs mindestens einmal komplett auf. Das Logo bleibt dabei täglich im Blick.",
    articleNumber: "EA-10096",
    features: [
      "5.000 mAh, USB-C und USB-A",
      "Ladestandsanzeige mit vier LEDs",
      "Ladekabel im Lieferumfang",
      "Flaches Gehäuse, nur 9 mm dick",
    ],
    colours: [black, white, navy],
    priceFrom: 7.5,
    unit: "Stück",
    minimumQuantity: 100,
    finishingOptions: ["Tampondruck", "Siebdruck"],
    badge: "Neu",
    imageKey: "powerbank",
    featured: true,
    specs: {
      size: "10,2 × 6,3 × 0,9 cm",
      material: "ABS-Kunststoff, Li-Polymer-Akku",
      printArea: "bis 40 × 25 mm",
    },
  },
  {
    id: "p-010",
    slug: "wandkalender-jahresblick",
    name: "Wandkalender Jahresblick",
    category: "kalender",
    shortDescription: "Übersichtlicher Wandkalender mit Platz für Notizen.",
    description:
      "Der Jahresblick zeigt jeden Monat auf einer eigenen Seite, mit Kalenderwochen und bayerischen Feiertagen. Ihr Firmenlogo und Ihre Kontaktdaten stehen das ganze Jahr im Blick der Kunden.",
    articleNumber: "EA-10112",
    features: [
      "13 Blätter, Spiralbindung",
      "Kalenderwochen und Feiertage",
      "Individuelles Titelblatt mit Logo",
      "Aufhängeöse aus Metall",
    ],
    colours: [{ name: "Standard", hex: "#4F83CC" }],
    priceFrom: 2.8,
    unit: "Stück",
    minimumQuantity: 100,
    finishingOptions: ["Digitaldruck"],
    imageKey: "calendar",
    specs: {
      size: "A3, 29,7 × 42 cm",
      material: "Papier 170 g/m², Metallspirale",
      printArea: "Titelblatt vollflächig",
    },
  },
  {
    id: "p-012",
    slug: "fruehstuecksbrett-buche",
    name: "Frühstücksbrett Buche",
    category: "praesentpakete",
    shortDescription: "Massives Holzbrett mit Gravur, auch als Geschenk.",
    description:
      "Das Frühstücksbrett aus Buchenholz ist robust, lebensmittelecht und eine bleibende Erinnerung. Die Lasergravur macht jedes Brett zu einem persönlichen Geschenk für Kunden und Mitarbeitende.",
    articleNumber: "EA-10139",
    features: [
      "Massives Buchenholz",
      "Lebensmittelecht geölt",
      "Lasergravur dauerhaft und kratzfest",
      "Mit Aufhängeloch",
    ],
    colours: [{ name: "Buche natur", hex: "#C9A66B" }],
    priceFrom: 5.6,
    unit: "Stück",
    minimumQuantity: 100,
    finishingOptions: ["Gravur"],
    imageKey: "board",
    specs: {
      size: "28 × 18 × 1,5 cm",
      material: "Buchenholz, geölt",
      printArea: "bis 15 × 8 cm",
    },
  },
  {
    id: "p-013",
    slug: "schokotaefelchen-mix",
    name: "Schokotäfelchen Mix",
    category: "suesswaren",
    shortDescription: "Einzeln verpackte Täfelchen mit Ihrem Logo auf der Banderole.",
    description:
      "Kleine Aufmerksamkeit mit großer Wirkung: Die Schokotäfelchen sind einzeln verpackt, passen in jeden Briefumschlag und eignen sich ideal als Beilage zu Angeboten und Rechnungen.",
    articleNumber: "EA-10141",
    features: [
      "Je 5 g, einzeln verpackt",
      "Sorten: Vollmilch und Zartbitter",
      "Banderole mit Ihrem Logo",
      "Ideal als Briefbeilage",
    ],
    colours: [{ name: "Gemischt", hex: "#6B3F2A" }],
    priceFrom: 0.62,
    unit: "Stück",
    minimumQuantity: 100,
    finishingOptions: ["Banderole mit Logo"],
    imageKey: "sweets",
    featured: false,
    specs: {
      size: "7 × 4,5 cm je Täfelchen",
      material: "Schokolade, Papierbanderole",
      printArea: "Banderole vollflächig",
    },
  },
  {
    id: "p-014",
    slug: "basecap-classic",
    name: "Basecap Classic",
    category: "textilien",
    shortDescription: "Sechs-Panel-Cap mit verstellbarem Verschluss.",
    description:
      "Die Basecap Classic ist der schnelle Weg zu einheitlichem Auftritt im Außendienst, auf Baustellen und bei Veranstaltungen. Der Klettverschluss passt sich jeder Kopfgröße an.",
    articleNumber: "EA-10153",
    features: [
      "Sechs Panels, vorgeformter Schirm",
      "Verstellbarer Klettverschluss",
      "Atmungsaktive Baumwolle",
      "Stickerei an der Front",
    ],
    colours: [navy, black, red, white],
    priceFrom: 3.4,
    unit: "Stück",
    minimumQuantity: 100,
    finishingOptions: ["Stick"],
    badge: "Angebot",
    imageKey: "cap",
    specs: {
      size: "Einheitsgröße, verstellbar",
      material: "100 % Baumwolle",
      printArea: "Front bis 6 × 5 cm",
    },
  },
];

/** Category tiles: only categories that currently have at least one visible product. */
export const categories = allCategories.filter((c) => products.some((p) => p.category === c.id));

export const featuredProducts = products.filter((p) => p.featured);

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export function getRelated(product: Product, count = 4): Product[] {
  const same = products.filter((p) => p.category === product.category && p.id !== product.id);
  const others = products.filter((p) => p.category !== product.category);
  return [...same, ...others].slice(0, count);
}

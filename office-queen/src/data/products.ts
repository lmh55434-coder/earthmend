/**
 * THE CATALOGUE — the single source of truth for every product on the site.
 *
 * To add a product: copy one entry below, give it a new `slug`, set its
 * `category`, and point its media at files in /public/media/<category>/<slug>/.
 * Navigation, collection pages, product pages, the sitemap and structured
 * data all read from this file, so nothing else needs to change.
 *
 * To add a whole new category (e.g. "dresses"): add it to `categories`
 * below. It appears in the navigation automatically.
 *
 * Any media item without a `src` renders as an art-directed placeholder
 * until the real photo or film is dropped in.
 */

export type MediaRole = "film" | "model" | "design" | "mockup" | "detail";

export interface MediaItem {
  kind: "image" | "video";
  role: MediaRole;
  /** Path under /public, e.g. "/media/tops/sovereign/film.mp4". Omit for a placeholder. */
  src?: string;
  /** Optional WebM version of a video (smaller, served first where supported). */
  webm?: string;
  /** Still frame shown before a video plays. */
  poster?: string;
  /** Set true after running `npm run media` so responsive WebP/AVIF sizes are used. */
  optimized?: boolean;
  alt: string;
  caption?: string;
  /** CSS object-position, e.g. "50% 20%" to keep a face in frame. */
  focus?: string;
  /** Only show this item when the shopper has picked this colour. */
  colour?: string;
  /** A cut-out product image on a transparent background: shown whole, never cropped. */
  flat?: boolean;
}

export interface Colour {
  name: string;
  hex: string;
}

export type Sketch = "blouse" | "shell" | "pencil" | "trousers" | "dress";

export interface Product {
  slug: string;
  category: CategorySlug;
  name: string;
  /** A one-line epithet shown under the name. */
  epithet: string;
  price: number;
  colours: Colour[];
  sizes: string[];
  /** The short, seductive paragraph. */
  story: string;
  /** Longer description for the product page. */
  description: string;
  details: string[];
  fabric: string;
  fit: string;
  care: string;
  /** Optional styling suggestion shown on the product page. */
  styling?: string;
  /** Slugs of pieces that complete the look. */
  pairsWith: string[];
  /** Line-drawing used for placeholders and the design-sketch layer. */
  sketch: Sketch;
  /** Hotspots for the detail loupe, as % positions on the detail image. */
  callouts: { x: number; y: number; label: string }[];
  media: MediaItem[];
}

export type CategorySlug = "tops" | "skirts" | "pants" | "suits-dresses";

export interface Category {
  slug: CategorySlug;
  title: string;
  /** What one piece is called, e.g. "Top". */
  singular: string;
  /** Headline for the collection page. */
  headline: string;
  intro: string;
}

export const currency = { code: "AUD", symbol: "A$" };

export const categories: Category[] = [
  {
    slug: "tops",
    title: "Tops",
    singular: "Top",
    headline: "Necklines that negotiate.",
    intro:
      "Cut close, finished like couture and made to be noticed across a boardroom table. Two silhouettes, one intention: you, unmistakable.",
  },
  {
    slug: "skirts",
    title: "Skirts",
    singular: "Skirt",
    headline: "Every step, a statement.",
    intro:
      "A waist that holds its line and a hem that moves when you do. Tailoring that knows exactly where it is going.",
  },
  {
    slug: "pants",
    title: "Pants",
    singular: "Trousers",
    headline: "Tailored for the long stride.",
    intro:
      "High-waisted, sharply pleated and cut wide, so every step from the lift to the boardroom looks deliberate.",
  },
  {
    slug: "suits-dresses",
    title: "Suits & Dresses",
    singular: "Suit & dress",
    headline: "One piece. Total authority.",
    intro:
      "Peplum tailoring that does the thinking for you. Put it on, walk in, and own the room before you say a word.",
  },
];


/** Builds the cut-out media for one colour of a product: front, back, front-and-back, detail. */
function flats(dir: string, key: string, colour: string, name: string, opts: { detail?: boolean } = {}): MediaItem[] {
  const m = (file: string, role: MediaRole, alt: string, caption: string): MediaItem => ({
    kind: "image", role, src: `/media/${dir}/${key}-${file}.webp`, colour, flat: true, alt, caption,
  });
  return [
    m("front", "mockup", `${name} in ${colour}, front view`, "Front"),
    m("pair", "design", `${name} in ${colour}, front and back views`, "The design"),
    m("back", "mockup", `${name} in ${colour}, back view`, "Back"),
    ...(opts.detail === false ? [] : [m("detail", "detail", `${name} in ${colour}, close-up detail`, "The detail")]),
  ];
}

/* NOTE: names, prices, fabrics and copy below are placeholders written to
   the brand voice. Replace them with the real product information. */
export const products: Product[] = [
  {
    slug: "the-peplum-blazer-top",
    category: "tops",
    name: "The Peplum Blazer Top",
    epithet: "A blazer's authority. A blouse's charm.",
    price: 169, // TODO: confirm price
    colours: [
      { name: "Red", hex: "#b3121f" },
      { name: "White", hex: "#f2eee8" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"], // TODO: confirm sizes
    story:
      "A notched-lapel wrap front, softly puffed sleeves and a flared peplum waist. Tailored enough for the boardroom, feminine enough to be remembered.",
    description:
      "The Peplum Blazer Top takes the structure of a jacket and gives it a waist. A crossover front with notched lapels, short puff sleeves finished with buttoned cuffs, and a flared peplum with an inverted pleat at the back.",
    details: [
      "Notched lapels with crossover wrap front",
      "Short puff sleeves with buttoned cuffs",
      "Fitted, shaped waist",
      "Flared peplum with back inverted pleat",
    ],
    fabric: "Fabric details to come.", // TODO
    fit: "Fitted through the waist, flaring at the hip.",
    care: "Follow the care label.",
    styling: "Wear with the Draped Pencil Skirt for a sharp, feminine line, or with Wide-Leg Trousers for modern power dressing.",
    pairsWith: ["the-draped-pencil-skirt", "the-wide-leg-trousers"],
    sketch: "blouse",
    callouts: [],
    media: [
      ...flats("tops/the-peplum-blazer-top", "red", "Red", "The Peplum Blazer Top"),
      ...flats("tops/the-peplum-blazer-top", "white", "White", "The Peplum Blazer Top"),
    ],
  },
  {
    slug: "the-tailored-linen-peplum-top",
    category: "tops",
    name: "The Tailored Linen V-Neck Peplum Top",
    epithet: "Sleeveless linen, sculpted to the waist.",
    price: 149, // TODO: confirm price
    colours: [
      { name: "Dusty Pink", hex: "#d6a0a6" },
      { name: "Dusty Sea Green", hex: "#9cc2bd" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"], // TODO: confirm sizes
    story:
      "A sophisticated sleeveless linen top with a flattering V-neckline and an elegant peplum. Timeless tailoring with a feminine, contemporary finish.",
    description:
      "A sophisticated sleeveless linen top featuring a flattering V-neckline and elegant peplum silhouette. Designed with structured princess seams to define the waist, this piece combines timeless tailoring with a feminine, contemporary finish.",
    details: [
      "Deep V-neckline with structured shawl-style collar",
      "Sleeveless design",
      "Princess seams on the front and back",
      "Flared peplum hem with centre inverted pleats at the front and back",
      "Invisible centre-back zipper closure",
      "Elegant, tailored silhouette",
    ],
    fabric: "Linen.",
    fit: "Top length: 22.5 in (57.15 cm), measured from the high point shoulder (HPS) to the hem.",
    care: "Follow the care label.",
    styling: "Wear it with the Draped Pencil Skirt for a polished look, or tuck into Wide-Leg Trousers and heels.",
    pairsWith: ["the-draped-pencil-skirt", "the-wide-leg-trousers"],
    sketch: "shell",
    callouts: [
      { x: 22, y: 30, label: "Shawl collar" },
      { x: 58, y: 82, label: "Deep V-neckline" },
    ],
    media: [
      { kind: "image", role: "model", src: "/media/tops/the-tailored-peplum-top/pink-office-front.jpg", optimized: true, colour: "Dusty Pink", alt: "Model in the Tailored Linen V-Neck Peplum Top in dusty pink, leaning on a desk", caption: "At the office" },
      { kind: "image", role: "detail", src: "/media/tops/the-tailored-peplum-top/pink-collar.jpg", optimized: true, colour: "Dusty Pink", alt: "Close-up of the shawl collar and V-neckline in dusty pink linen", caption: "The collar" },
      { kind: "image", role: "model", src: "/media/tops/the-tailored-peplum-top/pink-ensemble.jpg", optimized: true, colour: "Dusty Pink", alt: "the Tailored Linen V-Neck Peplum Top in dusty pink with the beige Draped Pencil Skirt", caption: "The ensemble" },
      { kind: "image", role: "model", src: "/media/tops/the-tailored-peplum-top/pink-office-profile.jpg", optimized: true, colour: "Dusty Pink", alt: "Side profile of the Tailored Linen V-Neck Peplum Top in dusty pink", caption: "Profile" },
      { kind: "image", role: "model", src: "/media/tops/the-tailored-peplum-top/pink-office-back.jpg", optimized: true, colour: "Dusty Pink", alt: "Back view of the Tailored Linen V-Neck Peplum Top in dusty pink, showing the inverted pleat", caption: "The back" },
      { kind: "image", role: "model", src: "/media/tops/the-tailored-peplum-top/pink-back-close.jpg", optimized: true, colour: "Dusty Pink", alt: "Close-up of the invisible back zip and inverted pleat in dusty pink", caption: "The back pleat" },
      { kind: "image", role: "detail", src: "/media/tops/the-tailored-peplum-top/pink-linen.jpg", optimized: true, colour: "Dusty Pink", alt: "Close-up of the dusty pink linen weave", caption: "The linen" },
      { kind: "image", role: "model", src: "/media/tops/the-tailored-peplum-top/pink-office-call.jpg", optimized: true, colour: "Dusty Pink", alt: "Model on a call in the Tailored Linen V-Neck Peplum Top in dusty pink", caption: "On the move" },
      { kind: "image", role: "model", src: "/media/tops/the-tailored-peplum-top/pink-office-walk.jpg", optimized: true, colour: "Dusty Pink", alt: "Model walking away in the Tailored Linen V-Neck Peplum Top in dusty pink", caption: "The exit" },
      { kind: "image", role: "model", src: "/media/tops/the-tailored-peplum-top/look-pink-beige.jpg", optimized: true, colour: "Dusty Pink", alt: "the Tailored Linen V-Neck Peplum Top in dusty pink styled with the beige Draped Pencil Skirt", caption: "Styled with the skirt" },
      { kind: "image", role: "model", src: "/media/tops/the-tailored-peplum-top/look-pink-beige-2.jpg", optimized: true, colour: "Dusty Pink", alt: "Studio portrait in the Tailored Linen V-Neck Peplum Top in dusty pink and the beige Draped Pencil Skirt", caption: "Studio" },
      { kind: "image", role: "model", src: "/media/tops/the-tailored-peplum-top/green-office-front.jpg", optimized: true, colour: "Dusty Sea Green", alt: "Model in the Tailored Linen V-Neck Peplum Top in dusty sea green at the office", caption: "At the office" },
      { kind: "image", role: "detail", src: "/media/tops/the-tailored-peplum-top/green-collar.jpg", optimized: true, colour: "Dusty Sea Green", alt: "Close-up of the shawl collar and V-neckline in dusty sea green linen", caption: "The collar" },
      { kind: "image", role: "model", src: "/media/tops/the-tailored-peplum-top/green-ensemble.jpg", optimized: true, colour: "Dusty Sea Green", alt: "the Tailored Linen V-Neck Peplum Top in dusty sea green with the beige Draped Pencil Skirt", caption: "The ensemble" },
      { kind: "image", role: "model", src: "/media/tops/the-tailored-peplum-top/green-office-profile.jpg", optimized: true, colour: "Dusty Sea Green", alt: "Side profile of the Tailored Linen V-Neck Peplum Top in dusty sea green", caption: "Profile" },
      { kind: "image", role: "model", src: "/media/tops/the-tailored-peplum-top/green-office-back.jpg", optimized: true, colour: "Dusty Sea Green", alt: "Back view of the Tailored Linen V-Neck Peplum Top in dusty sea green, showing the inverted pleat", caption: "The back" },
      { kind: "image", role: "model", src: "/media/tops/the-tailored-peplum-top/green-back-close.jpg", optimized: true, colour: "Dusty Sea Green", alt: "Close-up of the invisible back zip and inverted pleat in dusty sea green", caption: "The back pleat" },
      { kind: "image", role: "detail", src: "/media/tops/the-tailored-peplum-top/green-linen.jpg", optimized: true, colour: "Dusty Sea Green", alt: "Close-up of the dusty sea green linen weave", caption: "The linen" },
      { kind: "image", role: "model", src: "/media/tops/the-tailored-peplum-top/look-green-navy.jpg", optimized: true, colour: "Dusty Sea Green", alt: "the Tailored Linen V-Neck Peplum Top in dusty sea green styled with the navy Draped Pencil Skirt", caption: "Styled with navy" },
      { kind: "image", role: "model", src: "/media/tops/the-tailored-peplum-top/look-green-beige.jpg", optimized: true, colour: "Dusty Sea Green", alt: "the Tailored Linen V-Neck Peplum Top in dusty sea green styled with the beige Draped Pencil Skirt", caption: "Styled with beige" },
      ...flats("tops/the-tailored-peplum-top", "pink", "Dusty Pink", "The Tailored Linen V-Neck Peplum Top"),
      ...flats("tops/the-tailored-peplum-top", "green", "Dusty Sea Green", "The Tailored Linen V-Neck Peplum Top"),
    ],
  },
  {
    slug: "the-draped-pencil-skirt",
    category: "skirts",
    name: "The Draped Pencil Skirt",
    epithet: "Elegant. Feminine. Effortlessly professional.",
    price: 179, // TODO: confirm price
    colours: [
      { name: "Navy Blue", hex: "#1f2747" },
      { name: "Beige", hex: "#d8c2a2" },
    ],
    sizes: ["6", "8", "10", "12", "14", "16"], // TODO: confirm size range
    story:
      "A high-waisted pencil skirt with gathered diagonal drape across the front and a front slit. Refined and feminine, with a polished professional finish.",
    description:
      "Timeless elegance for every day. The Draped Pencil Skirt has a flattering high waist, beautifully gathered diagonal detailing across the front and a stylish front slit. Scuba fabric gives it a structured finish and a smooth, elegant line, and the midi length takes it from the office to business meetings and formal occasions.",
    details: [
      "Elegant high-waisted design",
      "Gathered diagonal front detailing",
      "Flattering pencil skirt silhouette",
      "Stylish front slit",
      "Midi length",
      "Back zip closure",
    ],
    fabric: "Scuba fabric, for a structured finish and a smooth silhouette.",
    fit: "Fitted pencil silhouette with a high waist, falling to midi length.",
    care: "Follow the care label.",
    styling: "Pair with a fitted blouse, an elegant shirt or a tailored top and heels for a sophisticated office look.",
    pairsWith: ["the-peplum-blazer-top", "the-tailored-linen-peplum-top"],
    sketch: "pencil",
    callouts: [
      { x: 50, y: 7, label: "High waist" },
      { x: 60, y: 36, label: "Gathered diagonal drape" },
      { x: 27, y: 88, label: "Front slit" },
    ],
    media: [
      { kind: "image", role: "model", src: "/media/skirts/the-draped-pencil-skirt/navy-front.jpg", optimized: true, colour: "Navy Blue", alt: "Model wearing the Draped Pencil Skirt in navy blue, front view", caption: "The silhouette" },
      { kind: "image", role: "detail", src: "/media/skirts/the-draped-pencil-skirt/navy-detail.jpg", optimized: true, colour: "Navy Blue", alt: "Close-up of the gathered diagonal drape and front slit in navy", caption: "The drape" },
      { kind: "image", role: "model", src: "/media/skirts/the-draped-pencil-skirt/navy-desk.jpg", optimized: true, colour: "Navy Blue", alt: "Navy Draped Pencil Skirt styled with a white shirt at the office", caption: "At the desk" },
      { kind: "image", role: "model", src: "/media/skirts/the-draped-pencil-skirt/navy-seated.jpg", optimized: true, colour: "Navy Blue", alt: "Model seated at her desk in the navy Draped Pencil Skirt", caption: "Seated" },
      { kind: "image", role: "model", src: "/media/skirts/the-draped-pencil-skirt/navy-back.jpg", optimized: true, colour: "Navy Blue", alt: "Back view of the navy Draped Pencil Skirt showing the back zip", caption: "The back zip" },
      { kind: "image", role: "model", src: "/media/skirts/the-draped-pencil-skirt/navy-profile.jpg", optimized: true, colour: "Navy Blue", alt: "Side profile of the navy Draped Pencil Skirt", caption: "Profile" },
      { kind: "image", role: "model", src: "/media/skirts/the-draped-pencil-skirt/navy-leaning.jpg", optimized: true, colour: "Navy Blue", alt: "Model leaning on her desk in the navy Draped Pencil Skirt", caption: "Leaning in" },
      { kind: "image", role: "model", src: "/media/skirts/the-draped-pencil-skirt/navy-back-desk.jpg", optimized: true, colour: "Navy Blue", alt: "Navy Draped Pencil Skirt from behind, by the desk", caption: "Over the shoulder" },
      { kind: "image", role: "model", src: "/media/skirts/the-draped-pencil-skirt/navy-typing.jpg", optimized: true, colour: "Navy Blue", alt: "Model working at her laptop in the navy Draped Pencil Skirt", caption: "At work" },
      { kind: "image", role: "model", src: "/media/skirts/the-draped-pencil-skirt/navy-back-turn.jpg", optimized: true, colour: "Navy Blue", alt: "Model turning, navy Draped Pencil Skirt", caption: "The turn" },
      { kind: "image", role: "model", src: "/media/skirts/the-draped-pencil-skirt/beige-front.jpg", optimized: true, colour: "Beige", alt: "Model wearing the Draped Pencil Skirt in beige, front view", caption: "The silhouette" },
      { kind: "image", role: "detail", src: "/media/skirts/the-draped-pencil-skirt/beige-detail.jpg", optimized: true, colour: "Beige", alt: "Close-up of the gathered diagonal drape and front slit in beige", caption: "The drape" },
      { kind: "image", role: "model", src: "/media/skirts/the-draped-pencil-skirt/beige-desk.jpg", optimized: true, colour: "Beige", alt: "Beige Draped Pencil Skirt styled with a white shirt at the office", caption: "At the desk" },
      { kind: "image", role: "model", src: "/media/skirts/the-draped-pencil-skirt/beige-leaning.jpg", optimized: true, colour: "Beige", alt: "Model leaning on her desk in the beige Draped Pencil Skirt", caption: "Leaning in" },
      { kind: "image", role: "model", src: "/media/skirts/the-draped-pencil-skirt/beige-back.jpg", optimized: true, colour: "Beige", alt: "Back view of the beige Draped Pencil Skirt showing the back zip", caption: "The back zip" },
      { kind: "image", role: "model", src: "/media/skirts/the-draped-pencil-skirt/beige-profile.jpg", optimized: true, colour: "Beige", alt: "Side profile of the beige Draped Pencil Skirt", caption: "Profile" },
      { kind: "image", role: "model", src: "/media/tops/the-tailored-peplum-top/look-pink-beige.jpg", optimized: true, colour: "Beige", alt: "The beige Draped Pencil Skirt styled with the Tailored Linen V-Neck Peplum Top in dusty pink", caption: "With the linen top" },
      { kind: "image", role: "model", src: "/media/tops/the-tailored-peplum-top/look-green-beige.jpg", optimized: true, colour: "Beige", alt: "The beige Draped Pencil Skirt styled with the Tailored Linen V-Neck Peplum Top in dusty sea green", caption: "With sea green" },
      { kind: "image", role: "model", src: "/media/tops/the-tailored-peplum-top/look-green-navy.jpg", optimized: true, colour: "Navy Blue", alt: "The navy Draped Pencil Skirt styled with the Tailored Linen V-Neck Peplum Top in dusty sea green", caption: "With the linen top" },
      ...flats("skirts/the-draped-pencil-skirt", "navy-flat", "Navy Blue", "The Draped Pencil Skirt", { detail: false }),
      ...flats("skirts/the-draped-pencil-skirt", "beige-flat", "Beige", "The Draped Pencil Skirt", { detail: false }),
    ],
  },
  {
    slug: "the-wide-leg-trousers",
    category: "pants",
    name: "The Wide-Leg Trousers",
    epithet: "High waist. Long line. No apologies.",
    price: 189, // TODO: confirm price
    colours: [
      { name: "Black", hex: "#17161a" },
      { name: "Charcoal Grey", hex: "#3d3e44" },
      { name: "Navy Blue", hex: "#1f2747" },
    ],
    sizes: ["6", "8", "10", "12", "14", "16"], // TODO: confirm sizes
    story:
      "High-waisted, front-pleated and cut wide with a pressed crease. They lengthen the leg, hold the waist and move beautifully.",
    description:
      "The Wide-Leg Trousers are the foundation of a powerful wardrobe. A high waistband with belt loops, a button and zip fly, soft front pleats and a wide leg with a sharp pressed crease. Slanted side pockets at the front and welt pockets at the back.",
    details: [
      "High-rise waistband with belt loops",
      "Button and zip fly",
      "Soft front pleats",
      "Wide leg with pressed crease",
      "Side pockets and back welt pockets",
    ],
    fabric: "Fabric details to come.", // TODO
    fit: "High-waisted with a relaxed wide leg.",
    care: "Follow the care label.",
    styling: "Tuck in the Tailored Peplum Top or the Peplum Blazer Top and add a pointed heel.",
    pairsWith: ["the-peplum-blazer-top", "the-tailored-linen-peplum-top"],
    sketch: "trousers",
    callouts: [],
    media: [
      ...flats("pants/the-wide-leg-trousers", "black", "Black", "The Wide-Leg Trousers"),
      ...flats("pants/the-wide-leg-trousers", "charcoal", "Charcoal Grey", "The Wide-Leg Trousers"),
      ...flats("pants/the-wide-leg-trousers", "navy", "Navy Blue", "The Wide-Leg Trousers"),
    ],
  },
  {
    slug: "the-peplum-suit",
    category: "suits-dresses",
    name: "The Peplum Suit",
    epithet: "Head-to-toe command, in burgundy.",
    price: 289, // TODO: confirm price
    colours: [{ name: "Burgundy", hex: "#6e1024" }],
    sizes: ["XS", "S", "M", "L", "XL"], // TODO: confirm sizes
    story:
      "A V-neck peplum top with cap sleeves over a matching pencil skirt. Our signature colour, cut as one unbroken statement.",
    description:
      "The Peplum Suit pairs a cap-sleeve V-neck top, shaped through the waist and finished with a flared peplum, with a matching knee-length pencil skirt. Both close with a back zip for a clean line.",
    details: [
      "V-neckline with cap sleeves",
      "Fitted waist with flared peplum",
      "Matching pencil skirt",
      "Back zip closures",
    ],
    fabric: "Fabric details to come.", // TODO
    fit: "Fitted through the bust, waist and hip.",
    care: "Follow the care label.",
    styling: "Finish with nude or burgundy heels and gold jewellery.",
    pairsWith: ["the-peplum-sheath-dress"],
    sketch: "dress",
    callouts: [],
    media: [...flats("suits-dresses/the-peplum-suit", "burgundy", "Burgundy", "The Peplum Suit")],
  },
  {
    slug: "the-peplum-sheath-dress",
    category: "suits-dresses",
    name: "The Peplum Sheath Dress",
    epithet: "Quiet luxury, with a waist.",
    price: 249, // TODO: confirm price
    colours: [{ name: "Cream", hex: "#eee5d3" }],
    sizes: ["XS", "S", "M", "L", "XL"], // TODO: confirm sizes
    story:
      "A cream sheath with a V-neck, cap sleeves and a peplum that defines the waist. The dress you wear when the day matters.",
    description:
      "The Peplum Sheath Dress is a V-neck, cap-sleeve sheath with a peplum overlay at the waist and a fitted skirt to the knee. A back zip keeps the silhouette smooth.",
    details: [
      "V-neckline with cap sleeves",
      "Peplum waist detail",
      "Fitted sheath silhouette",
      "Back zip closure",
    ],
    fabric: "Fabric details to come.", // TODO
    fit: "Fitted through the bust, waist and hip.",
    care: "Follow the care label.",
    styling: "Wear with champagne heels and a structured handbag.",
    pairsWith: ["the-peplum-suit"],
    sketch: "dress",
    callouts: [],
    media: [...flats("suits-dresses/the-peplum-sheath-dress", "cream", "Cream", "The Peplum Sheath Dress")],
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productsIn = (cat: CategorySlug) => products.filter((p) => p.category === cat);
export const productUrl = (p: Product) => `/${p.category}/${p.slug}`;
export const formatPrice = (n: number) => `${currency.symbol}${n.toLocaleString("en-AU")}`;

/** First media item for a role (optionally matching a colour), falling back to any role. */
export function pick(p: Product, role: MediaRole, colour?: string): MediaItem {
  const pool = p.media.filter((m) => !m.colour || !colour || m.colour === colour);
  return pool.find((m) => m.role === role) ?? pool[0] ?? p.media[0];
}
/** The nth item for a role, falling back to the first. */
export function pickN(p: Product, role: MediaRole, n: number): MediaItem {
  return pickAll(p, role)[n] ?? pick(p, role);
}

/**
 * Picks `roles.length` different media items for a story sequence: the item for each
 * role when the product has one, otherwise the next unused photo, so a product with
 * only model photography still tells a varied story.
 */
export function sequence(p: Product, roles: MediaRole[], colour?: string): MediaItem[] {
  const pool = p.media.filter((m) => !m.colour || !colour || m.colour === colour);
  const used = new Set<MediaItem>();
  const chosen = roles.map((r) => {
    const m = pool.find((x) => x.role === r && !used.has(x));
    if (m) used.add(m);
    return m;
  });
  return chosen.map((m) => {
    if (m) return m;
    const next = pool.find((x) => !used.has(x) && x.role !== "detail") ?? pool[0];
    used.add(next);
    return next;
  });
}

export function pickAll(p: Product, role: MediaRole): MediaItem[] {
  return p.media.filter((m) => m.role === role);
}

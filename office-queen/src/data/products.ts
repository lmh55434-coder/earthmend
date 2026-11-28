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
}

export interface Colour {
  name: string;
  hex: string;
}

export type Sketch = "blouse" | "shell" | "pencil";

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
  /** Slugs of pieces that complete the look. */
  pairsWith: string[];
  /** Line-drawing used for placeholders and the design-sketch layer. */
  sketch: Sketch;
  /** Hotspots for the detail loupe, as % positions on the detail image. */
  callouts: { x: number; y: number; label: string }[];
  media: MediaItem[];
}

export type CategorySlug = "tops" | "skirts";

export interface Category {
  slug: CategorySlug;
  title: string;
  /** Headline for the collection page. */
  headline: string;
  intro: string;
}

export const currency = { code: "AUD", symbol: "A$" };

export const categories: Category[] = [
  {
    slug: "tops",
    title: "Tops",
    headline: "Necklines that negotiate.",
    intro:
      "Cut close, finished like couture and made to be noticed across a boardroom table. Two silhouettes, one intention: you, unmistakable.",
  },
  {
    slug: "skirts",
    title: "Skirts",
    headline: "Every step, a statement.",
    intro:
      "A waist that holds its line and a hem that moves when you do. Tailoring that knows exactly where it is going.",
  },
];

/* NOTE: names, prices, fabrics and copy below are placeholders written to
   the brand voice. Replace them with the real product information. */
export const products: Product[] = [
  {
    slug: "the-sovereign-blouse",
    category: "tops",
    name: "The Sovereign Blouse",
    epithet: "Soft power, tied at the throat.",
    price: 189,
    colours: [
      { name: "Bordeaux", hex: "#6E1024" },
      { name: "Ivory", hex: "#EFE6D8" },
      { name: "Noir", hex: "#1B1416" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    story:
      "A fluid satin blouse with a sculpted bow that falls exactly where attention should. Tuck it in for the 9am. Untie it for the 7pm.",
    description:
      "The Sovereign drapes like silk and behaves like tailoring. A softly gathered shoulder, a long bow you can wear knotted or loose, and cuffs that close with covered buttons — the kind of detail people notice without knowing why.",
    details: [
      "Self-tie bow neckline, wear knotted or open",
      "Covered-button cuffs and concealed placket",
      "Softly gathered shoulder yoke",
      "French seams throughout",
    ],
    fabric: "Heavy satin-back crepe. 95% polyester, 5% elastane.",
    fit: "Relaxed through the body, designed to tuck. Model is 175cm and wears a size S.",
    care: "Cool hand wash or delicate cycle. Hang to dry. Cool iron on reverse.",
    pairsWith: ["the-reign-pencil-skirt"],
    sketch: "blouse",
    callouts: [
      { x: 50, y: 22, label: "Self-tie bow" },
      { x: 22, y: 78, label: "Covered-button cuff" },
      { x: 62, y: 55, label: "Concealed placket" },
    ],
    media: [
      { kind: "video", role: "film", alt: "Model walking through an office in The Sovereign Blouse", caption: "In motion" },
      { kind: "image", role: "model", alt: "Model in The Sovereign Blouse, three-quarter view", caption: "On the body" },
      { kind: "image", role: "design", alt: "Original design drawing of The Sovereign Blouse", caption: "The design" },
      { kind: "image", role: "mockup", alt: "The Sovereign Blouse flat-lay mockup", caption: "The piece" },
      { kind: "image", role: "detail", alt: "Close-up of the bow and satin finish", caption: "The detail" },
      { kind: "image", role: "model", alt: "Model in The Sovereign Blouse, seated at a desk", caption: "At the desk" },
    ],
  },
  {
    slug: "the-regent-top",
    category: "tops",
    name: "The Regent Top",
    epithet: "Square shoulders. Straight answers.",
    price: 159,
    colours: [
      { name: "Noir", hex: "#1B1416" },
      { name: "Bordeaux", hex: "#6E1024" },
      { name: "Champagne", hex: "#D8C3A0" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    story:
      "A sculpted, sleeveless top with a square neckline and princess seams that trace you rather than hide you. Under a blazer it whispers. Without one, it speaks.",
    description:
      "The Regent is built like a jacket and worn like a second skin. Structured straps, a clean square neckline and contour seams that shape the waist — finished with a concealed back zip so the line stays unbroken from every angle.",
    details: [
      "Square neckline with structured straps",
      "Contour princess seams front and back",
      "Concealed back zip",
      "Fully lined",
    ],
    fabric: "Double-weave stretch crepe. 68% polyester, 28% viscose, 4% elastane.",
    fit: "Close-fitting. If between sizes, take the larger. Model is 176cm and wears a size S.",
    care: "Dry clean recommended, or cool delicate wash inside out.",
    pairsWith: ["the-reign-pencil-skirt"],
    sketch: "shell",
    callouts: [
      { x: 50, y: 20, label: "Square neckline" },
      { x: 36, y: 55, label: "Contour seam" },
      { x: 70, y: 32, label: "Structured strap" },
    ],
    media: [
      { kind: "video", role: "film", alt: "Model in The Regent Top turning toward camera", caption: "In motion" },
      { kind: "image", role: "model", alt: "Model in The Regent Top with a blazer over her shoulders", caption: "On the body" },
      { kind: "image", role: "design", alt: "Original design drawing of The Regent Top", caption: "The design" },
      { kind: "image", role: "mockup", alt: "The Regent Top mockup", caption: "The piece" },
      { kind: "image", role: "detail", alt: "Close-up of the square neckline", caption: "The detail" },
      { kind: "image", role: "model", alt: "Model in The Regent Top, side profile", caption: "Profile" },
    ],
  },
  {
    slug: "the-reign-pencil-skirt",
    category: "skirts",
    name: "The Reign Pencil Skirt",
    epithet: "High waist. Higher standards.",
    price: 179,
    colours: [
      { name: "Bordeaux", hex: "#6E1024" },
      { name: "Noir", hex: "#1B1416" },
    ],
    sizes: ["6", "8", "10", "12", "14", "16"],
    story:
      "A high-rise pencil skirt that sculpts the waist, follows the hip and opens at the back with a walking split. Made for the walk from the lift to the corner office.",
    description:
      "The Reign sits high, holds firm and moves beautifully. A contoured waistband with gold-tone buttons, back darts for a sculpted line and an 18cm walking split so every stride looks deliberate.",
    details: [
      "Contoured high-rise waistband",
      "Gold-tone signature buttons",
      "18cm back walking split",
      "Midi length, falls just below the knee",
    ],
    fabric: "Stretch suiting twill. 72% polyester, 24% viscose, 4% elastane.",
    fit: "Fitted at waist and hip. Model is 175cm and wears a size 8.",
    care: "Dry clean recommended.",
    pairsWith: ["the-sovereign-blouse", "the-regent-top"],
    sketch: "pencil",
    callouts: [
      { x: 50, y: 12, label: "Contoured waistband" },
      { x: 66, y: 12, label: "Signature buttons" },
      { x: 50, y: 86, label: "Walking split" },
    ],
    media: [
      { kind: "video", role: "film", alt: "Model walking in The Reign Pencil Skirt", caption: "In motion" },
      { kind: "image", role: "model", alt: "Model in The Reign Pencil Skirt, full length", caption: "On the body" },
      { kind: "image", role: "design", alt: "Original design drawing of The Reign Pencil Skirt", caption: "The design" },
      { kind: "image", role: "mockup", alt: "The Reign Pencil Skirt mockup", caption: "The piece" },
      { kind: "image", role: "detail", alt: "Close-up of the waistband buttons", caption: "The detail" },
      { kind: "image", role: "model", alt: "Back view showing the walking split", caption: "From behind" },
    ],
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
export function pickAll(p: Product, role: MediaRole): MediaItem[] {
  return p.media.filter((m) => m.role === role);
}

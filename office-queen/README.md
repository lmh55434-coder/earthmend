# Office Queen — Lead Like a Queen

The brand website for Office Queen. It's built with React, Vite and TypeScript, with plain CSS and Lenis for smooth scrolling.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # sitemap → typecheck → build → prerender
```

## The creative concept

The site works like a digital lookbook. Each page reads like chapters in a magazine.

| Page | Experience |
|---|---|
| **Home** | Opening ceremony: the crown emblem, the name and the tagline appear, then the curtain lifts. **Hero**: a full-bleed campaign film folds into an arch (the shape of the crown and Q) as "Lead / Queen" part around it. **Manifesto**: the text lights up word by word as you read. **Your office / Your rules / Your crown** slide past each other. **The Crown Collection** spread has parallax cards; hover a card and the model photo wipes over the mockup. **One day. Every room.** is a pinned horizontal journey from 08:47 to after hours, with a gold "sun" tracking the day. **Look closer.** opens a circular loupe from the model photo onto the fabric detail, with labelled callouts. **Choose your entrance** has expanding Tops/Skirts doors. |
| **Tops / Skirts** | Each product is a chapter. The media stage stays fixed while the story scrolls past, and the stage changes from design drawing to mockup to model to film. |
| **Product** | The model film plays full-bleed, then pushes in while a circle opens onto the close-up detail. Below that, the editorial gallery has a hover magnifier, next to a sticky purchase panel with colour, size and accordion. Colour changes re-tint the garment. Then "Complete the look" pairing, then "Also in the court". |

A burgundy curtain with a crown sweeps across between pages. Grain texture, gold hairlines and Cormorant, Cinzel and Jost typography give it a printed-editorial feel.

## Adding products and media

Everything is in **`src/data/products.ts`**:

- **New product:** copy an entry, change `slug`, `category`, copy and `media`. Navigation, collection pages, product pages, pairings, the sitemap and SEO data all update automatically.
- **New category** (for example dresses): add it to `categories` and widen the `CategorySlug` type.
- **Media:** put files in `public/media/<category>/<slug>/` and set `src` on the matching item, for example `src: "/media/tops/the-sovereign-blouse/model-1.jpg"`. Roles: `film`, `model`, `design`, `mockup`, `detail`. Any item without a `src` shows an on-brand placeholder drawing.
- **Colour-specific photos:** add `colour: "Noir"` to a media item and it appears only when that colour is selected.
- **Campaign film on the home hero:** `src/data/site.ts`.

### Optimise before uploading

```bash
npm run media
```

- **Photos** become WebP and AVIF at three sizes. Then set `optimized: true` on those items.
- **Videos** (needs `ffmpeg`) become a web MP4 with fast start, plus a WebM and a poster JPG. Point `src`, `webm` and `poster` at those files.
- Keep films at 8–15 seconds and loop-friendly. Ideally keep them under 4 MB each.

## Deploying

This folder is a standalone site. On Netlify, create a new site from this repo with **Base directory = `office-queen`**. The `netlify.toml` here handles the build. Set the real domain in `src/lib/meta.ts`, `scripts/generate-sitemap.mjs` and `public/robots.txt`.

## Still to connect

- Names, prices, fabrics and copy in `products.ts` are placeholders written in the brand voice.
- Checkout: `BagDrawer.tsx` (the Checkout button) is ready for Shopify Storefront or Stripe.
- Newsletter: `Footer.tsx` (the form submit).

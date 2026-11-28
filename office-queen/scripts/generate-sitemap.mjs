// Builds public/sitemap.xml from the catalogue so new products are indexed automatically.
import { readFile, writeFile } from "node:fs/promises";
const SITE = "https://officequeen.com"; // keep in sync with src/lib/meta.ts
const src = await readFile(new URL("../src/data/products.ts", import.meta.url), "utf8");
const cats = [...src.matchAll(/^\s{4}slug: "([^"]+)",\n\s{4}title:/gm)].map((m) => m[1]);
const prods = [...src.matchAll(/slug: "([^"]+)",\n\s+category: "([^"]+)"/g)].map((m) => `${m[2]}/${m[1]}`);
const routes = ["", ...cats, ...prods];
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${SITE}/${r}</loc></url>`).join("\n")}
</urlset>
`;
await writeFile(new URL("../public/sitemap.xml", import.meta.url), xml);
console.log(`sitemap: ${routes.length} routes`);

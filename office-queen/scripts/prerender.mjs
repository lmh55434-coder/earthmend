// Snapshots every sitemap route into static HTML in dist/ so search engines and
// link previews get real titles, descriptions and content without running JS.
import { createServer } from "node:http";
import { readFile, writeFile, mkdir, stat } from "node:fs/promises";
import { extname, join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
let chromium;
try {
  ({ chromium } = await import("playwright"));
} catch {
  console.warn("prerender: playwright not installed, skipping (site still works as a SPA).");
  process.exit(0);
}
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".mp4": "video/mp4", ".webm": "video/webm", ".avif": "image/avif", ".xml": "application/xml" };
const shell = await readFile(join(dist, "index.html"));
const server = createServer(async (req, res) => {
  const p = join(dist, decodeURIComponent(req.url.split("?")[0]));
  try {
    if (p.startsWith(dist) && (await stat(p)).isFile()) {
      res.writeHead(200, { "Content-Type": types[extname(p)] ?? "application/octet-stream" });
      return res.end(await readFile(p));
    }
  } catch {}
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(shell);
}).listen(0);
const port = server.address().port;
const xml = await readFile(join(dist, "sitemap.xml"), "utf8");
const routes = [...xml.matchAll(/<loc>https?:\/\/[^/]+\/?([^<]*)<\/loc>/g)].map((m) => m[1]);

let browser;
try {
  browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
} catch (e) {
  console.warn("prerender: no browser available, skipping.", e.message.split("\n")[0]);
  server.close();
  process.exit(0);
}
const page = await browser.newPage();
for (const r of routes) {
  await page.goto(`http://localhost:${port}/${r}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(300);
  // Drop transient overlays so the snapshot is the page itself.
  await page.evaluate(() => document.querySelectorAll(".intro, .curtain").forEach((n) => n.remove()));
  const html = "<!doctype html>" + (await page.evaluate(() => document.documentElement.outerHTML));
  const out = r ? join(dist, r, "index.html") : join(dist, "index.html");
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, html);
  console.log(`prerendered /${r}`);
}
await browser.close();
server.close();

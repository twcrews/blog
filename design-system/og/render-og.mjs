// Renders a share image per post from og-template.html.
// npm i playwright && npx playwright install chromium
// Usage: node render-og.mjs posts.json out/og
// posts.json: [{ "slug", "title", "dek", "date", "categoryPath": ["Technology", "Web"], "category": "technology" }]
import { chromium } from "playwright";
import { readFile, mkdir } from "node:fs/promises";

// Light-mode accents: share images never follow dark mode.
const ACCENTS = {
  technology: "#0088FF", religion: "#8800FF", lifestyle: "#B78C00",
  sports: "#FF0000", culture: "#00AA00", politics: "#0000FF",
};

const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => (
  { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const [postsFile, outDir = "og"] = process.argv.slice(2);
const posts = JSON.parse(await readFile(postsFile, "utf8"));
const template = await readFile(new URL("./og-template.html", import.meta.url), "utf8");
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const post of posts) {
  const html = template
    .replaceAll("{{accent}}", ACCENTS[post.category] ?? "#000000")
    .replaceAll("{{category_path}}", post.categoryPath.map(esc).join("<span>/</span>"))
    .replaceAll("{{title}}", esc(post.title))
    .replaceAll("{{dek}}", esc(post.dek))
    .replaceAll("{{date}}", esc(post.date));
  await page.setContent(html, { waitUntil: "networkidle" });
  await page.evaluate(() => window.ogReady);
  await page.screenshot({ path: `${outDir}/${post.slug}.png` });
  console.log("wrote", `${outDir}/${post.slug}.png`);
}
await browser.close();

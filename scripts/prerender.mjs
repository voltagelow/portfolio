// Renders the app to static HTML after `vite build`, so search engines,
// link previews and visitors without JavaScript get the full page.
import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const buildDir = path.join(root, "build");
const ssrDir = path.join(root, "build-ssr");

const { render } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);
const template = await fs.readFile(path.join(buildDir, "index.html"), "utf8");
if (!template.includes("<!--app-html-->")) throw new Error("Missing <!--app-html--> placeholder in build/index.html");

const html = template.replace("<!--app-html-->", render());
await fs.writeFile(path.join(buildDir, "index.html"), html);
// GitHub Pages serves 404.html for unknown paths; send visitors to the same page.
await fs.writeFile(path.join(buildDir, "404.html"), html);
await fs.rm(ssrDir, { recursive: true, force: true });
console.log(`Prerendered build/index.html (${(html.length / 1024).toFixed(1)} kB)`);

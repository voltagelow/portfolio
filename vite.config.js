import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { site, hero, social, experience } from "./src/content_option.js";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Builds SEO, Open Graph and structured-data tags from content_option.js so the
// prerendered HTML is complete for search engines and link previews.
function seoHead() {
  const ogImage = new URL(site.ogImage, site.url).href;
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    image: new URL(`${hero.photo.base}-800.jpg`, site.url).href,
    jobTitle: experience[0].role,
    worksFor: { "@type": "Organization", name: experience[0].company },
    address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
    sameAs: Object.values(social),
  };
  const tags = [
    `<title>${esc(site.title)}</title>`,
    `<meta name="description" content="${esc(site.description)}" />`,
    `<link rel="canonical" href="${esc(site.url)}/" />`,
    `<meta property="og:type" content="profile" />`,
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    `<meta property="og:locale" content="${esc(site.locale)}" />`,
    `<meta property="og:url" content="${esc(site.url)}/" />`,
    `<meta property="og:title" content="${esc(site.title)}" />`,
    `<meta property="og:description" content="${esc(site.description)}" />`,
    `<meta property="og:image" content="${esc(ogImage)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(site.ogImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(site.title)}" />`,
    `<meta name="twitter:description" content="${esc(site.description)}" />`,
    `<meta name="twitter:image" content="${esc(ogImage)}" />`,
    `<meta name="theme-color" content="${esc(site.themeColor)}" />`,
    `<script type="application/ld+json">${JSON.stringify(person).replace(/</g, "\\u003c")}</script>`,
  ];
  return {
    name: "seo-head",
    transformIndexHtml: (html) => html.replace("<!--seo-head-->", tags.join("\n    ")),
  };
}

export default defineConfig({
  plugins: [react(), seoHead()],
  build: { outDir: "build" },
});

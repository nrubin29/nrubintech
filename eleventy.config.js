import fs from "node:fs";
import markdownIt from "markdown-it";

function getOrderedApps(collectionApi) {
  const order = JSON.parse(fs.readFileSync("src/_data/appOrder.json", "utf8"));
  const apps = collectionApi.getFilteredByTag("app");
  const appSlugs = new Set(apps.map((app) => app.fileSlug));

  const seen = new Set();
  const duplicates = [];
  const unknown = [];

  for (const slug of order) {
    if (seen.has(slug)) {
      duplicates.push(slug);
    } else {
      seen.add(slug);
      if (!appSlugs.has(slug)) {
        unknown.push(slug);
      }
    }
  }

  const missing = [...appSlugs].filter((slug) => !seen.has(slug));

  const errors = [];
  if (duplicates.length > 0) errors.push(`duplicate entries: ${duplicates.join(", ")}`);
  if (missing.length > 0) errors.push(`missing apps: ${missing.join(", ")}`);
  if (unknown.length > 0) errors.push(`unknown apps: ${unknown.join(", ")}`);

  if (errors.length > 0) {
    throw new Error(`src/_data/appOrder.json must list every app in src/apps/ exactly once (${errors.join("; ")}).`);
  }

  const rank = new Map(order.map((slug, index) => [slug, index]));
  return [...apps].sort((a, b) => rank.get(a.fileSlug) - rank.get(b.fileSlug));
}

export default function (eleventyConfig) {
  // Passthrough copy for stylesheet and assets
  eleventyConfig.addPassthroughCopy("src/assets");

  // Collections
  eleventyConfig.addCollection("apps", (collectionApi) => {
    return getOrderedApps(collectionApi);
  });

  eleventyConfig.addCollection("hostedApps", (collectionApi) => {
    return getOrderedApps(collectionApi).filter((app) => !app.data.externalUrl);
  });

  eleventyConfig.addFilter("appIcon", (slug) => `/assets/icons/${slug}.png`);

  // Custom filter to render Markdown content from front matter
  const md = markdownIt({
    html: true,
    linkify: true,
    typographer: true
  });
  eleventyConfig.addFilter("markdown", (content) => {
    if (!content) return "";
    return md.render(content);
  });

  return {
    dir: {
      input: "src",
      output: "_site"
    }
  };
}

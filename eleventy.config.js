import fs from "node:fs";
import { createRequire } from "node:module";
import markdownIt from "markdown-it";
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";

// Foldable view icons are Lucide icons, by name: https://lucide.dev/icons
const lucideFolder = createRequire(import.meta.url).resolve("lucide-static/package.json").replace(/package\.json$/, "icons");

function lucideIconPath(name) {
  return `${lucideFolder}/${name}.svg`;
}

function validateApp(app) {
  const slug = app.fileSlug;
  const d = app.data;
  const missing = [];

  if (!d.name) missing.push("name");
  if (!d.summary && !d.tagline) missing.push("summary");
  if (!d.color) missing.push("color");

  const iconPath = `src/assets/icons/${slug}.png`;
  if (!fs.existsSync(iconPath)) {
    missing.push(`icon file (${iconPath})`);
  }

  if (!d.externalUrl) {
    if (!d.tagline) missing.push("tagline");
    if (!d.description) missing.push("description");
    if (!d.appStoreUrl) missing.push("appStoreUrl");
    if (!d.hero?.sub) missing.push("hero.sub");
    if (!d.hero?.screenshots?.length && !d.hero?.foldable?.length) {
      missing.push("hero.screenshots or hero.foldable");
    }
    for (const [index, view] of (d.hero?.foldable ?? []).entries()) {
      if (!view.label) missing.push(`hero.foldable[${index}].label`);
      if (!view.icon) {
        missing.push(`hero.foldable[${index}].icon`);
      } else if (!fs.existsSync(lucideIconPath(view.icon))) {
        missing.push(`hero.foldable[${index}].icon (“${view.icon}” isn't a Lucide icon: https://lucide.dev/icons)`);
      }
    }
    if (!d.featuresTitle) missing.push("featuresTitle");
    if (!d.features?.length) missing.push("features");
    for (const [index, feature] of (d.features ?? []).entries()) {
      if (!feature.icon) {
        missing.push(`features[${index}].icon`);
      } else if (!fs.existsSync(lucideIconPath(feature.icon))) {
        missing.push(`features[${index}].icon (“${feature.icon}” isn't a Lucide icon: https://lucide.dev/icons)`);
      }
    }
    if (!d.callout?.title) missing.push("callout.title");
    if (!d.callout?.desc) missing.push("callout.desc");
    if (!d.privacyPolicy?.lastUpdated) missing.push("privacyPolicy.lastUpdated");
    if (!d.privacyPolicy?.informationWeAccess) missing.push("privacyPolicy.informationWeAccess");
    if (!d.privacyPolicy?.dataStorage) missing.push("privacyPolicy.dataStorage");
    if (!d.privacyPolicy?.thirdPartyServices) missing.push("privacyPolicy.thirdPartyServices");
    if (!d.termsOfService?.lastUpdated) missing.push("termsOfService.lastUpdated");
  }

  if (missing.length > 0) {
    throw new Error(`src/apps/${slug}.md is missing required fields: ${missing.join(", ")}`);
  }
}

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

  for (const app of apps) {
    validateApp(app);
  }

  const rank = new Map(order.map((slug, index) => [slug, index]));
  return [...apps].sort((a, b) => rank.get(a.fileSlug) - rank.get(b.fileSlug));
}

export default function (eleventyConfig) {
  // Passthrough copy for stylesheets and raw PNG icons (used for favicons/OG tags)
  eleventyConfig.addPassthroughCopy("src/assets/css");
  eleventyConfig.addPassthroughCopy("src/assets/icons");

  // Automatic build-time image optimization (WebP + responsive sizes)
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    formats: ["webp"],
    widths: ["auto"],
    defaultAttributes: {
      loading: "lazy",
      decoding: "async"
    }
  });

  // Collections
  eleventyConfig.addCollection("apps", (collectionApi) => {
    return getOrderedApps(collectionApi);
  });

  eleventyConfig.addCollection("hostedApps", (collectionApi) => {
    return getOrderedApps(collectionApi).filter((app) => !app.data.externalUrl);
  });

  eleventyConfig.addFilter("appIcon", (slug) => `/assets/icons/${slug}.png`);
  eleventyConfig.addFilter("lucideIcon", (name) =>
    fs.readFileSync(lucideIconPath(name), "utf8")
      .replace(/<!--.*?-->\s*/s, "")
      .replace(/width="24"/, 'width="16"')
      .replace(/height="24"/, 'height="16" aria-hidden="true"')
      .trim()
  );
  eleventyConfig.addShortcode("year", () => String(new Date().getFullYear()));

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

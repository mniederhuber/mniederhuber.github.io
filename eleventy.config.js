import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
export default function (eleventyConfig) {
  // Static assets copied as-is
  // Only images the site actually uses get published
  eleventyConfig.addPassthroughCopy("PublicImages/sragent_readme.png");
  eleventyConfig.addPassthroughCopy("PublicImages/rstud_sing.png");
  eleventyConfig.addPassthroughCopy("CNAME");
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

  // Drafts: any post with `draft: true` shows up in `npm run dev`
  // but is left out of the production build (set DRAFTS=1 to include them).
  eleventyConfig.addPreprocessor("drafts", "*", (data) => {
    if (data.draft && process.env.ELEVENTY_RUN_MODE === "build" && !process.env.DRAFTS) {
      return false;
    }
  });

  eleventyConfig.addFilter("readableDate", (d) =>
    new Date(d).toLocaleDateString("en-US", {
      year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
    })
  );
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("head", (arr, n) => (arr || []).slice(0, n));

  // Research page: papers in a group, and papers that match no group
  eleventyConfig.addFilter("where", (arr, key, val) => (arr || []).filter((x) => x[key] === val));
  eleventyConfig.addFilter("ungrouped", (pubs, groups) => {
    const ids = new Set((groups || []).map((g) => g.id));
    return (pubs || []).filter((p) => !ids.has(p.group));
  });

  // Cache-bust: the CSS URL carries a hash of the file, so it only changes when the CSS does
  eleventyConfig.addGlobalData("cssHash", () =>
    createHash("sha256").update(readFileSync("src/assets/site.css")).digest("hex").slice(0, 8)
  );

  return {
    dir: { input: "src", output: "_site" },
    markdownTemplateEngine: "njk",
  };
}

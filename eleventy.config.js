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

  return {
    dir: { input: "src", output: "_site" },
    markdownTemplateEngine: "njk",
  };
}

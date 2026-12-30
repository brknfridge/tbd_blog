// Journal photographs are editorial illustrations, not documentary evidence.
const photos = {
  "meta-ads-getting-started-2026": ["meta", "A founder reviews advertising performance on a phone and laptop."],
  "how-to-grow-your-brand": ["growth", "A founder arranges product and packaging prototypes."],
  "getting-started": ["selling-v2", "A smiling founder hands a packaged order across a shop counter."],
  "hello-world": ["hello", "A founder's workspace with a laptop, notebook and product sample."],
};
// One screen-print plate per article, shown on /blog/ and /blog/all/.
// Template prompt: docs/blog-illustration-prompt.md
// New article: add a line here, or set `illustration:` in its front matter.
// Unmapped articles fall back to the reading chair so the indexes never break.
const plates = {
  "meta-ads-getting-started-2026": "/assets/blog-illustrations/billboard.svg",
  "how-to-grow-your-brand": "/assets/blog-illustrations/growth-levers.svg",
  "getting-started": "/assets/blog-illustrations/where-to-sell.svg",
  "hello-world": "/assets/blog-illustrations/hello-world.svg",
};
const fallbackPlate = "/assets/blog-illustrations/reading-chair.svg";
module.exports = {
  layout: "post.njk",
  tags: ["posts"],
  eleventyComputed: {
    permalink: (data) => `/blog/p/${data.page.fileSlug}/`,
    journalImage: (data) => {
      const photo = photos[data.page.fileSlug];
      return photo ? `/images/journal-${photo[0]}.webp` : (data.image || "/images/og-brackets.png");
    },
    journalImageAlt: (data) => photos[data.page.fileSlug]?.[1] || "",
    plate: (data) => data.illustration || plates[data.page.fileSlug] || fallbackPlate,
  },
};

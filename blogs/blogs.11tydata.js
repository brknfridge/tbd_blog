// Journal photographs are editorial illustrations, not documentary evidence.
const photos = {
  "meta-ads-getting-started-2026": ["meta", "A founder reviews advertising performance on a phone and laptop."],
  "how-to-grow-your-brand": ["growth", "A founder arranges product and packaging prototypes."],
  "getting-started": ["selling-v2", "A smiling founder hands a packaged order across a shop counter."],
  "hello-world": ["hello", "A founder's workspace with a laptop, notebook and product sample."],
};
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
  },
};

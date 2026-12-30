# TBD blog illustration prompt

Use this exact prompt for every blog article illustration. Only replace [SUBJECT].

---

Screen-print editorial illustration of [SUBJECT], single object or quiet still life, centred with generous empty space around it. Flat ink on warm paper background #F5F3EE. Ink black #0A0A0A linework and solid shapes, visible screen-print grain, no gradients, no shadows, no photography, no 3D, no text, no letters, no logos, no people, no faces.

Use all three TBD accent colours, minimally — small touches only, together under 10% of the image:
- Electric blue #1F4BFF — one small element
- Deep red #C8201F — one small element
- Emerald #0E7C5A — one small element

Everything else stays ink black on paper. Calm, premium, intentional — like a luxury editorial plate, not a stock illustration. Square composition, subject in middle third, lots of negative space.

---

## Rules
- One illustration per article, same template every time.
- Subject = one concrete object from the article (billboard, chair, price tag, box, bottle). Never abstract shapes, never a scene with people.
- All 3 colours present in every image, each as one small accent. If a colour needs a reason, give it to the smallest detail.
- No text in image. Article title sits beside it in type.
- Homepage stays text-only. Illustrations live on /blog/ and /blog/all/ only.
- Max 2 columns per fold. /blog/: text | illustration, alternating sides. /blog/all/: two plates per row, each with its title beneath.

## Wiring in this repo
- Plates live in `assets/blog-illustrations/<slug>.svg`, mapped by article file slug in `blogs/blogs.11tydata.js` (the `plates` map). Both /blog/ and /blog/all/ read it as `post.data.plate`.
- New article: generate its plate with the prompt above, save as `assets/blog-illustrations/<article-slug>.svg`, add one line to the `plates` map in `blogs/blogs.11tydata.js` (or set `illustration: "/assets/blog-illustrations/<file>.svg"` in the article front matter).
- Until then, unmapped articles fall back to the reading-chair plate so the indexes never break.

---
name: add-blog-post
description: >-
  Use when adding or updating blog articles on A/L Pathway Finder, including
  generating matching 16:9 flat-editorial cover images, writing trilingual
  imageAlt text, and verifying Blog Hero, Top Reads, pagination, and sitemap integration.
---

# Add or Update a Trilingual Blog Post

## Steps

1. **Add the Post Entry (`src/data/blogPosts.ts`)**
   - Append the new `BlogPost` object to `BLOG_POSTS` (appending at the end with the latest `publishedAt` automatically promotes it to the **Latest Guide** Hero slot via `getPostsByNewest()`).
   - Ensure full trilingual (`en`, `si`, `ta`) `title`, `excerpt`, `sections` (with `\n\n` paragraph breaks), `faq`, and `cta`.
   - Always populate `image: '/blog/<slug-short>.jpg'` AND descriptive trilingual `imageAlt: { en, si, ta }` describing what the cover illustration depicts (never duplicate the title).
   - `usefulLinks` are auto-detected by `src/lib/autoUsefulLinks.ts` (up to 5 pills), or can be manually pinned on the post.
   - To feature the post in the **Top Reads** sidebar, add its slug to `TOP_READ_SLUGS`.

2. **Generate the `16:9` Cover Image (`public/blog/<name>.jpg`)**
   - Preferred: Invoke the `image-generator` subagent with a flat-editorial geometric illustration brief:
     - Aspect ratio: `16:9` widescreen, **zero text or letters anywhere**.
     - Palette: `#F4F1FF` lavender-white backdrop with `#1A172B`, `#6258DC`, `#0E8A96`, `#179B63`, `#E69A28` accents.
   - Fallback (if `image-generator` returns HTTP `429` or `503`): Render a crisp custom `1200x675` geometric SVG illustration via local Playwright (`page.setContent` + `page.screenshot({ type: 'jpeg', quality: 92 })`) and visually verify with `read_file`.
   - Optimize to `1200px` wide JPEG:
     `sips -Z 1200 -s format jpeg -s formatOptions 86 public/blog/<name>.jpg`

3. **Verify Integration**
   - Confirm `BlogIndexClient.tsx` and `BlogPostClient.tsx` render `post.imageAlt?.[lang] ?? post.title[lang]`.
   - Confirm `/blog/[slug]` is picked up automatically by `generateStaticParams()` and `src/app/sitemap.ts`.
   - Run `npx tsc --noEmit` and confirm exit code `0`.

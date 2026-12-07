# Blog

Every `.md` file in `posts/` is a post. The filename is its address: `posts/my-post.md` is published at `/blog/my-post/`.

## Write a post

1. Add a file to `blog/posts/`, on your machine or with **Add file** on GitHub. Use lowercase words and hyphens in the name.
2. Start it with:

   ```
   ---
   title: Post title
   description: One or two sentences for the list, Google and LinkedIn.
   date: 2026-12-10
   tags: [power-platform, dynamics-365]
   ---
   ```

   If the title or description contains a colon followed by a space, put the whole text in quotes.

3. Write the post below in Markdown. Use `##` for headings.
4. Push to `master`. The site updates in a few minutes.

Optional fields:

- `updated: 2026-12-15`: shown next to the date
- `source: https://...`: adds a "Read the source" button
- `cover: ./images/name.png`: shown on top, in the post list and in LinkedIn previews (1200 x 630 works best)
- `coverCredit: Microsoft`: adds "Image: Microsoft" under the cover. Use it for any picture that isn't yours
- `draft: true`: keeps the post off the site. The file is still public on GitHub.

Images go in `posts/images/` and are used as `![What it shows](./images/name.png)`. Readers can click a picture to enlarge it, so upload screenshots at full size.

If a required field is missing, the deploy fails and the live site stays as it was. The error is in the repo's Actions tab.

## Preview

    npm install && npm run dev      # from blog/; search only works in a full build
    npm test                        # checks the build rules

## New domain

Change `site` in `astro.config.mjs`, the sitemap address in `public/robots.txt` at the repo root, and `og:url` in the portfolio's `index.html`.

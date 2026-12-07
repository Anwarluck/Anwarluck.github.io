# Blog for anwarluck.github.io: design

Status: approved 2026-12-07

## Intent

Anwar wants to start blogging, mostly news from the Dynamics 365 / Power Platform field and sometimes general topics. Posts are stored as files in GitHub and published by a build, the way MS Docs works, not hardcoded in HTML. The site will move to its own domain later and grow into a full website.

## Goals

- Publish by adding one Markdown file. No HTML or code edits.
- Every post is a real HTML page, so LinkedIn previews and search engines work.
- Same look as the portfolio, including light/dark mode (light by default).
- Moving to a new domain or host does not mean rewriting posts.
- Post files are strict enough that an agent can draft them later.

## Non-goals (first version)

- The drafting agent. Separate project after the blog is live; it will open pull requests, never publish directly.
- Comments, newsletter, analytics, CMS.
- Translated posts. The blog is English only; the portfolio keeps its four languages.

## Must not happen

- The portfolio's look, animations or languages change, apart from one new nav link.
- A broken post takes the live site down. A failed build must leave the current site online.

## Approaches

- **A. Astro blog beside the portfolio (picked by Anwar).** Own folder, one deploy. Soonest to first post, least risk. Costs: two builds, colours kept in sync.
- **B. Whole site in Astro.** Cleanest long term, but animations and four languages need retesting first. Natural step when the domain arrives.
- **C. Custom Markdown script in the Vite build.** Fewest tools, but RSS, tags and highlighting become ours to maintain.

## Structure

    blog/
      posts/                 one .md per post; the filename is the URL
        images/
      src/                   layouts, pages, styles
      astro.config.mjs       site address (the one blog setting to change for a new domain)
      package.json

`blog/posts/copilot-studio-update.md` is published at `/blog/copilot-studio-update/`.

Each post starts with:

    ---
    title: What the new Copilot Studio release means for CE projects
    description: One or two sentences for the list, Google and LinkedIn.
    date: 2026-12-10
    updated: 2026-12-15        # optional
    tags: [copilot-studio, dynamics-365]
    source: https://learn.microsoft.com/...   # optional, for news posts
    cover: ./images/x.png      # optional
    draft: true                # optional; drafts are never published
    ---

The build fails with a clear message if a required field (title, description, date, tags) is missing or malformed.

## Pages

`/blog/`, newest first:

    AUH // Blog        Portfolio   Tags   RSS   [theme]
    ---------------------------------------------------
    Blog
    [ Search posts...                    ]
    All  Dynamics 365  Power Platform  Copilot Studio

    10 Dec 2026 · 4 min read
    What the new Copilot Studio release means for...
    One or two sentence description.
    copilot-studio  dynamics-365

`/blog/<post>/`:

    Title
    10 Dec 2026 · Updated 15 Dec · 4 min read · tags
    ---------------------------------   On this page
    Article text, images,               - Heading one
    highlighted code with copy button   - Heading two
    ---------------------------------
    Share: LinkedIn · WhatsApp · X · Email · Copy link
    Source link · Edit on GitHub
    Author line with portfolio link
    Related posts (shared tags)

On phones, "On this page" collapses above the article.

Also: `/blog/tags/`, `/blog/tags/<tag>/`, `/blog/rss.xml`, a sitemap.

## Behaviour

- Search runs in the browser on an index made at build time (Pagefind). No server.
- Each post has its own title, description, canonical link, share image and article metadata. Posts without a cover use one default share image.
- The theme choice is shared with the portfolio (same `theme` key in localStorage).
- No 3D background or smooth-scroll library. Reading pages stay light.
- The portfolio's right-click and shortcut blocking is not used on the blog: readers need to copy code.

## Portfolio change

One "Blog" link in the nav, labelled in all four languages, pointing to `/blog/`. Check that the nav still fits on one row in German and French, and on phones.

## Deploy

`deploy.yml` builds the portfolio to `dist/`, then the blog into `dist/blog/`, and uploads both together. Node goes from 20 to 22, which Astro requires. If either build fails, nothing is deployed.

## New domain later

Set the custom domain in GitHub Pages, change the site address in `blog/astro.config.mjs`, and update the portfolio's `og:url`. Post links and images are relative, so the posts do not change.

## Checks before it goes live

- Both builds pass; a post with a missing title fails the build; a draft does not appear anywhere.
- Screenshots of list, post and tag pages: light, dark, desktop, phone.
- Portfolio compared before and after in all four languages.
- Search, RSS, share metadata and links between portfolio and blog work under `/blog/`.

## Calls made by Claude (not yet confirmed by Anwar)

- English-only posts.
- The first-version feature list, and comments/analytics left for later.
- One starter post drafted for Anwar to edit. It stays `draft: true` until Anwar approves it.

## Left to the builder

Spacing, type sizes, exact component split, related-post ranking.

# kwertyops.github.io

Personal site, built with [Astro](https://astro.build) and deployed to GitHub
Pages on every push to `main`.

```
content/            all posts, as Markdown (the file name is the URL slug)
  music/            audio/ (Bandcamp) and video/ (YouTube, Bluesky)
  clipping/         web/ and books/
  blog/social/      the Feed
  projects/         papers and projects
src/
  content.config.ts the schema for content/
  site.ts           site config, sections, nav, shared helpers
  pages/            index, rss.xml, [section]/ lists and posts
  components/       PostItem, Embed, Header, ...
```

```sh
pnpm install
pnpm dev      # http://localhost:4321 (also shows drafts)
pnpm build
pnpm check    # type-check
```

A post is a Markdown file with frontmatter like:

```yaml
---
title: A shrine for the fruitfly connectome
pubDate: 2026-09-26 21:30:12
sourceUrl: https://interconnected.org/home/2026/09/26/connectome
---
```

Music posts add `embed: {type: youtube, id: ...}`, `{type: bandcamp, id: ..., height: ...}`
or `{type: bluesky, uri: ..., cid: ...}`. `draft: true` hides a post in production.

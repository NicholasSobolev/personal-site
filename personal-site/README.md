# personal-site

React, TypeScript and Vite.

```sh
npm install
npm run dev
```

## Writing a post

Add a Markdown file to `src/posts/`. The file name becomes the URL, so
`src/posts/my-post.md` is served at `/writing/my-post`. Older `/blog/` links still work.

```md
---
title: My post
date: 2026-12-18
---

Write here.
```

Posts are listed newest first on the home page. The first post replaces the
temporary sample titles in Writings.

## Adding a project

Add an entry to `src/components/Projects.tsx`, and its title and description to each
language in `src/i18n.ts`.

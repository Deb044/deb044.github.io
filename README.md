# Debarghya Das

Astro source for the personal site at `deb044.github.io`. The site opens in Midnight Slate dark mode and remembers the visitor’s choice between Midnight Slate and Paper & Ink light mode.

## Preview locally

```sh
npm ci
npm run dev
```

Use Node.js 22.19 or later in the 22 series, or Node.js 24 and up. Open the localhost URL printed in the terminal. Use `npm run build` to generate the public site in `dist/` and `npm run preview` to inspect that build.

## Write a blog post

Copy `src/content/blog/post-template.md` to a new Markdown file in the same folder, such as `learning-in-weight-space.md`, and update the frontmatter.

```yaml
---
title: Learning in weight space
description: A short summary for the blog index.
date: 2026-11-26
draft: true
---
```

Set `draft: false` to include the post in the public site. Use standard fenced code blocks and dollar-delimited LaTeX. Keep unpublished private writing outside this public repository because drafts in a public repo can still be read on GitHub.

## Browse Learn privately

Keep your `Deb044/Learning` checkout in a separate local folder. Start the private viewer with the path to that checkout.

```sh
npm run dev:learn -- "../Learning"
```

The viewer binds to localhost. The Learn tab, notes, search index, and media are absent from the public build. The viewer reads the checkout from disk. Edit files there and refresh the page to see changes.

- Add `rl/vla/action-head/flow-matching.md` to create the **RL / VLA / Action Head / Flow Matching** path. Each folder can mix notes and subtopics.
- Add `index.md` to a folder to give it an overview. An optional YAML `title` overrides the name derived from the file or folder.
- Use relative Markdown links for other notes and for images or PDFs in the checkout.
- Make `Deb044/Learning` private before pushing any private notes to GitHub.

## GitHub Pages

The canonical URL is configured in Astro. Keep Pages disabled while iterating. When the site is approved, deploy the output of `npm run build` through GitHub Pages.

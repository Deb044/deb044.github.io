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

## Use Learn privately

Start the private viewer from the website folder, passing the path to your Learning checkout.

```sh
npm run dev:learn -- "./Learning"
```

The Learn tab is available on localhost. Open a topic and choose **Add to this topic** to create a note or subtopic. **Edit note** and **Edit overview** save Markdown directly to disk. **Move or rename path** can reorganize notes and topics. Links to an old path need to be updated after a move or rename.

Use **Group topics** to put two or more topics from the same folder under a new parent. **Delete topic** moves the topic and its contents to `.trash/` in the Learning checkout. To recover it, move the saved `topic` folder back to the location in its accompanying `original-path.txt` file.

Use your own checkout path if it is elsewhere, such as `../Learning`. The top-level `Learning/` folder is ignored by the website repository.

The search box looks through titles, topic paths, and note text. Searches run locally and only matching titles and paths go to the browser. Learn routes, notes, and attachments are absent from the public build.

- Add `rl/vla/action-head/flow-matching.md` to create the **RL / VLA / Action Head / Flow Matching** path. Each folder can mix notes and subtopics.
- Add `index.md` to a folder to give it an overview. An optional YAML `title` overrides the name derived from the file or folder.
- You can also edit notes in VS Code or another Markdown editor. Put images and PDFs in the checkout and link to them with relative Markdown paths.
- The editor saves locally. Commit and push from the Learning checkout when you want to sync with GitHub, after making `Deb044/Learning` private.

## GitHub Pages

GitHub Actions builds and deploys the public website to `https://deb044.github.io` on pushes to `main`. In the repository’s **Settings → Pages**, the publishing source is **GitHub Actions**.

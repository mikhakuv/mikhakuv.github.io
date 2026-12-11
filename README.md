# Mikhail Kuvakin — personal website

A minimal static Astro website with no client-side JavaScript, external fonts, or UI libraries.

## Local development

Use Node.js 22.23.4 or newer (Node.js 24 is recommended).

```sh
npm install
npm run dev
```

Open the local URL printed by Astro. For a production build, run `npm run build`; `npm run preview` serves that build locally.

## Editing content

- Profile and contact links: `src/pages/index.astro`.
- CV: replace `public/cv.pdf` and update its date label in the home page.
- Recent works: edit or duplicate `src/content/works/example-work.md`.
- Blog: edit or duplicate `src/content/blog/example-post.md`.
- Misc: write in `src/content/misc.md`. This is a single blank page; no title/date metadata is required. Markdown headings, links, images, and LaTeX math are supported. For local images, use `![Description](./images/your-image.png)`.
- Typography, spacing, and colors: `src/styles/global.css`.

## Adding a work or blog post

Create a `.md` file in `src/content/works/` or `src/content/blog/`. Each entry automatically appears on its respective page, newest first. The provided examples are visible sample content; replace or delete them when adding your own posts.

```md
---
title: "Your post title"
date: "2026-12-06"
---

Write your text in **Markdown** here.

[Read the paper](https://example.com/paper)

![Describe the image for readers](../images/example-wave.svg)

*An optional caption.*
```

Use `YYYY-MM-DD` for the date; it is displayed as text, such as **December 6, 2026**. Add images to `src/content/images/` and reference them with a relative path as above. PNG, JPG, WebP, and SVG files can be used. Astro processes these local image references so they also work when the site is deployed under a GitHub repository path. No page code needs editing when adding a post.

## GitHub Pages

Push the project to a GitHub repository on the `main` branch. In repository Settings → Pages, choose **GitHub Actions** as the build source. The included workflow builds and deploys on pushes to `main`, and supports both account sites and project sites by using the base path returned by GitHub Pages.

This prototype has not been published. No custom font or CAPTCHA is configured yet.

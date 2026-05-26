# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

An Astro-based Chinese-language blog using content collections and Preact islands. Node >= 22.12.0.

## Commands

- `npm run dev` — dev server at localhost:4321
- `npm run build` — production build to `./dist/`
- `npm run preview` — preview production build locally
- `npm run astro` — Astro CLI passthrough (e.g., `astro add`, `astro check`)

No test, lint, or format tooling is configured.

## Architecture

**Content collections**: Blog posts are Markdown files in `src/blog/`. The Zod schema in `src/content.config.ts` defines required frontmatter: `title`, `pubDate`, `description`, `author`, `image` (with `url` and `alt`), `tags`. Files prefixed with `_` are excluded from the collection.

**Layout nesting**: All pages use `BaseLayout.astro` as the outer shell (pass `pageTitle` prop). Blog posts additionally wrap content in `MarkdownPostLayout.astro`.

**Routing**: File-based in `src/pages/`. Dynamic routes: `posts/[...slug].astro` for individual posts, `tags/[tag].astro` for tag-filtered listings. Both use `getStaticPaths()` + `getCollection()` for static generation.

**Islands**: The only client-hydrated component is `Greeting.jsx` (Preact, `client:load`). All other components are static Astro components.

**Styling**: Scoped `<style>` blocks per component + `src/styles/global.css`. Mobile-first with 636px breakpoint.

**Language**: All content, comments, and UI text are in Chinese.

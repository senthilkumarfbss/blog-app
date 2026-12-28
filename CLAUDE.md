# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

A personal blog ("Dev Notes") in plain HTML, CSS and JavaScript. It has no framework, no package.json, no build step, no linter and no tests.

## Running

Open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

There is nothing to build or compile. To check a change, reload the page.

## Architecture

- **Single-page app with hash routing.** `index.html` is a static shell (header, `<main id="app">`, footer). `js/app.js` renders every page into `#app` via `innerHTML`. Routes are `#/` (post list), `#/post/<slug>` and `#/about`, and `router()` runs on `hashchange`. Hash routing is deliberate: it keeps the site working from `file://` with no server.
- **No modules; globals shared by script order.** `js/posts.js` defines a global `POSTS` array, and `js/app.js` reads it. Both load as classic `<script>` tags in that order. Don't convert them to ES modules or `fetch()` data files: both break when the page is opened from `file://`.
- **Content lives in two places:**
  - Blog posts: the `POSTS` array in `js/posts.js`. Each post has `slug` (unique, used in the URL), `title`, `date` (`YYYY-MM-DD`; the list sorts by it, newest first), `tags`, `summary` and `body`.
  - About page: the data constants near the end of `js/app.js` (`PROFILE`, `HIGHLIGHTS`, `SKILL_GROUPS`, `EXPERIENCE`, `PROJECTS`, `AWARDS`, `EDUCATION`, `LANGUAGES`), rendered by `renderAbout()`.
- **Post `body` is raw HTML** inside a template literal and is inserted unescaped. Inside `<pre><code>` blocks, write `&`, `<` and `>` as `&amp;`, `&lt;` and `&gt;`. Escape any backticks or `${` with a backslash. Titles, summaries and tags are also inserted without escaping. Only the search input value goes through `escapeHtml()`.
- **Home page state:** `searchText` and `activeTag` are module-level variables. Typing in search re-renders only the list (`renderPostList()`). Clicking a tag re-renders the whole home view (`renderHome()`). Search matches title and summary only. Tags are collected from all posts by `allTags()`.
- **Theming:** all colors are CSS custom properties in `:root` in `css/styles.css`, with dark overrides under `[data-theme="dark"]`. `setupTheme()` sets `data-theme` on `<html>` from `localStorage.theme`, or from `prefers-color-scheme` when nothing is saved. Use the variables for new styles rather than hard-coded colors, so that both themes keep working.

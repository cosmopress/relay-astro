# Relay

A personal site for software engineers, built with Astro and designed for [CosmoPress](https://cosmopress.org/). Relay combines a technical blog, a project gallery and a printable résumé. It builds to static files and needs no accounts, API keys or database.

## Get started

Use **Use this template** on GitHub if available, fork the repository, or unpack a copy. Open your repository in CosmoPress or run it locally with Node.js 24.

```sh
npm ci
npm run dev
```

Elliot Park, the employers, credentials and projects are fictional examples. Before publishing, update the profile, availability, contact links, project descriptions, work history, education and certifications. Set the production URL in Appearance so canonical URLs, the RSS feed and sitemap point to your domain.

## Edit in CosmoPress

| Area | What to edit |
| --- | --- |
| Appearance | [Identity, site URL, language, contact email and display settings](src/site.config.ts) |
| Pages → Home | Greeting, availability text, introduction, optional current work, landscape, alt text, section headings and links |
| Pages → About | Biography, skills, interests and contact invitation |
| Pages → Experience | Summary, education and certifications |
| Pages → Blog and Projects | Index headings and descriptions |
| Header & footer | [Navigation and social links](src/navigation.ts). Change the sample footer email link separately. Add your own GitHub or LinkedIn profile here. |
| Posts → Blog | [Markdown articles](src/content/blog), tags, covers and drafts |
| Lists → Projects | [Project cards](src/data/projects.json), images, categories, technology labels and links |
| Lists → Experience | [Employment timeline](src/data/experience.json) in display order |

The first name in the homepage greeting is page copy. The site title controls the header, and the author controls article bylines and the footer. The email setting drives the contact and copy buttons on Home and About.

### Appearance settings

| Group | Options |
| --- | --- |
| Site | `title`, `description`, `url`, `author`, `email` and `lang`. Use a valid language tag such as `en` or `en-GB`. |
| Appearance | Set `theme` to `light`, `dark` or `auto` and `accent` to `blue`, `green` or `plum`. Toggle `showThemeSwitch` and `commandPalette`. A reader’s saved theme takes precedence while the switch is enabled. |
| Home | Toggle `showAvailability`, `showLandscape`, `showCurrently` and `showProjects`. Set `recentPosts` to a whole number, or zero to hide the writing section. |
| Reading | Toggle `showActivity`, `showReadingTime`, `tableOfContents` and `copyCode`. |
| Resume | Set `file` to a public PDF path or URL for a download link. For example, save a PDF at `public/resume.pdf` and enter `/resume.pdf`. Leave it blank to hide the link. Toggle `showPrintButton` for the browser’s print and save-to-PDF dialog. |

The landscape is [a small pixel drawing](src/assets/lookout.png). For a photo replacement, change `image-rendering: pixelated` to `auto` in [global.css](src/styles/global.css). Replace [mark.svg](public/mark.svg) to change the header icon and favicon together.

### Projects and experience

Each project has a `title`, `description` and optional `notes` for the expandable build notes. Enter a comma-separated `stack` and a single `category`. Filters are generated from the categories. Select `featured` to show the card on Home. The home card links to the full entry on Projects.

Use an image path such as `/images/soundline.svg` or an HTTPS URL and fill in `imageAlt`. The card crops to an 800 × 380 frame. Leave `image`, `github` or `demo` empty to omit that element. Use complete HTTPS URLs for source repositories and live demos.

For each job, enter `role`, `organization`, `period` and `description`. The period is free text. Put your most recent job first. Keep an example in each list so CosmoPress can use it as a model for new entries.

### Writing

A post needs only a title and publication date. Use a lowercase, hyphenated filename for the URL. For example, `src/content/blog/my-first-post.md` publishes at `/blog/my-first-post/`.

```yaml
---
title: My first post
pubDate: 2026-11-02
description: Notes from my first release.
tags: [Go, Testing]
draft: true
---
```

Set `draft` to false to publish. Drafts stay out of routes, search, RSS, the activity grid and the sitemap. A future date alone does not hide a post. Use CosmoPress scheduling for timed releases.

- Add an optional local `heroImage` with required `heroImageAlt` and optional `heroImageCaption`.
- Use Markdown headings, links, lists, tables, quotes, images and fenced code blocks with a language name. Astro handles syntax highlighting. Two or more second-level headings generate a table of contents.
- Reading time uses 220 words per minute. The activity grid shows the 52 weeks ending in your latest published post’s week. It counts post dates in UTC and needs no GitHub connection.
- The command palette searches navigation labels, projects and published post titles. Press Ctrl+K or ⌘K, use the arrow keys and Enter, or press Escape to close. Copy buttons use the browser clipboard on HTTPS or localhost.

## Deploy

```sh
npm run build
npm run preview
```

Deploy `dist/` at the root of your domain with any static host. Use the Astro preset on Vercel. For Cloudflare Workers, update the worker name in [wrangler.jsonc](wrangler.jsonc). The feed is at `/rss.xml` and the sitemap index is at `/sitemap-index.xml`.

Keep the lockfile and dotfiles when sharing a copy. The theme follows the [CosmoPress theme development guide](https://docs.cosmopress.org/guides/theme-development-tips/). New pages can use [BaseLayout](src/layouts/BaseLayout.astro).

## License

[MIT](LICENSE). Geist and Geist Mono are served locally through Fontsource under the [SIL Open Font License](public/fonts/).

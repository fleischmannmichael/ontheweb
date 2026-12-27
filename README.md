# Michael — Personal Website

A clean, editorial personal site for an ECE student / networking & security
hobbyist. Built with **Next.js 16 (App Router)**, **Tailwind CSS**,
**TypeScript**, and **MDX** for blog posts and projects.

## Stack

- [Next.js 16](https://nextjs.org/) — App Router, fully static output
- [Tailwind CSS](https://tailwindcss.com/) + `@tailwindcss/typography`
- [TypeScript](https://www.typescriptlang.org/)
- [next-mdx-remote](https://github.com/hashicorp/next-mdx-remote) — renders MDX
  at build time
- [gray-matter](https://github.com/jonschlinkert/gray-matter) — frontmatter
  parsing
- [reading-time](https://github.com/ngryman/reading-time) — estimated read time
- Fonts loaded via `next/font` (Inter for UI/body, JetBrains Mono for code &
  accents)

## Getting started

You need **Node.js 20.9+** (Node 24 LTS recommended).

```bash
# install dependencies
npm install

# run the dev server (http://localhost:3000)
npm run dev

# production build, written to ./out
npm run build
```

## Project structure

```
content/              # Everything you edit to update the site
  site.md             # name, status, location, search description
  pages/              # text of the Home, Now and About pages
  posts/*.mdx         # blog posts
  projects/*.mdx      # projects
app/                  # pages, sitemap and icons
components/           # NavBar, Footer, ProjectCard, ...
lib/
  content.ts          # reads the content files
  site.ts             # contact links and page metadata
public/og.png         # preview image for shared links
```

## Updating the site

Edit a file on GitHub (open it and press the pencil) and commit to `main`. The
site rebuilds and publishes itself in about a minute. If something in the file
can't be read, the build fails and the current site stays up.

| To change                                  | Edit                     |
| ------------------------------------------ | ------------------------ |
| Your status, location, search description  | `content/site.md`        |
| The home page introduction                 | `content/pages/home.md`  |
| The Now page (remember the `updated` date) | `content/pages/now.md`   |
| The About page, skills, experience         | `content/pages/about.md` |
| Email, GitHub, LinkedIn and CV links       | `lib/site.ts`            |

### Blog posts — `content/posts/*.mdx`

The filename (minus `.mdx`) becomes the URL slug, e.g.
`content/posts/hello-world.mdx` → `/blog/hello-world`.

Frontmatter:

```mdx
---
title: "Hello World"
date: "2026-06-07"        # YYYY-MM-DD — used for sorting & year grouping
tags: ["meta"]
description: "Short summary used for SEO and previews."
---

Your MDX body here. Standard Markdown plus JSX components work.
```

### Projects — `content/projects/*.mdx`

```mdx
---
title: "Personal Finance Tracker"
date: "2026-05-01"
description: "One-line description shown on the card."
tags: ["React", "Node.js", "SQLite", "Finance"]
github: "https://github.com/[USERNAME]/finance-tracker"
demo: ""                  # optional live URL; leave empty to hide
featured: true            # featured projects appear on the home page
---

Longer project write-up, shown on the project's own page.
```

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site
and publishes it to GitHub Pages. In the repository settings, Pages > Source
must be "GitHub Actions". Pull requests are built but not published.

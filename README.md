# Akkal Dhami

Personal portfolio and technical writing site for Akkal Dhami, a full-stack
developer based in Kathmandu, Nepal.

**Live site:** [akkal.me](https://www.akkal.me)

## Features

- Portfolio pages for projects, templates, and writing.
- Nested technical documentation authored in Markdown and MDX.
- GitHub Flavored Markdown, syntax-highlighted code examples, and copy controls.
- Page-specific metadata, Open Graph images, and structured data.
- Generated `sitemap.xml`, `robots.txt`, and `llms.txt`.
- Responsive design, theme switching, and accessible navigation.

## Tech Stack

- Next.js 16 with the App Router
- React 19 and TypeScript
- Tailwind CSS 4
- MDX with `next-mdx-remote`, `remark-gfm`, and Shiki
- Motion for interface animations

## Getting Started

Install dependencies and start the development server:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Command          | Description                        |
| ---------------- | ---------------------------------- |
| `pnpm dev`       | Start the local development server |
| `pnpm build`     | Create a production build          |
| `pnpm start`     | Run the production server          |
| `pnpm lint`      | Run ESLint                        |
| `pnpm typecheck` | Run the TypeScript compiler        |
| `pnpm format`    | Format TypeScript and TSX files    |

## Writing Documentation

Add `.md` or `.mdx` files beneath `docs/`. The first directory must be a section
listed in `MODULE_SECTIONS` in `lib/constants.ts`.

Each document needs `title` and `description` frontmatter. `publishedAt` is
optional:

```md
---
title: What Is Computer Networking?
description: An introduction to computer networks and how connected devices communicate.
publishedAt: 2026-01-15
---

Write the document content here.
```

File paths determine document routes. For example:

| File                                             | Route                                                  |
| ------------------------------------------------ | ------------------------------------------------------ |
| `docs/networking/index.mdx`                      | `/docs/networking`                                     |
| `docs/networking/module-01/index.mdx`            | `/docs/networking/module-01`                           |
| `docs/networking/module-01/what-is-networking.mdx` | `/docs/networking/module-01/what-is-networking`       |

Use the shared `DocTopics` component in an index document to list documents in
its section or nested path:

```mdx
<DocTopics type="networking" />
```

For a nested module index, pass its path relative to the section:

```mdx
<DocTopics type="networking" path="module-01" />
```

## Project Structure

```text
app/         App Router pages, layouts, metadata, and SEO endpoints
components/  Shared UI, page sections, and MDX components
docs/        Markdown and MDX documentation
lib/         Documentation loading, site metadata, and utilities
public/      Static assets
```

## License

This project is licensed under the [MIT License](./LICENSE).
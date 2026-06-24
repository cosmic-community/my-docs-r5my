# My Docs

![App Preview](https://imgix.cosmicjs.com/d127d500-6f88-11f1-9fe4-c3c0e360b7c2-autopilot-photo-1488190211105-8b0e65b80b4e-1782276884037.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern documentation site built with Next.js 16 and [Cosmic](https://www.cosmicjs.com). Organize documentation by section, track versions, browse a changelog, and read with a built-in **Reading Assistant** that offers adjustable font sizes, focus mode, and reading time estimates.

## Features

- 📚 **Section-based organization** — Documentation grouped by logical sections with custom icons and ordering
- 📄 **Rich doc pages** — Full content with reading time estimates and version applicability
- 🔖 **Version tracking** — Browse release notes by version with status indicators
- 📋 **Changelog** — Chronological list of changes categorized by type (Added, Changed, Fixed, etc.)
- 🧘 **Reading Assistant** — Adjustable font sizes, comfortable line height, focus mode, and reading progress bar
- 🔍 **Responsive & accessible** — Looks great on every device with a polished sidebar navigation
- ⚡ **Server-rendered** — Fast initial loads with Next.js App Router server components

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a3b62c21cb6e88b74abe714&clone_repository=6a3b63d91cb6e88b74abe75a)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a documentation site with documentation pages organized by section, version info, and a changelog.
>
> User instructions: Reading Assistant"

### Code Generation Prompt

> Build a Next.js application for a content management system called "My Docs". The content is managed in Cosmic CMS with the following object types: sections, versions, doc-pages, changelog-entries. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: Reading Assistant

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) (or Node.js 18+)
- A Cosmic account and bucket with the content types: `sections`, `versions`, `doc-pages`, `changelog-entries`

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   bun install
   ```
3. Set the following environment variables (these are provided automatically in the Cosmic dashboard):
   ```
   COSMIC_BUCKET_SLUG=your-bucket-slug
   COSMIC_READ_KEY=your-read-key
   COSMIC_WRITE_KEY=your-write-key
   ```
4. Run the development server:
   ```bash
   bun run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000)

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all sections, ordered by display_order
const { objects: sections } = await cosmic.objects
  .find({ type: 'sections' })
  .props(['id', 'slug', 'title', 'metadata'])
  .depth(1)

// Fetch doc pages within a section (query by section id)
const { objects: docPages } = await cosmic.objects
  .find({ type: 'doc-pages', 'metadata.section': sectionId })
  .props(['id', 'slug', 'title', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This app reads from four Cosmic object types:

- **sections** — `name`, `description`, `icon`, `display_order`
- **versions** — `version_number`, `release_date`, `status`, `release_notes`
- **doc-pages** — `title`, `summary`, `content`, `reading_time`, `section` (object), `applies_to_version` (object), `display_order`
- **changelog-entries** — `title`, `change_type`, `description`, `related_version` (object), `date`

All data fetching happens server-side using the [Cosmic SDK](https://www.cosmicjs.com/docs). The `depth(1)` parameter resolves connected objects (e.g., a doc page's section and version) directly within the response.

## Deployment Options

### Vercel

1. Push your code to GitHub
2. Import the repo in [Vercel](https://vercel.com)
3. Add the environment variables (`COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`)
4. Deploy

### Netlify

1. Connect your repository to [Netlify](https://netlify.com)
2. Add the environment variables in Site Settings
3. Deploy

<!-- README_END -->
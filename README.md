# My Portfolio

![App Preview](https://imgix.cosmicjs.com/608e2650-6bb4-11f1-8dfe-457508ece1b8-autopilot-photo-1522071820081-009f0129c71c-1781855788333.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern, and fully responsive developer portfolio built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com). Showcase your projects with screenshots, tech stacks, and live URLs, highlight your skills by category and proficiency, and present your work experience in an elegant timeline.

## Features

- 🎨 **Stunning Homepage** with hero, featured projects, skills preview, and experience timeline
- 💻 **Projects Gallery** with screenshots, image galleries, tech stack tags, live demo and source links
- 🛠️ **Skills Showcase** grouped by category with animated proficiency bars
- 🏢 **Work Experience Timeline** with company logos, roles, and date ranges
- 📱 **Fully Responsive** design optimized for mobile, tablet, and desktop
- ⚡ **Server Components** for fast, SEO-friendly page loads
- 🌙 **Modern UI** with smooth gradients, glassmorphism, and subtle animations
- 🔍 **Optimized Images** via imgix for crisp visuals on all displays

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a34f5d35b2ac5cef3df77ea&clone_repository=6a34f6c65b2ac5cef3df781f)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a developer portfolio with projects (including screenshots, tech stack, and live URLs), skills, and work experience.
>
> User instructions: just realize my hobby"

### Code Generation Prompt

> Build a Next.js application for a creative portfolio called "My Portfolio". The content is managed in Cosmic CMS with the following object types: projects, skills, work-experience. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: just realize my hobby

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A Cosmic account with a bucket containing `projects`, `skills`, and `work-experience` object types

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Set up your environment variables (these are automatically configured when cloning via Cosmic):

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all projects with nested data
const { objects: projects } = await cosmic.objects
  .find({ type: 'projects' })
  .props(['id', 'slug', 'title', 'metadata'])
  .depth(1)

// Fetch a single project by slug
const { object: project } = await cosmic.objects
  .findOne({ type: 'projects', slug })
  .depth(1)

// Fetch all skills
const { objects: skills } = await cosmic.objects
  .find({ type: 'skills' })
  .props(['id', 'slug', 'title', 'metadata'])
```

## Cosmic CMS Integration

This application leverages your existing Cosmic content model:

- **Projects** — `project_name`, `description`, `featured_screenshot`, `gallery`, `tech_stack`, `live_url`, `source_url`, `featured`
- **Skills** — `skill_name`, `category`, `proficiency`
- **Work Experience** — `job_title`, `company`, `company_logo`, `description`, `start_date`, `end_date`, `currently_here`

Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project into [Vercel](https://vercel.com)
3. Add your environment variables (`COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`)
4. Deploy

### Netlify

1. Connect your repository to [Netlify](https://netlify.com)
2. Set the build command to `bun run build`
3. Add your environment variables
4. Deploy
<!-- README_END -->
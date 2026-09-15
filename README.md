# Shubham Kumar Singh — Portfolio

A recruiter-focused portfolio for Shubham Kumar Singh, a data scientist and machine learning engineer working across applied research, analytics, MLOps, and deployment.

## Highlights

- Responsive, accessible single-page experience
- Outcome-led agentic AI and NLP project case studies
- Dedicated publication and research-interest section
- Research internships and education timeline
- Downloadable PDF resume
- Direct email, LinkedIn, and GitHub contact actions
- Search-friendly metadata
- Optimized local images with `next/image`

## Stack

- Next.js 16
- React 19
- Tailwind CSS 3
- Lucide icons

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validate

```bash
npm run lint
npm run build
```

## Edit content

Portfolio text, links, projects, skills, education, and experience are centralized in `data/mock.js`. Shared visual styles and design tokens live in `app/globals.css`.

Replace or add portfolio media in `public/`, then reference it from the corresponding project object in `data/mock.js`.

## Deploy to Vercel

Connect this repository to a Vercel project. Every push to a non-production branch creates a preview; merging into the production branch (normally `main`) publishes the update.

Before publishing, replace any profile-level GitHub link with a project-specific repository URL where available.

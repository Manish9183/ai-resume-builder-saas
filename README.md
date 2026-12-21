# AI Resume Builder SaaS

An AI-powered, full-stack resume builder that helps users create polished resumes, manage multiple versions, and export them as PDFs. Built with Next.js, TypeScript, and PostgreSQL.

![Resume preview](src/assets/resume-preview.jpg)

## Features

- **AI writing assistance** — generate professional summaries and work experience descriptions with OpenAI.
- **Interactive resume editor** — edit personal information, work experience, education, and skills in a guided multi-step form.
- **Live preview and autosave** — review changes as you edit and save progress automatically.
- **Resume management** — create, edit, delete, print, and save resumes as PDFs.
- **Custom styling** — personalize accent colors and photo border styles.
- **User authentication** — secure sign-in and sign-up with Clerk.
- **Subscription plans** — free, Pro and Pro Plus tiers with Stripe Checkout and subscription management.
- **Responsive design** — mobile-friendly interface with light and dark themes.

## Tech stack

| Area | Technologies |
| --- | --- |
| Frontend | Next.js 15, React 19, TypeScript, Tailwind CSS, shadcn/ui |
| Forms and state | React Hook Form, Zod, Zustand, dnd-kit |
| Backend and database | Next.js Server Actions, Prisma, PostgreSQL |
| AI | OpenAI API (GPT-4o mini) |
| Authentication | Clerk |
| Payments | Stripe Checkout and webhooks |
| File storage | Vercel Blob |
| PDF export | react-to-print |

## Getting started

### Prerequisites

- Node.js 20+ and npm
- A PostgreSQL database
- Clerk, OpenAI, Stripe, and Vercel Blob accounts

### Local development

1. Clone the repository.

   ```bash
   git clone https://github.com/Manish9183/ai-resume-builder-saas.git
   cd ai-resume-builder-saas
   ```

2. Install dependencies.

   ```bash
   npm ci --legacy-peer-deps
   ```

   The included lockfile uses a React 19 release candidate, so the legacy peer dependency option helps resolve packages with older peer ranges.

3. Copy `.env.example` to `.env` and fill in your own database connection details, API keys, and Stripe price IDs.

   ```bash
   cp .env.example .env
   ```

   On Windows PowerShell, use `Copy-Item .env.example .env`.

4. Generate the Prisma client and apply the included database migration.

   ```bash
   npx prisma generate
   npx prisma migrate dev
   ```

5. Start the development server.

   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000).

### Service configuration

| Service | Configuration |
| --- | --- |
| PostgreSQL | Set the connection variables in `.env`. Prisma uses `POSTGRES_PRISMA_URL` and `POSTGRES_URL_NON_POOLING`. |
| Clerk | Configure a Clerk application and provide its publishable and secret keys. |
| OpenAI | Add your API key to enable AI generation. |
| Vercel Blob | Provide a read/write token to enable resume photo uploads. |
| Stripe | Configure monthly Pro and Pro Plus prices and a webhook at `/api/stripe-webhook`. |

Stripe webhook events handled by the app are `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.updated`, and `customer.subscription.deleted`.

For a local Stripe CLI session, forward events to `http://localhost:3000/api/stripe-webhook` and use the resulting signing secret in `.env`.

## Project structure

```text
prisma/                Database schema and migrations
src/
  app/                Pages, authentication, editor and billing routes
  assets/             Images and branding
  components/         Resume preview and reusable UI components
  hooks/              Custom React hooks
  lib/                Database, AI, billing and validation utilities
  env.ts              Environment variable validation
  middleware.ts       Clerk route protection
```

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Run the production build |
| `npm run lint` | Lint the project |

## Credits and license

This project is based on the original Next.js 15 AI Resume Builder tutorial. Watch the [full tutorial on YouTube](https://www.youtube.com/watch?v=ySqesLjz6K0).

Copyright (c) 2025 Kaushal Kumar Anand. Distributed under the [MIT License](LICENSE).

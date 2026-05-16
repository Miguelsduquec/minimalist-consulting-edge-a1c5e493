# Polped.com

Marketing website and SEO/GEO blog for Polped, built with Vite, React, TypeScript and Tailwind CSS.

## Stack

- Vite
- React 18
- TypeScript
- Tailwind CSS
- shadcn/ui

## Local development

```sh
npm install
npm run dev
```

The app runs locally at `http://localhost:8080`.

## Blog workflows

```sh
npm run blog:sync
npm run build
```

- `blog:sync` imports the Excel-driven editorial calendar and regenerates the sitemap.
- `build` creates the production bundle.

## Project structure

- `src/`: application source code
- `src/blog/`: blog pages, components, data and SEO helpers
- `scripts/`: editorial calendar import and sitemap generation
- `public/`: static assets

## Deployment

The source of truth is this GitHub repository. Production hosting is handled outside the repo workflow, with the built site deployed on Vercel.

## Contact form delivery

The homepage contact form posts to `/api/contact`, intended for Vercel Functions in production.

- `RESEND_API_KEY`: required to send emails automatically
- `CONTACT_TO_EMAIL`: optional override for the destination inbox
- `CONTACT_FROM_EMAIL`: optional branded sender, for example `Polped Website <hello@polped.com>`

If the email delivery service is not configured, the form falls back to opening the visitor's email app with the message prefilled.

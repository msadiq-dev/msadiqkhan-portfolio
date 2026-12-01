# Muhammad Sadiq Khan — Portfolio

Personal portfolio website for **Muhammad Sadiq Khan** (Web Developer & AI Automation Engineer, University of Peshawar).

## Tech Stack

- **Framework:** Next.js 15 (App Router) & React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations & Icons:** Motion (`motion/react`), Lucide React
- **Contact Form:** Zod validation & Resend email API

## Project Structure

- `app/` — App Router pages, dynamic OG image, favicon, sitemap, robots, 404 page, and `/api/contact` route
- `components/` — Reusable UI sections, hero, skills cards, project cards/lightbox, certificate modal viewer, and contact form
- `data/` — Editable content modules (`profile.ts`, `skills.ts`, `projects.ts`, `experience.ts`, `education.ts`, `services.ts`, `certificates.ts`)
- `lib/` — Date formatting, certificate/screenshot resolvers, validation, rate limiting, and site URL helpers
- `public/` — Static assets (`profile.jpg`, `Muhammad_Sadiq_Khan_CV.pdf`, `projects/`, `certificates/`)

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and configure your environment variables:

   - `RESEND_API_KEY` — Resend API key for contact form email delivery
   - `CONTACT_TO_EMAIL` — Destination email address for contact messages
   - `NEXT_PUBLIC_SITE_URL` — Canonical site URL for metadata, sitemap, and JSON-LD
   - `NEXT_PUBLIC_LINKEDIN_URL` — Optional LinkedIn profile URL for the hero link

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Run lint and production build:

   ```bash
   npm run lint
   npm run build
   ```

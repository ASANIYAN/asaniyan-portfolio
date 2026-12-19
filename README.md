# Asaniyan Portfolio

Personal site for Ayomide Asaniyan: work experience, projects, and musings.

## Stack

Vite + React 19 + TypeScript + Tailwind CSS v4, React Router for routing, GSAP and Lenis for scroll and animation, Sanity for the blog.

## Scripts

- `npm run dev`: start the dev server
- `npm run build`: typecheck and build for production
- `npm run lint`: run ESLint
- `npm run preview`: preview the production build

## Structure

- `src/modules/home/`: homepage sections. `replicatedText.ts` is the small merge engine behind the opening
- `src/site.css`: the design, scoped to `.site`
- `src/pages/`: route-level pages (Home, BlogList, BlogPost, Studio)
- `src/components/`: parts shared between pages

The blog (`/blog`, `/blog/:slug`) is powered by Sanity, with the studio embedded at `/studio`. A standalone, deployable copy also lives in `studio/`.

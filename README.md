# Sadia Zaman — Portfolio

Personal portfolio of Sadia Zaman, a final-year CSE student and full-stack developer from Dhaka, Bangladesh.

**Live site:** https://sadiazamanportfolio.vercel.app

## Tech stack

- [TanStack Start](https://tanstack.com/start) (React 19, server-side rendering, file-based routing)
- TypeScript
- Tailwind CSS v4
- Framer Motion for animations
- Lucide React and React Icons
- Deployed on Vercel

## Project structure

```
src/
  data/                 # All content: profile, skills, timeline, projects, research
  components/portfolio/ # Page sections (Hero, Projects, Research, Contact, ...)
  routes/               # Home page and /projects/$slug case-study pages
public/
  images/               # Profile photo and project screenshots
  research/             # Research paper PDFs
```

To update content, such as adding a project or a paper, edit the files in `src/data/`. Components only render that data.

## Run locally

You need Node.js 20 or later.

```sh
npm install
npm run dev      # http://localhost:8080
npm run test     # run the tests
npm run build    # production build
```

## Deployment

The site deploys automatically on Vercel: every push to `main` builds and publishes a new version.

# Yashraj Kadam — Portfolio

A dark editorial portfolio built with Next.js, TypeScript, Tailwind CSS, GSAP ScrollTrigger, Lenis and Framer Motion dependencies. The visual direction uses restrained crimson accents, typography-led layouts and scroll-driven storytelling.

## Run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Personalize your content

Everything personal lives in `src/data/profile.ts`: name, the `YASHRAJKADAM.ME` brand, headline, roles, about copy, photo, links, email, skills, projects, experience, education, certifications and SEO text. Add your public email there and a mailto row appears in Contact.

Your portrait is `public/images/profile.webp` (change `profile.photo` if you rename it). The favicon is `src/app/icon.svg`.

## Project screenshots

Drop an image in `public/images/projects/` and add it to the project in `src/data/profile.ts`:

```ts
image: { src: '/images/projects/medilearn.png', alt: 'MediLearn AI dashboard' }
```

The screenshot replaces the typographic artwork automatically (desktop gallery and mobile cards). You can also add `demo: 'https://...'` for a "View live" link.

## Update your résumé later

Replace `public/resume.pdf` with your new PDF (keep the file name) and redeploy. No code change is needed. The Download résumé buttons (hero and contact) always point to it. The file currently there is a placeholder.

## Scroll architecture

- `SmoothScroll.tsx`: Lenis, driven by GSAP's ticker and synced to ScrollTrigger.
- `ScrollEffects.tsx`: all GSAP ScrollTrigger animations, wrapped in `gsap.matchMedia()` (disabled for reduced motion; the horizontal gallery is desktop-only, with stacking cards below 900px).
- `ScrollProgress.tsx`, `ArrowLink.tsx`, `Navbar.tsx`: small Framer Motion interactions.
- Fonts (Space Grotesk, Inter) are self-hosted in `src/fonts/`.

## Project links

MediLearn AI and the IoT project link to their repositories. The Psychometric Chatbot and Waste Management Platform have no `repo` set; add one in `src/data/profile.ts` and the link appears.

## Before publishing

- Add a public contact email in `src/data/profile.ts`.
- Confirm internship descriptions, dates and exact titles.
- Confirm project descriptions and technology stacks.
- Replace the placeholder `public/resume.pdf`.
- Optionally set `NEXT_PUBLIC_SITE_URL` in Vercel to your final domain for correct social-preview URLs.
- Add project screenshots in `public/images/projects/` if you want to replace the typography-led project artwork with real screenshots.

## Deploy (free Vercel URL)

Push to GitHub, import the repo in Vercel and deploy with the default Next.js settings. No environment variables are needed: social-preview URLs use your `*.vercel.app` address automatically. Only if you add a custom domain later, set `NEXT_PUBLIC_SITE_URL` (for example `https://yashrajkadam.me`).

## Scripts

`npm run dev` · `npm run build` · `npm run typecheck`

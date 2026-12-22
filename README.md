# Nexlevr Hero Section Rebuild (Quest 1)

A responsive rebuild of the **nexlevr.app** hero section crafted from scratch with **Next.js 16 (App Router)**, **TypeScript**, and **Tailwind CSS v4**.

## What's Included

- **Responsive Navbar** (`src/components/Navbar.tsx`) — Brand wordmark, desktop navigation links for Nexlevr's 4 pillars (`Automate`, `Elevate`, `Amplify`, `Build`), `Learners` badge, `Start a project` CTA, and an accessible mobile hamburger drawer for phone widths.
- **Hero Section** (`src/components/NexlevrHero.tsx`) — Warm cream & vermilion palette, subtle radial glow and grid backdrop, high-contrast display typography, primary/secondary CTAs, compact studio metrics, and an interactive **Capabilities** card cycling through all 4 Nexlevr service pillars.
- **Responsive Down to Phone Width** — Cleanly adapts across desktop (`1440px`), tablet (`768px`), and mobile (`375px`) viewports.

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the section.

## Deploy

Deploy directly with Vercel:

```bash
npx vercel --prod
```

Or connect your GitHub repository to [Vercel](https://vercel.com/new) for automatic deployments.

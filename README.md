# Thirunavukkarasu Veeramani — Robotics Portfolio

A single-page portfolio built with **React**, **Vite**, **Three.js** and **GSAP**, with a split-flap landing screen and a real-time 3D robot on the home page.

## Run locally
```bash
npm install
npm run dev
```

## Build for production
```bash
npm run build
```
The production bundle is generated in `dist/` and can be deployed to GitHub Pages, Netlify, or Vercel.

**GitHub Pages:** every push to `main` builds and publishes the site through `.github/workflows/deploy.yml` (Settings → Pages → Source: GitHub Actions).

For other hosts, set `SITE_URL` (for example in a `.env` file: `SITE_URL=https://your-domain.com`) before building, so link previews on LinkedIn, WhatsApp and others show the preview image.

External assets loaded at runtime:
- Orbitron, Space Grotesk and Inter fonts from Google Fonts
- Simple Icons 16.38.0 (tool logos) from jsDelivr

## Still to fill in
- Journal name, status and DOI for the research paper (`RESEARCH_ITEMS` in `src/data/portfolioData.js`)
- Real 3D models for the projects: replace the stand-ins in `public/models/` (same file names)

## Where to edit
- Portfolio content (skills, projects, research, certifications, achievements, navigation): [src/data/portfolioData.js](src/data/portfolioData.js)
- Theme colours and layout styles: [src/styles/portfolio.css](src/styles/portfolio.css)
- Components: `src/components/`

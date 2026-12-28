# Christian Abhipraya Keintjem — Research & Engineering Portfolio

Academic research portfolio showcasing experimental thin-film synthesis, aqueous supercapacitor interface engineering, atomistic molecular dynamics, custom electrochemical instrumentation, and assistive STEM hardware. Built with **React 18**, **TypeScript**, **Tailwind CSS**, **Vite**, and **Three.js**.

Live target: **`https://Chripsss.github.io/`**

## Local Development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (default `http://localhost:5173`).

## Production Build & Preview

```bash
npm run build
npm run preview
```

`npm run build` runs `tsc --noEmit && vite build` using `base: './'` so all relative media paths (`./media/*`, `./models/*`) resolve cleanly on GitHub Pages and subpath previews. Routing uses `HashRouter` so deep links (e.g., `/#/utrip-tto`) never 404 on static hosts.

## Adding 3D CAD Assemblies (`.glb`)

The **Extensible 3D CAD Assembly Sandbox** (under *More Simulations, Hardware & Outreach*) renders a procedural RF magnetron sputtering substrate holder by default and accepts any standard or Draco-compressed `.glb` export from SolidWorks, Siemens NX, or Fusion 360:

1. Place your `.glb` file in `public/models/` (for example, `public/models/potentiostat-enclosure.glb`).
2. Pass `modelUrl="./models/potentiostat-enclosure.glb"` to `<CadModelViewer />` (or add a new card/section entry referencing it).
3. Run `npm run build` — Vite copies `public/models/` into `dist/models/`.

## Deploying to GitHub Pages

1. Push this repository to `https://github.com/Chripsss/Chripsss.github.io` on branch `main`.
2. In repository **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
3. The included workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) automatically builds `dist/` on Node 22 and deploys it via `actions/deploy-pages@v4` on every push to `main`.

## Directory Highlights

- `src/data/portfolioData.ts` — Verified case studies, hero slides, publications (BibTeX/APA), honors, and profile metadata.
- `src/data/datasets/` — Typed experimental and simulation datasets (`ttoData.ts`, `eisData.ts`, `cntData.ts`, `githubSummary.ts`).
- `src/components/interactive/` — Custom SVG scientific plots and Three.js WebGL viewers.
- `src/pages/HomePage.tsx` & `src/pages/ProjectDetailPage.tsx` — Editorial overview and journal-style article layout.
- `public/media/` — Web-optimized `.webp` figures, photos, H.264 `.mp4` trajectories, and `MANIFEST.json`.

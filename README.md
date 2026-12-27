# Ven² Innovations — Portfolio & Management Studio

High-contrast dark-editorial portfolio showcasing **Ven² Innovations** corporate sites, Indian business ERPs, and offline-first Progressive Web Apps, complete with an internal `#admin` portfolio manager.

## Tech Stack
- **React 19 + TypeScript + Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** & **Lucide React**
- **Tawk.to Live Chat** & **WhatsApp Inquiry** (`+91 95737 18787`)
- **Auto-Scroll Tour** (`Slow` / `1×` / `2×` smooth `requestAnimationFrame` loop)

## Features
- **Strict Public Filtering:** Curated `All Featured` showcase (`BRT Agro`, `Thoma BLOOMS`, `AgroSync / SpiceLink`, `Ven R&D Labs`, `Frut Cake`, `Apt Skola`, `Foviz`, `GateKeeper AI`, `BRT Prime`, `Teja Fuel Station`, `Sanjeevani Hospital`) plus `R&D Labs` tab (`Chess Stride`, `Housie!`, `Kids KDP Activity Studio`, `OrnKart`, `SareeMatch`, `Sample Developers`).
- **Case Study Drawer:** Challenge → Solution → Outcome, key features, tech stack, live link, and pre-filled WhatsApp CTA.
- **Capabilities & Scope Matrix:** Core Delivery (In-House) vs. Enterprise Extensions (Partner-Scoped).
- **Internal Portfolio Manager (`#admin`):** Manage visibility (`Featured` / `Lab` / `Hidden`), status (`Live` / `WIP` / `Prototype`), Flagship stars, and missing-asset flags across all 43 audited projects with `localStorage` persistence and 1-click JSON export.

## Development
```bash
npm install
npm run dev
```

## Build & Deployment
```bash
npm run build
```
Pushes to `main` automatically build and deploy `./dist` (including `CNAME` for `vensquare.in`) via GitHub Actions to GitHub Pages.

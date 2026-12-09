# Kaivalya Mohan Ajmire — 3D AI & Data Science Portfolio

Interactive black-and-silver 3D personal portfolio built with **React**, **TypeScript**, **Tailwind CSS**, **Three.js (`@react-three/fiber` / `@react-three/drei`)**, **Framer Motion**, and **PDF.js**.

## Key Sections

- **3D Hero & Sketch/Studio Portrait** — Interactive Three.js silver orbital sculpture, role flip-board, and real-time Sobel sketch-to-photo showcase from your original portrait.
- **Interactive Doors Showcase** — 4 obsidian-and-silver architectural doors that open into full project rooms with `Back to the Doors` and `Next Door / Next Project` navigation.
- **3D Skills Constellation** — 7 interactive technology domains with zero fabricated skill percentages.
- **6 Applied Projects** — Real screenshots, problem statements, metrics, GitHub links, and live links.
- **Separate Education & Virtual Internships** — Academic timeline (`B.Tech` 8.3/10 CGPA, HSC, SSC) and year-filterable timeline of 8 completed virtual internships.
- **Single 12-Certificate Gallery** — All 12 unique PDFs rendered in their original aspect ratios via `pdfjs-dist`, with modal inspection, original PDF download, and Google Drive folder link.
- **Direct Contact Form** — Sends inquiries directly to `ajmirekaivalya@gmail.com` via FormSubmit (click the one-time activation email after the first submission).

## Run Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

> **Windows Note:** `package.json` configures `rollup` via `@rollup/wasm-node` so `vite build` works even when Windows Application Control restricts native `.node` addons.

## Publish as Open Source & Live URL

1. Create a new public repository on GitHub (e.g. `https://github.com/Kaivalyaajmire07/kaivalya-3d-portfolio`).
2. Push this project:
   ```bash
   git init
   git add .
   git commit -m "Initial 3D AI & Data Science portfolio"
   git branch -M main
   git remote add origin https://github.com/Kaivalyaajmire07/kaivalya-3d-portfolio.git
   git push -u origin main
   ```
3. Deploy free to **Vercel** (`npx vercel --prod`) or **Netlify** (drag-and-drop `dist/` or connect your GitHub repo with build command `npm run build` and output directory `dist`).

# Natnael Yonas — portfolio

Personal developer portfolio for [Natnael Yonas](https://github.com/NatiYoni), a backend developer and competitive programmer from Ethiopia. The homepage pairs labeled coffee samples with a project index and StockFlow dashboard.

![Portfolio homepage](docs/screenshot.png)

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint
```

## Edit the portfolio

Project descriptions, source links and profile information live in `src/data/portfolio.ts`. The page sections are composed in `src/app/page.tsx`, with the introduction and project list in `src/components/hero/Hero.tsx` and `src/components/sections/Projects.tsx`. Typography, colors and responsive layouts are in `src/app/globals.css`.

The images in `public/work` are optimized copies of labeled [coffee training samples](https://github.com/NatiYoni/Coffee-quality-grading/tree/main/coffee-bean-defect/all_classification) and the [StockFlow dashboard](https://github.com/NatiYoni/stockflow-erp/blob/8e586b530de71c68e26e1accbd97dd4dbc0ad3d4/docs/screenshots/dashboard.png).

## Deploy to Vercel

1. Push this repository to GitHub.
2. In [Vercel](https://vercel.com/new), import the repository. The Next.js preset is detected automatically; no extra configuration is required.
3. Deploy.

The canonical URL used for Open Graph tags, `robots.txt` and `sitemap.xml` is derived from Vercel's production domain. If you attach a custom domain, set `NEXT_PUBLIC_SITE_URL` (for example `https://natnaelyonas.com`) in the project's environment variables so the metadata points at it.

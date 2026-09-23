# Natnael Yonas — portfolio

Personal developer portfolio for [Natnael Yonas](https://github.com/NatiYoni), a backend developer and competitive programmer from Ethiopia. A single page with a hero, about, skills, projects, competitive programming and contact sections, built with a dark glassmorphism aesthetic and subtle motion.

![Screenshot of the portfolio hero](docs/screenshot.png)

## Stack

- [Next.js](https://nextjs.org/) (App Router, TypeScript, `src/` directory, `@/*` alias)
- [Tailwind CSS](https://tailwindcss.com/) v4 with design tokens in `src/app/globals.css`
- [Motion](https://motion.dev/) (`motion/react`) for scroll reveals, the hero sequence and hover micro-interactions
- [react-icons](https://react-icons.github.io/react-icons/) for brand and UI icons
- Archivo and JetBrains Mono via `next/font`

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

## Edit the content

Everything shown on the page lives in **`src/data/portfolio.ts`**: name, links, hero roles, the code shown in the judge card, about paragraphs and quick facts, skill groups, projects, competitive programming profiles and stats, contact channels, footer text and SEO metadata. Change a value there and the site updates; no component edits are needed.

Search the file for `TODO` to find the bits worth personalising first:

- the About paragraphs and quick facts,
- project descriptions that were written from repository names (for example Felix and GI Build Supply),
- Codeforces and LeetCode figures, which were read from the public APIs when the site was built and will drift. Set a platform's `stats` to `[]` to hide its counters, or use `highlights` for badges and tracks instead.

Icons are referenced by name (`icon: "python"`, `icon: "go"`, and so on). To add a new one, extend the `IconName` union in `src/data/portfolio.ts` and map it in `src/components/icons.tsx`.

### Design tokens

Colours, radii, fonts and the accent gradient are defined once in `src/app/globals.css` under `@theme`. The `glass`, `text-accent`, `bg-accent`, `type-display` and `type-heading` utilities are defined there as well.

### Screenshot

Replace `docs/screenshot.png` with a fresh capture whenever the design changes.

## Deploy to Vercel

1. Push this repository to GitHub.
2. In [Vercel](https://vercel.com/new), import the repository. The Next.js preset is detected automatically; no extra configuration is required.
3. Deploy.

The canonical URL used for Open Graph tags, `robots.txt` and `sitemap.xml` is derived from Vercel's production domain. If you attach a custom domain, set `NEXT_PUBLIC_SITE_URL` (for example `https://natnaelyonas.com`) in the project's environment variables so the metadata points at it.

## Project structure

```
src/
├── app/                # layout, page, global styles and metadata routes (icons, OG image, robots, sitemap)
├── components/
│   ├── hero/           # hero, rotating roles and the judge card
│   ├── layout/         # navbar, section shell, aurora background, footer
│   ├── sections/       # about, skills, projects, competitive programming, contact
│   ├── ui/             # reusable primitives: glass card, reveal, magnetic button, counter, copy button
│   └── icons.tsx       # icon name → react-icons mapping
├── data/portfolio.ts   # all content
└── lib/                # motion variants, media-query hooks, site URL helper
```

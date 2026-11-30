# Nyamadi Atsu · Portfolio

Personal portfolio for Nyamadi Atsu, also known as Overwatch Coder. The site collects selected web projects, work history, technical skills, and contact information.

## Run locally

Use Node.js 22.13 or newer in the 22.x line, or Node.js 24 or newer, and npm.

```sh
git clone https://github.com/overwatch-coder/portfolio-update.git
cd portfolio-update
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Check, build, and preview

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

The Next.js App Router builds a static export in `out/`. `npm start` serves that directory locally after a build. Deploy the contents of `out/` to a static host, or let Vercel build the Next.js project. The portfolio requires no environment variables or backend services.

The contact footer links to email and social profiles.

## Update the portfolio

| Content | Location |
| --- | --- |
| Intro and portrait | [`components/hero.tsx`](components/hero.tsx) |
| Projects, categories, and links | [`components/projects.tsx`](components/projects.tsx) |
| Experience, background, and skills | [`components/`](components/) |
| Contact details, navigation, and résumé path | [`lib/portfolio.ts`](lib/portfolio.ts) |
| Tailwind CSS 4 theme and responsive styles | [`app/globals.css`](app/globals.css) |
| WebP portrait and project screenshots | [`public/work/`](public/work/) |

Pass the image path without an extension to the portfolio image loader. For `/work/example`, the loader serves `example.webp` at 1120px, plus `example-320.webp` and `example-640.webp` at smaller sizes.

The site uses Next.js 16, React 19, TypeScript, Tailwind CSS 4, and Radix Tabs. TypeScript stays on 6.x for compatibility with Next.js build-time checking and typescript-eslint. The lockfile records the exact versions.

## Taste Skill

The redesign used [Taste Skill](https://www.tasteskill.dev/guide). To install it for Codex in this checkout, run the following command and start a new Codex session.

```sh
npx skills add Leonxlnx/taste-skill --agent codex --skill design-taste-frontend --yes
```

The project records the skill revision in `skills-lock.json`. The portrait animation uses the upstream picture-develops module under its [MIT license](public/assets/moments/LICENSE).

## Contact

- [GitHub](https://github.com/overwatch-coder)
- [LinkedIn](https://www.linkedin.com/in/nyamadi-atsu/)
- [Email](mailto:devbrainy98@gmail.com)

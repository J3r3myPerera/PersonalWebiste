# Jeremy Perera: Personal Website

Personal portfolio for **Jeremy Perera**, Associate Software Engineer at IFS.
Built with **Next.js 14 (App Router)**, **TypeScript** and **Tailwind CSS**.

## Getting started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start the dev server     |
| `npm run build` | Production build         |
| `npm run start` | Run the production build |
| `npm run lint`  | Run ESLint               |

## Project structure

```
app/
  layout.tsx            # Root layout, font, metadata
  page.tsx              # Composes all sections
  globals.css           # Colours (light and dark) and shared styles
  opengraph-image.tsx   # Social card
  fonts/                # Hanken Grotesk, with its licence
lib/
  content.ts            # Projects, roles, skills, education and links
components/
  Navigation.tsx  ThemeProvider.tsx  ThemeToggle.tsx
  Hero.tsx  About.tsx  Projects.tsx  Experience.tsx  OpenSource.tsx
  Skills.tsx  Education.tsx  Contact.tsx  Footer.tsx
  Section.tsx           # Shared layout: heading left, content right
  Reveal.tsx            # Section entrance
tailwind.config.ts      # Type sizes and colour names
```

Most of the text lives in `lib/content.ts`. The introduction is in `Hero.tsx` and
`About.tsx`.

## Open source contributions

| Project                                                                          | Status                    |
| -------------------------------------------------------------------------------- | ------------------------- |
| [huggingface/transformers](https://github.com/huggingface/transformers)           | Two pull requests merged  |
| [PrefectHQ/prefect](https://github.com/PrefectHQ/prefect)                         | Three pull requests merged |
| [moresamwilson/running-heatmap](https://github.com/moresamwilson/running-heatmap) | One pull request open     |
| [exelban/stats](https://github.com/exelban/stats)                                 | One feature proposed      |

## Volunteer work

| Project                   | Link                                                    | Status |
| ------------------------- | ------------------------------------------------------- | ------ |
| St. Mary's Church Website | [stmarysmaharagama.org](https://stmarysmaharagama.org/) | Live   |

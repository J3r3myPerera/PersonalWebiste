# Jeremy Perera's personal website

A Next.js 14 site (App Router) written in TypeScript and styled with Tailwind CSS.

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
  layout.tsx            # Root layout, fonts, metadata
  page.tsx              # Composes all sections
  globals.css           # Colours (light and dark) and shared styles
  opengraph-image.tsx   # Social card
  fonts/                # Font for the social card, with its licence
lib/
  content.ts            # Projects, pull requests, roles, skills and links
components/
  Navigation.tsx  ThemeProvider.tsx  ThemeToggle.tsx  Footer.tsx
  Intro.tsx
  Work.tsx              # Project table: filters and rows that open in place
  WorkFilter.tsx        # Filter shared by the table and the skills, kept in the URL
  TrainingChart.tsx     # Interactive chart of the final-year project results
  Skills.tsx            # Skills that filter the project table
  OpenSource.tsx  Experience.tsx  About.tsx  Contact.tsx  CopyEmail.tsx
tailwind.config.ts      # Type sizes and colour names
```

Most of the text lives in `lib/content.ts`. To add a project, add an entry to
`projects`: its `stack` and `areas` decide which filters and skills find it.
Filters can be shared as links, for example `/?show=Python#work`.

## Open source contributions

| Project                                                                          | Status                     |
| -------------------------------------------------------------------------------- | ------------------------- |
| [huggingface/transformers](https://github.com/huggingface/transformers)           | Two pull requests merged   |
| [PrefectHQ/prefect](https://github.com/PrefectHQ/prefect)                         | Three pull requests merged |
| [moresamwilson/running-heatmap](https://github.com/moresamwilson/running-heatmap) | One pull request open      |
| [exelban/stats](https://github.com/exelban/stats)                                 | Proposed, not merged       |

## Volunteer work

| Project                   | Link                                                    | Status |
| ------------------------- | ------------------------------------------------------- | ------ |
| St. Mary's Church Website | [stmarysmaharagama.org](https://stmarysmaharagama.org/) | Live   |

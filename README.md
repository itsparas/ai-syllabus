# AI Engineer Syllabus

A 34-week, 340-hour path from MERN developer to full stack AI engineer, as a Next.js site.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Other commands:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # TypeScript only
npm run check:hours  # confirms the plan adds up to 340 hours (Node 22.18+)
```

Needs Node 20.9 or newer. Built and checked with Next.js 16.5, React 19.3 and TypeScript 7.1.

## Pages

| Route | What it shows |
|---|---|
| `/` | The ten modules, the two projects, and when to start applying |
| `/plan` | The 34 weeks in four phases; weeks of written modules link to their sessions |
| `/modules/[slug]` | A module's overview: sections 01-03 |
| `/modules/[slug]/topics` | Section 04 |
| `/modules/[slug]/weeks` | Section 05, one week at a time (`#week-2` opens week 2) |
| `/modules/[slug]/practice` | Sections 06-07 |
| `/modules/[slug]/reference` | Sections 08-10 |
| `/modules/[slug]/checkpoint` | Section 11 and the progress checklist |
| `/evidence` | Sources checked, hours changed, decisions and constraints |

## Adding a module

Every module follows the same 11 sections, so a new module is one typed file.

1. Copy `src/content/modules/module-01.ts` to `module-02.ts` and fill it in. The shape is `ModuleContent` in `src/content/types.ts`; TypeScript tells you if a section is missing.
   Every must-know topic needs a `card`: `what` and `why` (one sentence each), `read` (one official page you have opened), and `prompt` (the lines of a prompt for an AI tutor). `npm run check:hours` fails when a card is missing.
2. In `src/content/modules/index.ts`, replace that module's placeholder entry with `module02.meta` and add it to `published`.
3. Add it to the `published` array in `scripts/check-hours.mjs`, then run `npm run check:hours`.

Text in content files can use backticks for inline code.

## Where things are

- `src/content/` - all syllabus text. Nothing else needs editing to change content.
- `src/lib/parts.ts` - how the 11 sections are grouped into six pages.
- `src/components/module/` - the module layout and one renderer per page.
- `src/app/globals.css` - design tokens (light and dark) and all styles.
- `src/lib/store.ts` - progress kept in the browser's localStorage: ticked boxes, the last week you opened, the last module you visited. Nothing leaves the browser.

## Design decisions

- One reading column, capped at about 75 characters a line.
- A module is split into six pages so the week plan is one click away and no page is overwhelming.
- Topic lists show only must-know rows; good-to-know and skip items sit in one quiet line under each group.
- Each must-know row opens to a small card: what it is, why it matters, one official page, and a prompt with a Copy button.
- Answers to interview questions are hidden until opened, so you can test yourself.
- Font sizes are in rem and respect the browser's text-size setting; colours meet WCAG AA contrast in both themes.
# ai-syllabus

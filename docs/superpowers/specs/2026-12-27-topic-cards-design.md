# Topic cards with AI study prompts

Date: 27 December 2026. Status: approved by Paras on 27 December 2026. Built the same day.

## Why

Each topic row shows only a name and hours. It does not say what the topic is, why it matters, or how to study it. Paras wants a small card under each topic and a prompt to give an AI. The prompt lets the AI teach the topic from scratch: what it is, why it exists, what came before, other choices today, and how it compares with Node.

## What gets built

Every "must know" topic gets a card that opens from its row on the Topics page. The card has four parts:

| Part | Content |
|---|---|
| What | One sentence: what the topic is. |
| Why | One sentence: where Paras uses it in this syllabus or at work. |
| Read | One official page, opened and checked before it goes in. |
| Prompt | A prompt written by hand for this topic, with a Copy button. |

Each prompt:

- Starts with Paras's background, so it works when pasted alone.
- Names the exact sub-topics to cover.
- Names the tools that came before and the other choices today, where they exist.
- Names the Node or TypeScript tool to compare with, where one exists.
- Asks for how it works inside, beginner mistakes, three exercises and three interview questions, then asks the AI to check Paras's answers.
- Asks the AI to link official docs and to say when a fact depends on the version.
- Asks for simple English.

## Goals

- Write cards for all 27 must-know topics in module 1.
- Make the card the standard for modules 2-10.

## Not in scope

- Full lessons inside the site.
- Cards for "good to know" and "skip" topics.
- Any other change to the site design. Sections 01-11 stay as they are.

## Approaches considered

| Approach | Trade-off | Decision |
|---|---|---|
| A. One shared template that builds each prompt | Consistent, no hand writing, but less fitted to each topic | Not chosen |
| B. One prompt written by hand for each topic | Fits each topic best; more text to write and keep up to date | Chosen by Paras |
| Full lessons in the site | About 270 lessons, repeats the docs, goes out of date | Dropped earlier |

## Changes

1. `src/content/types.ts`: add an optional `card` to `Topic` with `what`, `why`, `read` (name and URL) and `prompt`. `prompt` is a list of lines, so prompts can contain backticks.
2. `src/components/module/parts.tsx`: a must-know row with a card becomes an open/close row. It reuses the existing `Disclosure` style. Rows stay closed by default.
3. A new small `CopyButton` client component. It uses the browser clipboard and announces "Copied" to screen readers.
4. `src/app/globals.css`: a few lines for the card layout, using the existing colour and spacing tokens.
5. `scripts/check-hours.mjs`: fail when a must-know topic in a published module has no card.
6. `src/content/modules/module-01.ts`: add the 27 cards. Record each checked page and the date in `provenance`.

## Rules

- Take every fact on a card from a page that was opened and read.
- Mark a fact "verify" if it cannot be confirmed.
- Never invent a link. If a URL is uncertain, give the page name only.
- Write in plain English at about CEFR B1.

## How it is checked

- Run `npm run check:hours`, `npm run typecheck` and `npm run build`.
- Open the Topics page in a browser. Check light and dark themes, keyboard use and the Copy button.
- Commit everything as one commit.

## Changes made while building

- The Topics page introduction now says that a row opens to a card.
- `README.md` explains the card rule for new modules.
- Module 1 corrections found during research: the FastAPI version in `provenance`, the Pydantic docs address (the docs moved), and the checkpoint answer about streaming (FastAPI now has built-in SSE). Two "verify" items are answered: the password hashing library and built-in SSE.

## My calls (Paras can change these)

- Only must-know topics get cards.
- The Copy button.
- The hours check fails when a card is missing.
- The exact CSS.

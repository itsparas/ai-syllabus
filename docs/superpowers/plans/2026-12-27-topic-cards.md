# Topic cards Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Every must-know topic in module 1 opens to a small card (What, Why, Read, Prompt) with a Copy button.

**Architecture:** An optional `card` field on `Topic` holds the content. The Topics renderer turns a must-know row with a card into a `<details>` row that reuses the `Disclosure` look. A small client component copies the prompt. The hours check enforces that every must-know topic in a published module has a card.

**Tech Stack:** Next.js 16.5, React 19.3, TypeScript 7.1, plain CSS in `globals.css`, Node script checks.

**Spec:** `docs/superpowers/specs/2026-12-27-topic-cards-design.md`

## Global Constraints

- Plain English at about CEFR B1: short sentences, common words, active voice.
- Every fact on a card comes from a page that was opened and read; otherwise mark it "verify".
- Never invent a link. If a URL is uncertain, give the page name only.
- Prompts are written by hand, one per topic (approach B).
- Only must-know topics get cards.
- No other design change; use existing tokens and the `Disclosure` look.
- `npm run check:hours`, `npm run typecheck` and `npm run build` pass.
- One commit for the whole change.

## Review Focus

1. A 420 px wide screen: the prompt block wraps and never scrolls sideways.
2. Clipboard API missing or refused (non-secure origin, denied permission): the button says the copy failed and the text stays selectable.
3. Keyboard only: Tab reaches each row and the Copy button; Enter and Space open a row; focus is visible.
4. Screen reader: "Copied" is announced through a live region.
5. Dark theme: the prompt block and labels keep AA contrast using existing tokens.

---

### Task 1: Card type and the check that enforces it

**Files:**
- Modify: `src/content/types.ts` (the `Topic` interface)
- Modify: `scripts/check-hours.mjs` (the per-module loop)

**Interfaces:**
- Produces:
  ```ts
  export interface TopicCard {
    what: string;
    why: string;
    read: { name: string; url?: string };
    prompt: string;
  }
  // Topic gains: card?: TopicCard
  ```

- [ ] **Step 1:** Add the check: for each published module, every topic with `priority === "must"` must have `card` with non-empty `what`, `why`, `read.name` and `prompt`. Message: `module ${id}: must-know topic "${name}" has no card`.
- [ ] **Step 2:** Run `npm run check:hours`. Expected: FAIL with 27 "has no card" lines for module 1.
- [ ] **Step 3:** Add `TopicCard` and `card?: TopicCard` to `types.ts`. Run `npm run typecheck`. Expected: PASS.

### Task 2: Render the card and the Copy button

**Files:**
- Create: `src/components/CopyButton.tsx`
- Modify: `src/components/module/parts.tsx` (`TopicsPart`)
- Modify: `src/app/globals.css` (after the `.topic-extra` rules)

**Interfaces:**
- Consumes: `TopicCard` from Task 1.
- Produces: `CopyButton({ text, label }: { text: string; label: string })`, a client component.

- [ ] **Step 1:** Write `CopyButton`: calls `navigator.clipboard.writeText(text)`; on success shows "Copied" for 2 s; on failure shows "Copy failed. Select the text instead."; status text sits in an `aria-live="polite"` span. Uses the `.button` class at a smaller size.
- [ ] **Step 2:** In `TopicsPart`, a must-know topic with a card renders as `<li><details className="topic-card">` with the summary holding the chevron, the name and the hours, and the body holding a `dl` (What, Why, Read with a link that opens in a new tab when `url` exists) and the prompt in a `<pre className="prompt">` followed by `CopyButton`. Topics without a card render as today.
- [ ] **Step 3:** Add CSS: `.topic-card` summary matches the current row padding; `.prompt` uses `white-space: pre-wrap`, `overflow-wrap: anywhere`, `--code-bg`, `--mono`; the `dl` reuses the `.symptom-fix` grid; mobile padding follows the existing 640 px rule.
- [ ] **Step 4:** Run `npm run typecheck` and `npm run build`. Expected: both PASS (check:hours still fails until Task 4).

### Task 3: Research the 27 topics

- [ ] **Step 1:** Four parallel research agents fetch the official page for each must-know topic and report: exact URL and title, 2-4 facts with short quotes, sourced names of earlier tools and current alternatives, version-sensitive facts, and anything they could not confirm.
- [ ] **Step 2:** Spot-check at least one URL per agent myself.

### Task 4: Write the 27 cards

**Files:**
- Modify: `src/content/modules/module-01.ts` (topics and `provenance`)

- [ ] **Step 1:** Add a `card` to each must-know topic. `what` and `why` are one sentence each. `read` uses a researched URL. `prompt` is written for that topic: background line, the exact sub-topics, earlier tools and alternatives (where they exist), the Node comparison (where one exists), then internals, mistakes, three exercises, three interview questions, a request to check answers, official-docs links, version warnings, simple English.
- [ ] **Step 2:** Add the checked pages and the date to `provenance.verified`; add unconfirmed points to `provenance.verify`; add "card wording and prompt design" to `provenance.judgement`.
- [ ] **Step 3:** Run `npm run check:hours`. Expected: `OK    hours add up`.

### Task 5: Verify and commit

- [ ] **Step 1:** Run `npm run check:hours && npm run typecheck && npm run build`. Expected: all PASS.
- [ ] **Step 2:** Run the dev server and open `/modules/python-fastapi/topics`. Check the five Review Focus items.
- [ ] **Step 3:** Commit spec, plan and code as one commit.

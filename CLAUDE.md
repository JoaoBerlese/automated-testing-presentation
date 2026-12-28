# CLAUDE.md — Rules for building this study and presentation

> **Permanent rules** for the agent (Claude Code). They prevent *drift* over many iterations. This is the
> *how*; the *what* is the deck itself.

## Language
- **The deck, the notebook and the root README exist in English and in Portuguese.** Everything else exists only in
  English: `research/`, `design/`, `labs/`, script and theme comments, and this file.
- **The root says the subject; the language comes one level below** (decision of 2026-12-28): `slides/en/` and
  `slides/pt-BR/`, `notebook/en/` and `notebook/pt-BR/`, with **the same file names**, in English. Languages are never
  mixed in one folder. The one exception is `README.md` (English) with `README.pt-BR.md` beside it.
- **Portuguese is the source** of the deck and of the notebook: a change is made there first and, together, in English.
- Commit messages in English (decision of 2026-12-28); conversation with the author in Portuguese.
- **In Portuguese, terms native to the field stay in English,** with no forced translation: unit test, integration test,
  end-to-end, mock, stub, fake, fixture, flaky, coverage, pipeline, deploy, staging, contract, golden master, HIL,
  off-target...
- **In English,** US spelling. A quotation originally in English stays verbatim; one translated from Portuguese is marked
  "(translated)", or the file says so once at the top. In `research/sources.md`, Portuguese quotations stay in the
  original, with the translation in [brackets].
- On the first appearance of a term in the notebook, a short definition; the canonical definition lives in `glossary.md`,
  in each language.
- File names in English, lowercase, with hyphens (`01-fundamentals.md`). Ecosystem conventions (`README.md`,
  `CLAUDE.md`, `package.json`, `Makefile`) stay as they are.

## Voice
- Direct, technical and free of sales talk. The notebook is written for a senior embedded engineer who is entering the web
  world; the **deck is for any technical reader**.
- **Bridge to embedded** ("this is the equivalent of…"): whenever possible, in the presenter notes and in the notebook;
  **not in the text of the slides** of Acts 1–5. Embedded is an addendum at the end of the deck, not its axis.
- **Nothing personal in the slides or in the presenter notes** (they go into the PPTX): no names, no "I have done this", no
  personal history.
- Opinion is marked as opinion, with an owner ("for Akita…", "in Fowler's view…"). There is no "right way" without context.

## Rules for the slides
- **A reference deck, with no stopwatch.** One strong title and one visual support (SVG/HTML diagram, table of up to ~4 rows
  or a short code snippet).
- **A title in plain language for any technical reader:** no jargon translated word for word that sounds odd (in Portuguese,
  OO's "collaborator" becomes "dependência"), and without repeating in the title the term the eyebrow already gives. A title
  that wraps to two lines is broken by hand (`<br>`) at a natural point, with no word alone on the second line.
- **Lean by default: ~30 words of running text per slide** (tables and code apart); the rest goes to the notebook. **The limit
  is a guide, not a ceiling** (decision of 2026-12-07): going over it is fine when the detail helps the reading (cards that
  compare items, an example that prevents a doubt). Trimming must not cost clarity.
- **A tool on a slide in Acts 1, 2, 4 and 5** (decision of 2026-12-08): the concept carries author and year (in the eyebrow or
  the footer); tools come in only as examples from more than one ecosystem, never only the lab's or the current stack's. The
  full list, with the language of each, goes to the notebook. Act 3 is a specific web stack on purpose and is outside the rule.
- Each slide is a block separated by `---` in `slides/pt-BR/testing.md`.
- **Design: follow `design/guide.md`** (color, typography, page, components, drawings, order of the notebook's sections). In
  short: green and red only say passed and failed; teal, purple and magenta only say unit, integration and E2E; the rest is blue
  and copper. A new component enters the guide and the theme before it enters the slide.
- Theme classes (see `themes/testing.css`): `title`, `mapa`, `ato`, `tabela`, `codigo`, `junta` (added to the last two),
  `embarcado` (addendum), `fecho` (closing slide).
- Presenter notes at the end of each slide, in `<!-- ... -->`, starting with `Caderno: notebook/pt-BR/<file>.md#<section>` (in
  English, `Notebook: notebook/en/…`) and with 2 to 5 bullets (counting the bridge to embedded) that add to the slide without
  repeating it: what to remember when explaining.

## Synchronization (the method's golden rule)
When the content changes, these move TOGETHER:
- `slides/pt-BR/testing.md` (what is seen);
- `notebook/pt-BR/<act>.md` (the depth);
- the slide's presenter notes (the pointer to the notebook);
- **the same three in English**, and `bin/compare` to check.

Code on a slide only if it exists in `labs/` and its test passes. The lab code is in English and serves both versions of the deck;
on the Portuguese slide, only the comment is translated.

## Data: nothing made up
- Facts (author, year, definition, tool, number) come from `research/sources.md`. If it is not there, research it and record it
  before putting it on a slide.
- Confidence legend: ✅ primary source checked · 📚 canonical book, with author and year checked, but not read · ⚠️ sources diverge,
  or the summary came from AI (to be checked) · 🗣️ someone's opinion or words (attribute it).
- A famous, fragile number is given with its caveat (e.g. "a defect costs 100× more in production" is disputed; see the sources).
- **Akita: the primary source is the blog** (akitaonrails.com). The podcast summary (Gemini, `sources.md` §5) is a secondary lead: it
  only becomes a slide if the point also appears in a primary source of his.

## The real case and privacy
- **The repository is public.** No name of a client, company, person (other than authorship), place, host, topic, private repo or
  machine path, in any file.
- **The real case** is an anonymous system, introduced in `real-case.md`, in each notebook. Use it as much as possible, **in the
  notebook**, in `> **Caso real.** …` / `> **Real case.** …` blocks. Counts are orders of magnitude; a percentage that teaches stays.
- **`> **Na prática.** …`** / **`> **In practice.** …`** is a situation common to many projects, told in generic form.
- **The deck is agnostic** (decision of 2026-12-03): slides and presenter notes (which go into the PPTX) do not mention the real case,
  "a real project" or the lab as such; the knowledge stands without them. The deck may show a generic architecture ("webapp + BFF, api,
  event consumer, scheduler, database") and code that exists in `labs/`, but without presenting them as "the project" or "the lab".
- **Private notes live outside this repository.** If the author's machine has them, `CLAUDE.local.md` (ignored by Git) points to them and to
  the check that searches for terms that must not be published; run it before each commit.

## Labs
- `labs/web-typescript/`: `npm test` has to pass. Versions pinned in `package.json`.
- `labs/embarcado-c/` (to be built): `make test` has to pass with the system's `gcc`. Unity is vendored at a fixed tag, with its origin
  recorded in `labs/embarcado-c/README.md`.
- Each lab has a README with what it demonstrates and which slide uses it.

## Build and validation
- Preview: `bin/serve` → local server with the Portuguese deck (`bin/serve en`: the English one).
- Export: `bin/build` → HTML, PDF and PPTX of both decks in `build/` (`bin/build en`: only the English one).
- **Compare the two languages: `bin/compare`**, before each commit that touches a slide or the notebook. It reports a number, code, drawing,
  table, note or pointer that changed on only one side; the meaning is human review.
- Node 24 + Marp CLI 4.5.1, pinned in the scripts through `npx -p node@24` (the local Node is 25; Marp was reported as unstable on it, and the
  build must not depend on that).
- **Always** call Marp with `</dev/null`: when stdin is not a terminal (pipe, agent, CI), it waits for Markdown and hangs.
- The PDF is stricter than the HTML: redo the build after a layout change. Prefer flex to grid.
- Visual review: `bin/pngs` exports one PNG per slide to look at (clipped text, contrast, readable diagram). Also check the PDF with
  `pdftocairo -png build/testing-pt-BR.pdf <tmp>/c` (Evince is the reference reader).
- No `linear-gradient` with `rgba` and no remote images: Evince draws them badly and the PDF/PPTX breaks.

## Commits
- Messages in English, one change per commit.
- Commit only when the author asks. `push` is a separate request.

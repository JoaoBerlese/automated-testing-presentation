# Automated testing: what, how and how much to test

**English** · [Português](README.pt-BR.md)

A study and a reference deck about **automated testing**: the classic pyramid and what each layer is for, the kinds of
tests outside the pyramid, testing in web and system design, testing with agentic coding and, at the end, how to choose.
An addendum on **embedded firmware** comes in the next version.

It is written for any technical reader. The deck shows little on purpose; the notebook explains, with sources.

## Where to start

| | English | Portuguese |
|---|---|---|
| **Deck to download** (42 slides) | [PDF](https://github.com/JoaoBerlese/automated-testing-presentation/releases/latest/download/testing-en.pdf) · [PPTX](https://github.com/JoaoBerlese/automated-testing-presentation/releases/latest/download/testing-en.pptx) | [PDF](https://github.com/JoaoBerlese/automated-testing-presentation/releases/latest/download/testing-pt-BR.pdf) · [PPTX](https://github.com/JoaoBerlese/automated-testing-presentation/releases/latest/download/testing-pt-BR.pptx) |
| **Deck source** (Marp) | [`slides/en/testing.md`](slides/en/testing.md) | [`slides/pt-BR/testing.md`](slides/pt-BR/testing.md) |
| **Notebook** (the deck in depth) | [`notebook/en/`](notebook/en/README.md) | [`notebook/pt-BR/`](notebook/pt-BR/README.md) |
| **Glossary** | [`glossary.md`](notebook/en/glossary.md) | [`glossary.md`](notebook/pt-BR/glossary.md) |

The PDF is for reading. The PPTX is for presenting: each slide is an image, with the presenter notes included.

| Act | Slides | Notebook |
|---|---|---|
| 1 · Fundamentals | 3–14 | [`01-fundamentals.md`](notebook/en/01-fundamentals.md) |
| 2 · Beyond the pyramid | 15–26 | [`02-beyond-the-pyramid.md`](notebook/en/02-beyond-the-pyramid.md) |
| 3 · Web and system design | 27–32 | [`03-web-system-design.md`](notebook/en/03-web-system-design.md) |
| 4 · Testing and agentic coding | 33–38 | [`04-agentic-coding.md`](notebook/en/04-agentic-coding.md) |
| 5 · How to choose | 39–41 | [`05-how-to-choose.md`](notebook/en/05-how-to-choose.md) |

## Layout

```
slides/      the deck, one folder per language, with presenter notes that point to the notebook
notebook/    the deck in depth, one folder per language: one file per act, glossary and real case
labs/        code that runs: every snippet on a slide comes from here, and its test passes
research/    sources.md: every fact, with its source and how far it was checked
design/      guide.md: color, typography, page, components and the shape of the notebook
themes/      the Marp theme and the embedded fonts
bin/         preview, export and check
CLAUDE.md    the rules the agent follows
```

## Commands

```bash
bin/serve en   # preview in the browser (http://localhost:8080), with reload
bin/build      # export both decks to HTML, PDF and PPTX in build/
bin/pngs       # one PNG per slide, for visual review
bin/compare    # report where the two languages have drifted apart
bin/fonts      # rebuild the embedded fonts (only if the font changes)
```

`serve` and `pngs` default to Portuguese. They use `npx` with Node 24 and `@marp-team/marp-cli@4.5.1` on demand, with
nothing installed globally, and Google Chrome to export PDF and PPTX (set `CHROME_PATH` if needed).

The tests of the lab run with `npm install && npm test` in [`labs/web-typescript/`](labs/web-typescript/README.md).

## How this was built

- **Presentation as code,** with [Marp](https://marp.app): Markdown becomes HTML, PDF and PPTX. Inspired by Fábio
  Akita's [tropicalruby-2026](https://github.com/akitaonrails/tropicalruby-2026).
- **With Claude Code,** under the rules in [`CLAUDE.md`](CLAUDE.md).
- **Slides, notes and notebook move together,** and so do the two languages. Portuguese is the source of the deck and
  of the notebook; English is translated from it.
- **Nothing is made up:** a fact only enters a slide with a line in [`research/sources.md`](research/sources.md), and
  opinion is marked as opinion, with its owner.
- **The real case** in the notebook is [a real system, told anonymously](notebook/en/real-case.md).

## Status

- [x] Acts 1 to 5, in English and Portuguese, with the notebook and the glossary
- [x] Lab `web-typescript`
- [ ] Embedded addendum, with the `embarcado-c` lab and the tests of a real firmware,
  [`selective_pet_access`](https://github.com/JoaoBerlese/selective_pet_access) (ESP32-S3, C++)

## License

- **Code** (`labs/`, `bin/`, `themes/`): [MIT](LICENSE).
- **Text and drawings** (`slides/`, `notebook/`, `research/`, `design/` and the READMEs):
  [CC BY 4.0](LICENSE-CC-BY-4.0.txt). Use and adapt them, with credit to João Berlese and a link to this repository.
- **Embedded fonts** (`themes/fonts.css`): [Noto Sans](themes/licenses/NotoSans.txt), under the SIL OFL 1.1, and
  [DejaVu Sans Mono](themes/licenses/DejaVuSansMono.txt), under the Bitstream Vera license.
- **Quotations** belong to their authors, credited beside each one.

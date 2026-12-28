# Testes automatizados: o que, como e quanto testar

[English](README.md) · **Português**

Um estudo e um deck de referência sobre **testes automatizados**: a pirâmide clássica e para que serve cada camada, os
tipos de teste fora da pirâmide, testes em web e system design, testes com agentic coding e, no fim, como escolher.
Um adendo sobre **firmware embarcado** vem na próxima versão.

É escrito para qualquer leitor técnico. O deck mostra pouco, de propósito; o caderno explica, com as fontes.

## Por onde começar

| | Português | Inglês |
|---|---|---|
| **Deck para baixar** (42 slides) | [PDF](https://github.com/JoaoBerlese/automated-testing-presentation/releases/latest/download/testing-pt-BR.pdf) · [PPTX](https://github.com/JoaoBerlese/automated-testing-presentation/releases/latest/download/testing-pt-BR.pptx) | [PDF](https://github.com/JoaoBerlese/automated-testing-presentation/releases/latest/download/testing-en.pdf) · [PPTX](https://github.com/JoaoBerlese/automated-testing-presentation/releases/latest/download/testing-en.pptx) |
| **Fonte do deck** (Marp) | [`slides/pt-BR/testing.md`](slides/pt-BR/testing.md) | [`slides/en/testing.md`](slides/en/testing.md) |
| **Caderno** (o deck em profundidade) | [`notebook/pt-BR/`](notebook/pt-BR/README.md) | [`notebook/en/`](notebook/en/README.md) |
| **Glossário** | [`glossary.md`](notebook/pt-BR/glossary.md) | [`glossary.md`](notebook/en/glossary.md) |

O PDF é para ler. O PPTX é para apresentar: cada slide é uma imagem, com as notas do apresentador incluídas.

| Ato | Slides | Caderno |
|---|---|---|
| 1 · Fundamentos | 3–14 | [`01-fundamentals.md`](notebook/pt-BR/01-fundamentals.md) |
| 2 · Além da pirâmide | 15–26 | [`02-beyond-the-pyramid.md`](notebook/pt-BR/02-beyond-the-pyramid.md) |
| 3 · Web e system design | 27–32 | [`03-web-system-design.md`](notebook/pt-BR/03-web-system-design.md) |
| 4 · Testes e agentic coding | 33–38 | [`04-agentic-coding.md`](notebook/pt-BR/04-agentic-coding.md) |
| 5 · Como escolher | 39–41 | [`05-how-to-choose.md`](notebook/pt-BR/05-how-to-choose.md) |

## Organização

Só o deck, o caderno e este README existem nas duas línguas; o resto está em inglês.

```
slides/      o deck, uma pasta por língua, com notas que apontam para o caderno
notebook/    o deck em profundidade, uma pasta por língua: um arquivo por ato, glossário e caso real
labs/        código que roda: todo trecho de código num slide sai daqui, e o teste dele passa
research/    sources.md: cada fato, com a fonte e o quanto foi conferido
design/      guide.md: cor, tipografia, página, peças e o padrão do caderno
themes/      o tema do Marp e as fontes embutidas
bin/         pré-visualizar, exportar e conferir
CLAUDE.md    as regras que o agente segue
```

## Comandos

```bash
bin/serve      # pré-visualizar no navegador (http://localhost:8080), com recarga
bin/build      # exportar os dois decks para HTML, PDF e PPTX em build/
bin/pngs       # um PNG por slide, para revisão visual
bin/compare    # acusar onde as duas línguas se separaram
bin/fonts      # regerar as fontes embutidas (só se a fonte mudar)
```

`serve` e `pngs` usam o português por padrão; para o inglês, `bin/serve en`. Os scripts chamam o `npx` com Node 24 e
`@marp-team/marp-cli@4.5.1` sob demanda, sem nada global, e o Google Chrome para exportar PDF e PPTX (ajuste o
`CHROME_PATH` se precisar).

Os testes do lab rodam com `npm install && npm test` em [`labs/web-typescript/`](labs/web-typescript/README.md).

## Como foi feito

- **Presentation as code,** com [Marp](https://marp.app): o Markdown vira HTML, PDF e PPTX. Inspirado no
  [tropicalruby-2026](https://github.com/akitaonrails/tropicalruby-2026), do Fábio Akita.
- **Com o Claude Code,** seguindo as regras do [`CLAUDE.md`](CLAUDE.md).
- **Slides, notas e caderno mudam juntos,** e as duas línguas também. O português é a fonte do deck e do caderno; o
  inglês é traduzido dele.
- **Nada é inventado:** um fato só entra num slide com uma linha em [`research/sources.md`](research/sources.md), e
  opinião é marcada como opinião, com o dono.
- **O caso real** do caderno é [um sistema real, contado de forma anônima](notebook/pt-BR/real-case.md).

## Estado

- [x] Atos 1 a 5, em português e inglês, com o caderno e o glossário
- [x] Lab `web-typescript`
- [ ] Adendo de embarcado, com o lab `embarcado-c` e os testes de um firmware real, o
  [`selective_pet_access`](https://github.com/JoaoBerlese/selective_pet_access) (ESP32-S3, C++)

## Licença

- **Código** (`labs/`, `bin/`, `themes/`): [MIT](LICENSE).
- **Textos e desenhos** (`slides/`, `notebook/`, `research/`, `design/` e os READMEs):
  [CC BY 4.0](LICENSE-CC-BY-4.0.txt). Pode usar e adaptar, com crédito a João Berlese e o link deste repositório.
- **Fontes embutidas** (`themes/fonts.css`): [Noto Sans](themes/licenses/NotoSans.txt), sob a SIL OFL 1.1, e
  [DejaVu Sans Mono](themes/licenses/DejaVuSansMono.txt), sob a licença Bitstream Vera.
- **Citações** pertencem aos seus autores, creditados junto de cada uma.

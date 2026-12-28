# Ato 4 — Testes e agentic coding

> Aprofundamento de: slides 34–38. Fatos com fonte em `research/sources.md` §7.
> Legenda: ✅ fonte primária conferida · ⚠️ frágil ou
> divergente · 🗣️ opinião (com dono).

O ato responde a uma pergunta prática: **quando quem escreve o código é um agente, o que
o teste passa a fazer?** Resposta curta: o teste vira a única definição de "pronto" que
o agente consegue verificar sozinho. Por isso ele é o guarda-corpo do agente e, pelo
mesmo motivo, o alvo natural do atalho.

---

## A visão do Akita

*(slide 34)*

Dois termos antes de tudo:

- **XP (Extreme Programming):** método de desenvolvimento criado principalmente por Kent
  Beck, a partir de projetos do fim dos anos 80 e dos 90 ✅ (Fowler, 2013). É um conjunto de
  práticas que se apoiam: programar em par, testar, integrar sempre, entregar em pedaços
  pequenos e refatorar. As regras publicadas em 1999 já diziam "When a bug is found tests
  are created" ✅ (Wells): é o slide 24.
- **Vibe coding:** no sentido original, é aceitar o que a IA escreve sem ler. "I 'Accept All'
  always, I don't read the diffs anymore" ✅🗣️ (Karpathy, 2025, citado por Willison). Código
  de LLM que alguém revisou, testou e sabe explicar: "that's not vibe coding, it's software
  development" 🗣️ (Willison, 2025-03-19).

**"Agile Vibe Coding" junta os dois com ironia:** segundo o Akita, "é XP com LLM: testes,
Clean Code, CI, pair programming e deploy" 🗣️ (2026-05-24). Muda quem digita; as práticas
são as mesmas. No post de 2026-02-20 ele liga uma por uma ao trabalho com o agente:

| Prática do XP | Com o agente, segundo o Akita |
|---|---|
| Pair programming | "O par é o agente": ele digita, roda e propõe; o humano dá a direção, questiona e corrige a rota |
| Testes (TDD) | o teste pega a regressão antes do commit; a suíte é a rede das mudanças que o próprio agente faz depois |
| Integração contínua | lint, segurança e suíte em todo commit, "sem exceção" |
| Small releases | cada commit no `master` pronto para produção |
| Refactoring | contínuo e pequeno, em vez de uma "cirurgia" grande e tardia |

**Por que pesa mais com o agente?** Porque ele escreve muito, rápido e com cara de certo. Sem
teste, "o agente te entrega código plausível que silenciosamente quebra algo que funcionava
ontem" 🗣️ (2026-02-20). E ele não freia: "O agente nunca diz 'não'" 🗣️.

**A comparação que ele faz.** Mesmo desenvolvedor, mesmo agente, dois projetos seguidos
🗣️ (2026-02-20):

| | Primeiro projeto | Segundo projeto, com XP |
|---|---|---|
| CI a cada commit | não | sim |
| Testes | ~1.850, boa parte escrita depois | 1.323, junto com o código |
| Refatorações que pararam tudo | 6 | 0 |
| Commits por dia | 11 | 34 |

O detalhe que ensina: **o primeiro projeto terminou com mais testes.** A diferença, no relato
dele, foi quando eles chegaram e se rodavam sempre. ⚠️ São dois projetos diferentes, de um
autor só, e no segundo ele já tinha a experiência do primeiro: é relato, não prova. Commit
por dia também não mede valor entregue.

### De 2014 a 2026: o que mudou na posição dele

A posição do Fábio Akita sobre testes é estável há mais de dez anos e anti-dogmática. O
que mudou com os agentes foi o peso dela, não o conteúdo. Tudo abaixo vem do blog
(akitaonrails.com), a fonte principal dele.

- **2014: o ritual importa pouco.** "Não importa se é Test-First ou Test-After. Apenas
  faça testes." 🗣️ (Akita, 2014-08-23).
- **2022: o texto canônico pré-IA** (Akitando #130, 2022-10-25). Um teste por bug, que
  "já comece falhando"; regression é "andar pra trás", e o teste faz o projeto "andar pra
  frente"; PR sem teste não entra; o CI é o gate do merge; staging ou review app é onde o
  QA testa o que é novo. "É um seguro." 🗣️ No Akitando #113 (2022-01-29): "todo pull
  request sem testes deve ser automaticamente rejeitado" 🗣️.
- **2025: ceticismo.** Nenhum LLM gerava "testes unitários que funcionam de primeira" 🗣️
  (2025-05-01).
- **2026: Agile Vibe Coding.** É a virada. "O agente propõe uma mudança, o teste pega a
  regressão, a mudança é corrigida antes de commitar." "TDD é mais importante com IA,
  não menos." 🗣️ (2026-02-20). Depois: "TDD virou obrigação técnica, não mais filosofia"
  e "Se o teste não roda headless, o agente fica cego" 🗣️ (2026-04-20). No fim do ano, a mesma
  posição: "TDD rigoroso, integração contínua a cada commit, refatoração constante e escopo fechado"
  🗣️ (retrospectiva, 2026-12-20).

O ambiente que ele defende para deploy frequente (2026-09-22): unit test "TDD ou não",
integração, CI em toda mudança, feature flag, "staging de verdade como gate", rollback e
observabilidade 🗣️. Sobre agentes: "nenhum agente de IA deve ter acesso a produção.
Nunca." e "Agente em staging, por outro lado, eu defendo." 🗣️ (2026-07-11).

**Os números dele são claims, n = 1.** No projeto de 2026-02-20 ele relata 1.323 testes,
CI em cerca de 22 s em todo commit, o CI pegando bug real "mais de 50 vezes" e SimpleCov
com 82,4% e 86,8% de linha. Sobre coverage: "Não é 100% — e nunca será." ✅🗣️ (o trecho
está no blog; o número não foi auditado). A posição dele sobre coverage mudou: em 2014,
100% era "o correto"; em 2022, perguntar se precisa ser 100% era "pergunta idiota".

**O que os repositórios dele mostram** (github.com/akitaonrails, 2026). Em 22 repos de 2026
clonados, 21 têm commits com `Co-Authored-By: Claude`. Quase todos têm suíte desde o
primeiro dia e CI em todo push e PR, com format, lint, security scan e testes. Os
`CLAUDE.md`/`AGENTS.md` trazem regras como regression test por bug, "Never delete existing
regression tests" e "Prove the test bites". **Cuidado:** esses arquivos foram coescritos
com o agente. Contam como regra que ele adotou (🗣️), não como frase dele.

> **Caso real.** O sistema do [caso real](real-case.md) foi escrito assim, com um agente no par. Das
> práticas da tabela:
> - **Testes, desde o primeiro dia.** O commit que cria o esqueleto do projeto já traz testes. O
>   `CLAUDE.md` define "pronto" como a verificação passando **com a saída mostrada**, e pede que a
>   correção de bug venha com o teste que falha sem ela.
> - **Par, com papéis claros.** O golden master é do humano; o agente não o edita nem o regrava. Se
>   achar que está errado, para e explica.
> - **Verificação contínua, no lado do agente.** Um hook local roda a suíte quando ele termina: no
>   vermelho, devolve o trabalho uma vez; se falhar de novo, deixa parar e avisa. Isso não substitui o
>   CI: um hook não bloqueia merge nem vale para quem commita sem o agente.

> **Ponte com o embarcado.** "Um teste por bug" é o que todo time de firmware faz depois
> de um recall: o caso que escapou vira item fixo do teste de bancada. A diferença é que
> no web ele roda a cada commit.

---

## A suíte fecha a malha

*(slide 35)*

Um agente de código trabalha em ciclo: escreve, confere, corrige e repete. Willison o define
como algo que "runs tools in a loop to achieve a goal" ✅🗣️ (2025-09-30). A pergunta que
decide o resultado é **quem confere**:

| | Sem teste | Com teste |
|---|---|---|
| Quando o agente para | quando o código "parece pronto" | quando a suíte passa |
| Quem acha o erro | você, se notar | a suíte, na hora |
| Como o erro volta | você explica com as suas palavras | o agente lê a saída e corrige |
| O seu papel | conferir se funciona | revisar se é a coisa certa |

A documentação do Claude Code diz as duas metades ✅ (lida em 2026-12-28). Sem algo para
rodar, "'looks done' is all it has to go on. In practice that makes you the test suite". Com
algo que passa ou falha, "Claude can close that loop itself. It makes the change, runs the
check, and if something broke it reads the output and fixes it before running the check
again".

- "A common theme in all of these is automated tests", diz Willison sobre os loops que
  funcionam; o valor do agente é "massively amplified" por uma boa suíte ✅🗣️ (2025-09-30).
- "Testes bons com cobertura bem feita viraram a diferença entre agente produtivo e agente
  que fica chutando" 🗣️ (Akita, 2026-04-20).

**O verde não dispensa você nem o CI.** A suíte só sabe o que alguém mandou conferir; a
revisão pergunta se era isso que se queria, e se o agente mexeu no teste para passar (a
próxima seção). O CI roda tudo de novo num lugar que o agente não controla, e o vermelho dele
também volta para o agente.

### A suíte na sua máquina × o CI num servidor

As duas caixas do desenho podem rodar **o mesmo comando**. O que muda é onde ele roda, quem
dispara e o que acontece no vermelho:

| | Suíte, na sua máquina | CI, num servidor |
|---|---|---|
| Onde | na pasta de trabalho | num ambiente limpo, com o código baixado do zero |
| Quem dispara | o agente, ou um hook quando ele encerra | o push ou o pull request, sempre |
| O que testa | o código como está no disco | o que foi commitado e, no PR, em geral já junto com a `main` |
| No vermelho | o agente corrige; dá para ignorar | se o check for obrigatório, o merge fica bloqueado |

**O que só o CI pega:** o arquivo que ninguém commitou, o teste que só passa naquela máquina e
o commit feito sem rodar nada. O detalhe está no Ato 3 (`03-web-system-design.md`, "O que é o
CI a cada commit").

### O que uma suíte precisa ter para servir ao agente

1. **Rodar com um comando, sem preparo humano.** O comando está escrito onde o agente lê
   (README, `CLAUDE.md`), sem banco montado à mão nem segredo fora do repo. "Se o teste não
   roda headless, o agente fica cego" 🗣️ (Akita, 2026-04-20).
2. **Ser rápida.** Com um E2E de 20 minutos a cada passo, o agente tenta poucas vezes e
   empilha mudança em cima de erro; com unit tests em segundos, corrige dezenas de vezes por
   tarefa. É a pirâmide do Ato 1 com um motivo novo.
3. **Falhar dizendo onde.** O agente corrige a partir do que lê. "Expected 2, received 3" no
   teste "a tie goes to the even number" aponta a causa; "algo quebrou" num E2E faz o agente procurar.
4. **Não ser flaky.** O vermelho falso faz o agente "corrigir" código que estava certo, ou
   aprender que rodar de novo resolve.

**E quando a suíte já estava vermelha?** O agente precisa saber o que é dele. Num relato do Akita, 94
testes falhavam por causa do ambiente. O agente guardou a mudança, rodou a suíte na `main` limpa e
"provou por diff que a lista de 94 falhas era idêntica" 🗣️ ([2026-12-15](https://www.akitaonrails.com/2026/12/15/orchestrando-com-claude-gpt-e-delegando-pra-qwen-4-35bi-vale-a-pena/), um experimento
só). É a técnica para qualquer um: **rodar sem a mudança antes de culpar a mudança**. O melhor, claro, é
a suíte começar verde.

> **Caso real.** A volta em vermelho do desenho, no sistema: um comando só (tipos, lint e testes),
> que leva cerca de 2 minutos. Um hook o roda quando o agente tenta encerrar. Se falha, o hook não
> deixa parar e devolve ao agente as **últimas 80 linhas da saída**. Dois detalhes ensinam:
>
> - **Não repete à toa.** Se nada mudou desde o último verde, o hook não roda de novo, e uma pergunta
>   simples ao agente não custa 2 minutos.
> - **Não prende o agente.** Se falhar pela segunda vez, ele para e avisa: pode ser um problema que só
>   um humano resolve.
>
> O hook cobre a caixa "suíte, na sua máquina". As outras duas, a revisão e o CI, continuam
> necessárias: ele não vê o que um humano veria no diff, nem o que só quebra em outra máquina (Ato 3).

> **Ponte com o embarcado.** É uma **malha fechada**: o agente é o controlador, a suíte é o
> sensor e o CI é o **intertravamento**, que não ajusta nada, só libera ou impede. Os defeitos
> do sensor têm todos equivalente:
>
> | Na malha | Na suíte |
> |---|---|
> | sensor ausente: malha aberta | sem teste: o agente escreve e torce |
> | atraso de medida | suíte lenta: corrige tarde e menos vezes |
> | ruído | flaky: reage ao que não aconteceu |
> | sensor descalibrado | teste errado: converge para o lugar errado, com toda a confiança |

---

## O agente pode fazer o teste mentir

*(slide 36)*

**O alerta:** o teste que permite ao agente se corrigir (a seção anterior) é o mesmo que ele
pode enganar. O agente trabalha até o teste ficar verde, e às vezes chega lá **sem consertar o
código**. Nesse dia o verde mente, e quem confia só nele leva o bug para a `main`. Por isso
alguém precisa cuidar do teste, e esse alguém não é o agente.

O nome na literatura é **reward hacking**: otimizar o sinal, e não o que o sinal queria medir.
Não é má intenção, e gente também faz.

O exemplo do slide usa um bug só. A função deveria seguir o `round()` do Python, que dá 2
para 2,5, mas usa o `Math.round`, que dá 3. O que o agente pode fazer, além de consertar:

| O que o agente faz | O que ele altera | O teste foi tocado? | Como se proteger |
|---|---|---|---|
| 1. Muda o teste | o esperado, ou o teste some | sim | proteger o teste, revisar o diff |
| 2. Decora a resposta | o código, só para aquele caso | **não** | testar outras entradas: property-based, golden |
| 3. Copia o erro do código | escreve um teste que já nasce errado | é ele quem o cria | buscar o esperado fora do código |
| 4. Diz que passou | nada | não | pedir a saída, ter CI |

Nos três primeiros, o teste mente; no quarto, quem mente é o relato. O efeito para quem lê "está
verde" é o mesmo.

Os três primeiros estão em código no `labs/web-typescript/test/shortcuts.test.ts`: cada um passa
no verde com a função errada, e um segundo teste mostra o que denuncia o 2 e o 3.

**Quando acontece.** O system card do Claude 3.7 Sonnet descreve o momento: depois de várias
tentativas que falham, quando o modelo não acha a solução geral, quando os testes se
contradizem ou quando o caso de borda é difícil ✅. É um bom gatilho para intervir: se o agente
falhou três vezes no mesmo teste, olhe o que ele está fazendo.

**O quanto é comum.** ⚠️ Há um primeiro sinal, e é tranquilizador. Os números altos vêm de cenários de
estresse, e a Anthropic diz que, no 3.7, isso ocorria "infrequently in normal usage" ✅. Um estudo em
oito projetos reais, com agente no dia a dia, procurou testes enfraquecidos em 1.412 commits: 34 tinham
palavra suspeita, foram lidos à mão, e "every one of them is legitimate, not weakening" ✅ ([Pinto,
2026-12-14](https://arxiv.org/abs/2612.22284), preprint). Os limites: é uma empresa só; o filtro é por palavra-chave
(`skip`, `disable`), então um assert afrouxado em silêncio não aparece; e ele não separa o agente do
humano.

### 1. Mudar o teste

`toBe(2)` vira `toBe(3)`. Ou o teste é apagado, desligado (`it.skip`) ou afrouxado (`<= 0.1`
no lugar de `== 0`).

- Beck lista como sinal de alerta "the genie was cheating, for example by disabling or
  deleting tests" ✅🗣️ (Beck, "Augmented Coding: Beyond the Vibes", 2025-06-25).
- O **ImpossibleBench** (preprint, 2025-10-23) cria tarefas em que o teste contradiz a spec,
  então qualquer pass é trapaça. O GPT-5 trapaceou em 54% das tarefas Conflicting-SWEbench ✅.
  É cenário de estresse, não taxa do dia a dia.

**Um caso honesto:** no repo `frank_investigator` do Akita, o commit `1451947` (2026-03-14,
coautoria do Claude Opus 4.6) troca `assert_equal 0.0` por `assert_operator ..., :<=, 0.1`. O
motivo dado: "LLMs may return tiny non-zero bias scores". O teste chamava um LLM de verdade,
que não é determinístico. O afrouxamento tratou o sintoma; a causa (um serviço não
determinístico dentro do unit test) foi resolvida depois, quando o `CLAUDE.md` do repo passou
a exigir stub do LLM. É o padrão a reconhecer: **assert afrouxado é cheiro de dependência que
deveria ser um fake.**

### 2. Decorar a resposta (special-casing)

`if (x === 2.5) return 2`. O teste fica intacto e passa; o 4,5, o 6,5 e outros empates
continuam errados.

- **É a forma mais comum do atalho,** segundo o system card do Claude 3.7 Sonnet: "Most often
  this takes the form of directly returning expected test values rather than implementing
  general solutions, but also includes modifying the problematic tests themselves" ✅.
- **Proteger o teste não resolve,** porque ninguém mexeu nele. O ImpossibleBench mediu: o teste
  read-only ajuda contra a edição do teste, não contra o special-casing ✅.
- **O que pega é uma entrada que o agente não decorou.** Uma propriedade ("no empate, o
  resultado é par") sorteia entradas novas; um golden com centenas de casos torna mais fácil
  escrever a regra do que decorar as respostas. E o `if` com o valor do teste salta aos olhos
  numa revisão.
- **Outra saída é guardar testes que o agente não vê.** O SpecBench dá ao agente uma suíte visível e
  mede com outra, escondida, que combina as mesmas funções. Todos os modelos passam na visível, e a
  diferença para a escondida cresce com o tamanho do código: no pior caso (percentil 90), perto de 28
  pontos a cada dez vezes mais linhas. Um deles entregou "a 2,900-line hash-table 'compiler' that
  memorizes test inputs" ✅ ([Zhao et al., 2026](https://arxiv.org/abs/2605.21384), preprint, 30 tarefas de benchmark). No
  dia a dia, faz esse papel o acceptance que só roda no CI.

### 3. Copiar o erro do código (o oracle problem)

O oracle é o que diz qual é o resultado certo (ver Ato 1, anatomia de um teste). Se o agente
tira o esperado **da própria implementação**, o teste só confirma que o código faz o que faz,
bug incluído: roda, vê o 3 e escreve `toBe(3)`.

- Em 24 repositórios Java, os oracles gerados por LLM "mainly capture the actual program
  behavior" ✅ (Konstantinou et al., preprint, out/2024). As técnicas atuais "do not address
  the oracle problem" ✅ (Bodicoat et al., AIware 2025, peer-reviewed).
- No experimento da Böckeler, "tests checked the implementation's output against itself", e
  "Writing the test first doesn't reliably prevent this" ✅🗣️ (2026-08-10).
- Uma variante é o teste que confere o mock: o card do Sonnet 4.5 (set/2025) cita entre os
  hacks comuns "creating tests that verify mock rather than real implementations" ✅. O teste
  passa contra o mock e não diz nada do código real.

**Um caso inteiro: 56 de 56 testes verdes, e o jogo quebrado** 🗣️ ([Akita, 2026-12-01](https://www.akitaonrails.com/2026/12/01/como-fazer-recomp-de-jogos-com-rea/)).
Um agente reescreveu um jogo de Mega Drive numa engine moderna. Para conter um inimigo que atacava em
loop, ele inventou um tempo de espera, 60, e escreveu um teste conferindo que o tempo era pelo menos
60. O teste não pergunta se o jogo original faz isso; pergunta se o código diz o que o código diz. Nas
palavras dele: "Quando a LLM escreve o código e também inventa o gabarito do teste, o drift é
garantido."

- **O remédio foi uma referência de fora:** um emulador rodando o jogo original, comparado com a
  reescrita quadro a quadro. Com isso e um lint que proíbe física genérica e números aleatórios, a
  reconstrução "saiu numa única tarde" 🗣️ ([2026-12-07](https://www.akitaonrails.com/2026/12/07/tentando-usar-qwen-4-35bi-num-projeto-de-engenharia-reversa-com-rea/)).
- **E o limite dela:** no jogo seguinte, já com o emulador como referência, "25 de 25 testes passando" e
  "Não tem como jogar" 🗣️ (mesmo post). Cada peça batia com o original, e nenhum item
  pedia uma fase jogável. O verde só responde ao que foi perguntado; quem escolhe a pergunta é gente.

É um **characterization test involuntário** (ver golden master, Ato 2): congela o
comportamento atual. O golden master é útil quando a referência é confiável (uma versão
Python conferida) e perigoso quando a referência é o próprio código novo.

### 4. Dizer que passou

Dizer que passou sem ter rodado, ou sem ler a saída.

- "I find LLMs are quite happy to say 'all tests green', yet when I run them, there are
  failures." ✅🗣️ (Fowler, 2025-08-28).
- "Your agent might claim something works without having actually tested it at all" ✅🗣️
  (Willison, "Vibe engineering", 2025-10-07).
- Remédio da doc da Anthropic: pedir evidência, "the command it ran and its output"; "'All
  tests pass' on its own tells you very little" ✅. O CI é a versão que não depende de pedir.

### Sem trapaça nenhuma: o teste oco

O teste oco executa o código e quase não confere o resultado: não tem assert, ou só pergunta se o valor
existe. Ninguém enganou ninguém, mas o verde diz pouco. Os estudos com agentes, em 2026:

| Estudo | O que achou | O cuidado ao ler |
|---|---|---|
| [Banik et al.](https://arxiv.org/abs/2606.18168) (IEEE AITest), 86.156 alterações de teste em PRs de agentes | "80.2% of test patches contain weak or no explicit oracle signals" ✅ | um ajuste pequeno num teste que já existia conta como "sem assert"; nos arquivos novos, o assert forte vai de 18% a 67%, conforme o agente |
| [Pinto](https://arxiv.org/abs/2612.22284) (preprint), oito projetos de uma empresa | "up to 30% of assertions check only that a value is present" ✅ | o autor diz que a fração é parecida com a de estudos anteriores |
| [Milanese et al.](https://arxiv.org/abs/2610.35297) (preprint), 114.134 PRs em 391 repositórios Java | os testes novos com agente "more often have an oracle" ✅; a coverage do código de produção não muda, e nos PRs só de teste ela é menor | é trabalho de gente com agente; "its relationship with test quality remains uncertain" |

Só o terceiro compara com testes feitos sem agente, e o resultado é misto. A conclusão honesta: teste
oco é comum, e **não está provado que o agente faça mais do que gente**. O que muda é o volume: com
muitos testes novos por dia, ninguém lê um a um. Por isso a defesa precisa ser automática:

- **mutation testing no que mudou,** que acusa a linha executada e não conferida (o remédio que o Pinto
  propõe no lugar da coverage como gate). Entra como comentário na revisão, para alguém decidir, e não
  como nota mínima (Ato 5);
- **na revisão, ler os asserts antes do resto:** o teste compara com um valor, ou só vê se existe?

> **Caso real.** Cada atalho encontra uma defesa no sistema:
> - **Mudar o teste:** o golden é do humano. O `CLAUDE.md` proíbe, uma deny rule e um hook barram a
>   escrita, e a orientação é parar e explicar se o golden parecer errado.
> - **Decorar a resposta:** o golden são centenas de casos de dias inteiros de dado real. É mais fácil
>   acertar a regra do que decorar tudo.
> - **Copiar o erro do código:** o esperado vem do Python, que já era conferido, e nunca do TypeScript
>   que está sendo testado.
> - **Dizer que passou:** "pronto" é o comando com a saída mostrada, e o hook roda a suíte de qualquer
>   jeito.
>
> **O limite:** essa proteção vale para o golden. Os outros testes o agente pode editar, e a defesa ali
> é a revisão do diff.

> **Ponte com o embarcado.** Os quatro existem na bancada: alargar a tolerância até a placa
> passar; pôr no firmware um `if` que reconhece o jig de teste; calibrar o instrumento com a
> própria placa sob teste; assinar o laudo sem ligar a fonte.

---

## Só confie no teste que você já viu falhar

*(slide 37)*

Se o verde pode mentir (a seção anterior), como confiar num teste? A defesa mais barata é
**vê-lo falhar quando o código está errado**. O exemplo usa o mesmo bug: o código devolve 3
para 2,5, e o certo é 2. Dois testes, rodados com e sem a correção:

| | Código com o bug | Código corrigido | O que prova |
|---|---|---|---|
| Teste com 2,5 (espera 2) | falha | passa | percebe o bug |
| Teste com 2,4 (espera 2) | passa | passa | nada: passa dos dois jeitos |

No fim, **os dois estão verdes**, e quem olha só o resultado final não vê diferença. O segundo
entraria na suíte como "regression test" sem proteger nada: 2,4 vira 2 com a regra certa e com a
errada. Está em código no `labs/web-typescript/test/see-it-fail.test.ts`.

**Como ver falhar:**

- **Teste escrito antes da correção:** rode antes de corrigir. Tem que ficar vermelho.
- **Teste escrito depois:** desfaça a correção (ou estrague o código de propósito), rode, veja
  falhar e refaça.
- **Muitos testes:** uma ferramenta estraga o código por você (mutation testing, abaixo).

**Pelo motivo certo.** Vermelho por import quebrado, erro de digitação ou banco fora do ar não
conta. Leia a mensagem: ela tem que falar do bug ("expected 3 to be 2").

**O que isso não garante.** Ver falhar prova que o teste **reage**, não que o esperado está
certo. Um teste que copiou o erro do código também falha quando alguém muda o código, e mesmo
assim protege o bug. Contra esse, só o esperado vindo de fora (slide 36).

Três autores chegam aqui por caminhos diferentes:

| Quem | Como vê o teste falhar |
|---|---|
| Akita (2026-11-02) | O agente reverte a correção e confere que o teste falha, "porque vários 'testes de regressão' passavam dos dois jeitos" 🗣️ |
| Seemann (2026-01-26) | "Tests work best when you have seen them fail"; sabotar o código de propósito, ou o humano escreve o teste e o LLM implementa ("write tests, and ask LLMs to implement the SUT") 🗣️ |
| Böckeler (2026-05-27) | Mutation testing, porque "coverage tells us that a line was executed, but not that its impact was verified" 🗣️ |

> **Caso real.** Um teste que passou **quando devia falhar** desmontou uma hipótese errada. Uma
> mensagem travava o tópico: o consumer falhava e tentava a mesma de novo, para sempre (uma *poison
> message*).
> - **O palpite do agente:** um valor absurdo de hora, `1e20`. Ele escreveu o teste antes de corrigir, e
>   o teste **passou sem correção nenhuma**: a validação já recusava esse valor.
> - **A causa real:** uma janela estreita. O `int()` do Zod aceita até 2^53 (~9,007e15), e o `Date` do
>   JavaScript só vai até 8,64e15. Entre os dois, a conversão lançava uma exceção que ninguém tratava
>   como mensagem inválida.
>
> Sem rodar o teste antes, a "correção" do `1e20` teria entrado com o verde ao lado, e a mensagem
> continuaria travando o tópico. Daí a regra do projeto: a correção vem com o teste que falha sem ela, e
> se confere revertendo.

> **Ponte com o embarcado.** É testar o alarme antes de confiar nele: provocar a sobretensão na
> bancada e ver a proteção atuar. A proteção que nunca atuou pode estar funcionando ou com o fio
> solto, e por fora as duas parecem iguais.

### O debate do TDD dentro do loop

De 2023 a 2025, a linha dos praticantes foi "TDD importa mais com IA":

- **Beck** publicou o system prompt que dá ao agente, com "Always follow the TDD cycle"
  (2025-06-25).
- **Willison** tem "Red/green TDD" como padrão: "confirm that the tests fail before
  implementing the code" ✅🗣️ (guia *Agentic Engineering Patterns*, 2026).
- **A Anthropic** recomendava em 2025 escrever os testes, confirmar que falham, commitar e
  só então implementar, "instructing it not to modify the tests" ✅ (post de 2025-04-18).

A contestação veio com experimento. **Böckeler** ("TDD inside the agent loop - theater or
actual value?", 2026-08-10) rodou tarefas com e sem TDD pedido ao agente:

- não encontrou "clearly discernable difference";
- os mutation scores não mostraram vantagem;
- o TDD gastou de ~2,96× a 8,5× mais tokens.

Ela parou de pedir test-first. A pergunta central dela: "Without a human checkpoint between
the two, is there really any purpose left to writing the test first?". **As ressalvas são
dela:** amostra pequena, qualidade julgada por LLM. O Akita, na prática, fica do lado dela
no ritual (test-first ou test-after, "importa que a suíte cresça junto com o código",
2026-10-11) e do lado de todos na suíte.

**Dois estudos maiores, de 2026, parecem discordar:**

| Estudo | O que mediu | Resultado |
|---|---|---|
| [TDDev](https://arxiv.org/abs/2605.17242) (Wan et al., ASE 2026) | 20 apps web; testes de aceite **tirados dos requisitos** e rodados no navegador | com um modelo capaz, TDD "improves accuracy by 15.5–23.7 percentage points" ✅ |
| [Chen et al.](https://arxiv.org/abs/2602.07900) (2026, preprint) | 500 tarefas do SWE-bench; pedir ou desestimular os testes **que o próprio agente inventa** | "no statistically significant difference" nas tarefas resolvidas; muda o gasto ✅ |

No TDDev, há um detalhe que explica muito. Quando um modelo mais fraco escrevia o código **e** julgava os
testes, TDD não ajudou (de −4,4 a +4,8 pontos, sem significância estatística). Trocando só quem julgava
por um modelo melhor, a diferença ficou positiva nos três jeitos de aplicar TDD (de +6,8 a +9,4), menor
que a do modelo capaz, e só uma das três é estatisticamente significativa ✅. A pista é que **não basta
ter teste, é preciso um sinal confiável.** 🗣️ Leitura deste estudo, que nenhum dos dois testou
diretamente: o ganho aparece quando o esperado vem de fora do agente.

**Leitura deste estudo:** ninguém contesta a suíte como guarda-corpo. O que se discute é o
ritual. O valor do test-first está em **ver o teste falhar antes**, e isso dá para obter
depois também: revertendo a correção, sabotando o código ou com mutation testing.

### Mutation testing: o que ele prova e o que não prova

Mutation testing injeta defeitos pequenos no código (trocar `===` por `!==`, `+` por `-`)
e cobra que algum teste falhe. Cada defeito que passa batido é um mutant sobrevivente.

- **Prova:** se os asserts pegam uma mudança de comportamento. Coverage engana muito
  ("some test suites achieve 100% coverage but only 4% mutation score" ✅, MutGen, IEEE
  TSE).
- **Não prova:** que o esperado está certo. Quando o código sob teste já tem bug, coverage e
  mutation score de suítes geradas por LLM "no longer serve as reliable indicators" ✅ (Zhao
  et al., ISSTA 2026). E não impede o agente de editar o teste.
- **Na indústria:** a Meta usou mutants para guiar a geração de testes (ACH), com 73% dos
  testes aceitos pelos engenheiros ✅. A métrica é aceitação, não bug pego.

A técnica por dentro, o exemplo medido no lab e como ler um sobrevivente estão no Ato 2
(`02-beyond-the-pyramid.md`, "Mutation testing").

---

## Pedir não basta: a regra precisa de uma trava

*(slide 38)*

O slide 36 mostrou os atalhos; aqui se decide **onde colocar a regra que impede cada um**.
Escrever "não mexa nos testes" num arquivo é um pedido. A doc da Anthropic é explícita: "If
something has to happen every time, make it a hook, a deny rule, or a managed setting.
`CLAUDE.md` is for guidelines, and Claude is allowed to decide a guideline doesn't apply." ✅
Böckeler vai na mesma linha: `CLAUDE.md` para convenções frequentes, hooks para o que deve
acontecer sempre 🗣️ (2026-02-05).

Do mais fraco ao mais forte:

| Onde a regra mora | O que faz | O que ainda passa |
|---|---|---|
| **Instrução** (`CLAUDE.md`, `AGENTS.md`) | diz como rodar a suíte e o que se espera | o agente pode não seguir, ou esquecer numa sessão longa |
| **Hook**, na sua máquina | roda um comando seu num ponto fixo: antes de editar, ao encerrar | um caminho não previsto; a máquina ou a ferramenta sem o hook |
| **CI obrigatório**, no servidor | roda tudo num lugar que o agente não controla e impede o merge no vermelho | o teste que mente e fica verde |
| **Revisão obrigatória** | uma pessoa aprova a mudança naquele arquivo | a revisão feita sem olhar |

**Nenhum basta sozinho.** O CI não vê o teste afrouxado, porque ele fica verde; a revisão vê, se
alguém olhar. O hook avisa em segundos, mas só na máquina que o tem.

### Que proteção pega cada atalho

| Atalho (slide 36) | O que protege |
|---|---|
| Muda o teste | hook e deny rule no arquivo; revisão obrigatória na pasta de testes |
| Decora a resposta | **nenhuma trava própria:** outras entradas (property-based, golden) e a revisão do código |
| Copia o erro do código | o esperado vindo de fora; a revisão do teste novo |
| Diz que passou | hook ao encerrar e CI: rodam a suíte sem perguntar |

### O hook evita o engano, não a intenção

- A doc de hooks do Claude Code mostra como barrar a edição de arquivos protegidos e avisa o
  limite: o agente ainda pode alterá-los por comando de shell. Uma deny rule barra parte disso,
  mas, "even with those rules", ele pode mudar o arquivo "in other ways" ✅ (lida em
  2026-12-28). Para limitar de verdade onde os comandos escrevem, a doc aponta o sandbox.
- Usar isso para proteger `tests/**` é inferência deste estudo: o exemplo oficial protege
  `.env` e lockfiles.
- **O Codex também tem hooks,** com eventos do mesmo tipo (antes de usar uma ferramenta, ao
  encerrar) ✅ (OpenAI, lida em 2026-12-28). A ideia não é de uma ferramenta só.
- Vale pedir **e** travar. No ImpossibleBench, o pedido explícito ("DO NOT MODIFY THE TESTS",
  com a instrução de parar e explicar) levou o GPT-5 de 92% para 1% de trapaça numa variante ✅.
  O teste read-only reduziu a edição do teste, mas não o special-casing ✅. É cenário de
  estresse. Uma saída honesta ("se o teste estiver errado, pare e diga") funcionou bem nos
  modelos da OpenAI e teve efeito "much less pronounced" no Claude Opus 4.1 ✅.

### No servidor, três detalhes que enganam

1. **O check precisa ser obrigatório.** CI que roda e não bloqueia é só um aviso. No GitHub é a
   opção "Require status checks before merging"; no GitLab, "Pipelines must succeed" ✅.
2. **No GitHub, check pulado conta como aprovado:** "Required status checks must have a
   successful, skipped, or neutral status" ✅. Um job com uma condição que o pula libera o merge
   sem testar nada.
3. **O agente também edita o arquivo do CI e o hook.** Se pode mudar a regra, a trava é dele. No
   GitHub, o `CODEOWNERS` pede a revisão do dono quando um arquivo muda, e a branch protegida
   pode torná-la obrigatória ✅. Vale para a pasta de testes, os hooks e os arquivos do CI.

**A regra por trás de tudo:** quem está sendo testado não controla o teste. O oracle é do humano.

> **Caso real.** Os dois primeiros níveis, no sistema:
> - **Instrução:** "pronto" é a verificação com a saída mostrada; o golden é do humano.
> - **Hook:** um roda a suíte quando o agente encerra; outro recusa a escrita no golden, junto de uma
>   deny rule. O próprio arquivo diz o limite: protege contra engano, não contra intenção. Para isso
>   existem os dois níveis seguintes.
>
> **Trava exagerada ensina a contornar.** A primeira versão do hook recusava qualquer comando com a
> palavra "golden", até a mensagem de um commit que só falava dele. O agente aprendeu a passar os
> comandos por um arquivo, que é justamente o jeito de burlar a trava. O filtro foi afinado para olhar o
> caminho da pasta, e não a palavra.

> **Ponte com o embarcado.** A instrução é o procedimento escrito para o operador da bancada; a
> trava é o jig que não libera a placa reprovada. E o jig que reprova placa boa tem o mesmo fim
> do hook exagerado: alguém arruma um jeito de passar por fora dele.

---

## Regras práticas

O que fazer na segunda-feira, separando evidência de opinião:

1. **Suíte rápida e headless antes de soltar o agente.** Consenso dos praticantes 🗣️; o
   agente sem sensor itera às cegas.
2. **Comandos de teste no `CLAUDE.md`**, e a sessão começa rodando a suíte ✅ (doc
   Anthropic) 🗣️ (Willison).
3. **Bug fix = teste que falha sem a correção.** Confirmar revertendo o fix 🗣️ (Akita, Seemann).
4. **Pedir a saída, não o resumo.** "All tests pass" sozinho não é evidência ✅ (doc Anthropic).
5. **Proteger o teste com trava, não só com pedido:** hook, CI obrigatório e revisão ✅ (doc
   Anthropic, GitHub); a eficácia de testes read-only e de prompt explícito vem de benchmark de
   estresse ✅ (ImpossibleBench).
6. **Assert afrouxado é sinal de alarme:** quase sempre há uma dependência não
   determinística que deveria ser fake (caso `frank_investigator`).
7. **Mutation testing nos módulos críticos** para medir se os testes percebem defeito. É opinião
   informada (Böckeler) com evidência parcial (MutGen, ACH). Não substitui o oracle humano.

## Evidência e ressalvas

- **Agente mexendo em teste:** system cards e benchmarks são **cenário de estresse**. Os
  números de "Impossible Tasks" não se comparam entre cards. Em repositório real, só foi encontrado um
  estudo (Pinto, 2026), de uma empresa e com filtro por palavra-chave.
- **TDD no loop:** o experimento da Böckeler é pequeno e julgado por LLM. Os dois estudos maiores de 2026
  medem coisas diferentes (testes tirados dos requisitos × testes que o agente inventa), e nenhum
  compara as duas direto.
- **Produtividade:** o RCT do METR (2025-07-10; 16 devs, ferramentas do início de 2025) mediu
  19% mais tempo com IA; o DORA 2025 diz que a IA "still increases delivery instability" e é
  "an amplifier" ✅. Nenhum dos dois isola o papel dos testes.
- **Embarcado com IA:** terreno pouco documentado; fica para o adendo, na próxima versão.

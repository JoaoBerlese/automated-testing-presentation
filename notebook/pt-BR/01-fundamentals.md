# Ato 1 — Fundamentos

> Aprofundamento de: slides 4–14. Fatos com fonte em `research/sources.md` §1–2, com a
> data de cada conferência. Legenda: ✅ fonte primária conferida · 📚 livro com autor e ano conferidos, não lido ·
> ⚠️ frágil ou divergente · 🗣️ opinião (com dono).

O ato monta o vocabulário que o resto do deck usa: por que automatizar, como classificar
um teste, o que tem dentro de um teste, os dublês, o cruzamento de nível e tamanho, a
pirâmide e as formas alternativas, e as duas armadilhas de métrica (coverage e flaky).

---

## Todo time já testa

*(slide 4)*

Quase todo time já testa, mesmo sem chamar assim. O que já se faz tem nome na
literatura:

| O que já se faz | Nome |
|---|---|
| Repetir o mesmo roteiro antes da release | regression manual |
| Conferir o essencial depois do deploy | smoke test |
| O bug que voltou vira item fixo do roteiro | regression test |
| Usar sem roteiro, procurando o estranho | exploratory testing |
| O cliente valida antes de aceitar | acceptance testing (UAT é uma das formas, segundo o ISTQB ✅) |

"Alguém clica em tudo antes da release" costuma juntar duas coisas que a literatura
separa. Clicar **seguindo um roteiro** é regression manual: repetir o que já se sabe que
deve funcionar. Clicar **sem roteiro**, aprendendo sobre o produto enquanto testa e
decidindo o próximo passo pelo que acabou de ver, é **exploratory testing**. O primeiro
automatiza bem; o segundo não, porque o valor dele está em quem pensa enquanto testa (volta
no slide 25).

O que muda com automação é a **frequência**: o roteiro deixa de rodar a cada release e
passa a rodar a cada commit (o smoke, a cada deploy). O teste manual não some. O exploratory
continua; o repetitivo é que vira código.

> **Caso real.** No sistema do [caso real](real-case.md), a regra de negócio foi traduzida de
> Python para TypeScript, e a saída da tradução era comparada com a do Python, já validado à
> mão sobre dias reais. No começo, essa comparação foi registrada como "não é teste de
> software": seria só a garantia de que a regra não mudou no caminho. Semanas depois a decisão
> foi revista, e a comparação ganhou o nome que a literatura dá a ela: **golden master** (slide
> 19). Hoje é a maior parte da suíte. É a tese do slide em miniatura: já se testava, só não se
> chamava de teste.

> **Ponte com o embarcado.** A bancada com o produto real é integration/HIL, o teste de
> fábrica é end-of-line e a certificação é conformance test. Essa versão fica
> para o adendo, na próxima versão.

---

## Por que automatizar

*(slide 5)*

O argumento forte é o **feedback loop**. Um unit test que roda segundos depois da mudança
aponta a causa: só uma coisa mudou. Um bug que o cliente acha semanas depois chega com
centenas de mudanças no meio, e achar a causa vira arqueologia.

| Onde o defeito aparece | Quando | Quem acha |
|---|---|---|
| Editor | segundos | unit test |
| CI | minutos | a suíte no pipeline |
| QA da release | dias | um humano |
| Produção | semanas | o cliente |

No desenho do slide, cada bolinha é uma mudança que entrou desde o último teste, e a
vermelha é a que quebrou. As quantidades são ilustrativas; a lição é que o atraso multiplica
os suspeitos.

**O número famoso é frágil.** "Um defeito custa 10× a 100× mais em produção" é atribuído a
Boehm (*Software Engineering Economics*, 1981 📚), mas Laurent Bossavit dedica um capítulo
inteiro a mostrar que os dados originais são fracos e mal citados ("The cost of defects:
an illustrated history", *The Leprechauns of Software Engineering*, cap. 10 ✅). Use a
**direção** (mais tarde é mais caro e mais difícil de diagnosticar), não o número.

> **Caso real.** Os dois primeiros cartões têm número: os testes unitários, de módulo e de
> integração somam uns 10 s, e o golden master (centenas de casos sobre dias inteiros de dado
> real) leva mais de um minuto e meio. O teste mais valioso é também o mais lento, e isso pesa
> quando o loop roda dezenas de vezes por tarefa, como com um agente (slide 35).

> **Ponte com o embarcado.** O mesmo bug custa segundos no teste do host, uma tarde na
> bancada com o osciloscópio, e um recall ou uma campanha de OTA depois de milhares de
> placas no campo. A intuição do "100×" vem daí, mesmo sem o número ter base.

---

## Os três eixos: nível, tipo e visão

*(slide 6)*

Muita confusão vem de listar tudo numa coluna só ("unit, regression, load, E2E, smoke").
São eixos independentes; um mesmo teste tem um valor em cada um.

| Eixo | Pergunta | Valores (ISTQB v4.0.1 ✅) |
|---|---|---|
| **Nível** (test level) | Quanto do sistema está sendo testado? | component (unit), component integration, system, system integration, acceptance |
| **Tipo** (test type) | O que está sendo verificado? | functional ("what" o sistema faz) × non-functional ("how well the system behaves") |
| **Visão** | O teste enxerga o código? | white box (estrutura) × black box (especificação) |

O slide marca dois testes nas mesmas réguas: o **unit test que cobre cada `if` de uma função** é
component, functional e white box; o **teste de carga na API** é system, non-functional
(performance) e black box. Nenhum dos três valores de um diz nada sobre os do outro.

**Unit test não é sinônimo de white box.** A visão depende de onde saem os casos. Quem lê o código e
escreve um caso para cada `if` faz white box; quem tira os casos da documentação, sem olhar o código,
faz black box, mesmo que a unidade seja uma função. É o que acontece no slide 7: o esperado vem da
documentação do `round` do Python. Na prática, a mesma suíte mistura os dois.

**Nuance do ISTQB.** No syllabus v4.0.1 (2024), black-box e white-box aparecem entre os
quatro **tipos** de teste, ao lado de functional e non-functional; também são famílias de
técnicas (cap. 4), e por isso outros materiais chamam este eixo de "técnica". Separar a
"visão" num eixo próprio, com esse nome, é escolha didática deste estudo. O
ISTQB trata à parte o confirmation testing (o defeito foi mesmo corrigido?) e o
regression testing (a mudança quebrou outra coisa?) ✅.

> **Caso real: a suíte nos três eixos.** A documentação de testes do sistema ordenava as
> camadas pelo **risco** que cada uma pega (golden, armadilhas da tradução, contrato,
> integração), e os nomes pareciam **níveis**. Classificar pelo escopo mostrou dois rótulos que
> não batiam: a camada "contrato" é, no nível, teste de módulo do lado de quem consome, sobre
> amostras congeladas; e um teste guardado entre os de integração usa um banco falso, logo é
> unitário. É o erro que este slide descreve: risco e nível são perguntas diferentes. Nos três
> eixos:
>
> | Família (exemplo) | Nível | Tipo | Visão |
> |---|---|---|---|
> | Unitário (a paridade com o Python) | component | functional | white box: os casos saem das armadilhas da implementação (o `round`, o fuso) |
> | Módulo (o handler de mensagens) | component integration (ISTQB); sociable unit (Fowler) | functional | black box: a mensagem entra, a chamada sai |
> | Integração (a trava no banco) | component integration, contra o Postgres real | functional e non-functional (a recuperação quando a conexão cai) | white box: o teste sabe da trava e do evento do driver |
> | Golden (a regra de negócio) | component: a regra inteira, sem I/O | functional | black box: o esperado vem de fora, do Python |
>
> O "módulo" é o segundo degrau da régua do slide, **component integration**: as peças de um
> serviço juntas, com o dublê só na fronteira de fora (a interface da api, trocada por
> `jest.fn()`). O Fowler chama o mesmo teste de **sociable unit test**: usa os colaboradores
> reais e só troca o que é "awkward" ✅. Para o Google, é **small**: um processo, sem rede ✅. Os
> três vocabulários voltam no slide 9.

## Verification × validation

*(slide 6, nas notas)*

Pelo ISTQB ✅:

- **Verification:** "checking whether the system meets specified requirements". O sistema
  faz o que a especificação diz?
- **Validation:** "checking whether the system meets users' and other stakeholders' needs
  in its operational environment". A especificação era a coisa certa?

Acceptance testing é o nível que "focuses on validation" ✅. Um sistema pode passar em
toda a verificação e ainda falhar na validação: é a "absence-of-defects fallacy" do
syllabus.

---

## Anatomia de um teste

*(slide 7)*

Bill Wake deu nome ao padrão em 2011: **3A, arrange, act, assert** ✅.

- **Arrange:** "Set up the object to be tested", com os colaboradores, que podem ser test
  doubles.
- **Act:** "Act on the object".
- **Assert:** "Make claims about the object, its collaborators, its parameters".

O exemplo do slide é real e roda: `labs/web-typescript/test/anatomy.test.ts`.

```ts
it("a tie goes to the even number", () => {
  // Arrange: a entrada no empate exato
  const input = 2.5;
  // Act: chama a unidade sob teste
  const result = roundLikePython(input);
  // Assert: compara com o oracle (o round do Python dá 2)
  expect(result).toBe(2);
});
```

**O oracle.** O assert compara o resultado com um valor esperado. Quem diz qual é o valor
esperado é o **test oracle**. O "test oracle problem" é "the challenge of distinguishing
the corresponding desired, correct behaviour from potentially incorrect behavior" ✅ (Barr
et al., IEEE TSE, 2015). No exemplo, o oracle é a regra do Python (`round(2.5) == 2`), que
vem de fora do código testado. Se o esperado saísse da própria implementação ("roda e
copia o que deu"), o teste só confirmaria o que o código já faz, bug incluído.

> **Caso real: de onde vem o esperado, nível a nível.** O código testado é o mesmo da produção
> em todos os níveis: o arquivo de teste importa o arquivo de `src/`. O que muda é o que o teste
> entrega ao código e de onde vem o oracle:
>
> | Nível (exemplo) | O que o teste entrega | De onde vem o esperado |
> |---|---|---|
> | Unitário (a paridade com o Python) | valores, a uma função pura | escrito à mão, conferido no Python |
> | Módulo (o handler de mensagens) | as peças reais, com a api de fora trocada por `jest.fn()` | as chamadas gravadas pelo spy, a partir de mensagens reais |
> | Integração (a trava no banco) | um pool real contra o Postgres local, com a conexão derrubada no meio | o comportamento do sistema real (a trava, o evento do driver) |
> | Golden (a regra de negócio) | dias inteiros de dado real | gravado por outro programa, o Python |
>
> A lição: os testes mais confiáveis são os que têm o esperado vindo **de fora do código**: o
> Python impresso, a mensagem real, o bug reproduzido. O mutation testing mede se o teste reage
> a uma mudança, não se o esperado está certo (slide 20).

> **Ponte com o embarcado.** O oracle do firmware é o datasheet, a norma ou o instrumento
> de referência: o multímetro calibrado, o analisador de protocolo. Nunca a leitura que o
> próprio firmware faz de si mesmo, pelo mesmo motivo do parágrafo acima.

> **Semente para o Ato 4 (slide 36).** Com agente gerando testes, o oracle problem vira o
> risco central: o teste que espelha o código
> (`notebook/pt-BR/04-agentic-coding.md#o-agente-pode-fazer-o-teste-mentir`).

---

## Test doubles

*(slide 8)*

O termo é de Gerard Meszaros (*xUnit Test Patterns*, 2007 📚), a partir do dublê de cinema:
o dublê fica no lugar de uma **dependência** do código testado (o banco, a API, o e-mail),
que a literatura de orientação a objetos chama de *collaborator* (é a palavra do 3A do
Bill Wake: "its collaborators" ✅).
Fowler resume os cinco tipos ✅ ("Mocks Aren't Stubs", 2007-01-02):

| Double | Definição (Fowler, resumindo Meszaros) |
|---|---|
| **Dummy** | "passed around but never actually used"; só preenche parâmetro |
| **Fake** | "actually have working implementations, but usually take some shortcut" (ex.: banco em memória) |
| **Stub** | "provide canned answers to calls made during the test" |
| **Spy** | "stubs that also record some information based on how they were called" |
| **Mock** | "pre-programmed with expectations which form a specification of the calls they are expected to receive" |

Só o mock faz **verificação de comportamento** (quais chamadas aconteceram); os outros
permitem **verificação de estado** (qual foi o resultado). Excesso de mock acopla o teste
à implementação: refatorar quebra o teste sem haver bug. É também a raiz do "Mocka tudo e
você tem 100% de coverage e zero de confiança" 🗣️ (Akita, 2026-02-20).

> **Ponte com o embarcado.** O fake de HAL do Grenning é um fake; um registrador simulado
> que sempre devolve o mesmo valor é um stub.

### Spy × mock: a mesma gravação, outro dono da expectativa

Spy e mock gravam as chamadas. A diferença é **quem guarda a expectativa e quando ela é
conferida**:

- **Spy:** o dublê só grava. Depois do act, **o teste** pergunta: "foi chamado? com o
  quê? quantas vezes?". A expectativa mora no assert, como em qualquer teste.
- **Mock:** a expectativa é programada **no dublê, antes do act**. Ele mesmo confere: uma
  chamada inesperada falha na hora, e uma chamada que faltou falha no `verify()` do fim.

```ts
// spy (Vitest): grava; o teste confere depois
const cobrar = vi.fn();
new Checkout({ cobrar }).finalizar(pedido);
expect(cobrar).toHaveBeenCalledOnce();
expect(cobrar).toHaveBeenCalledWith(100);

// mock estrito (estilo Sinon): a expectativa vem antes, o dublê confere
const mock = sinon.mock(pagamento);
mock.expects("cobrar").once().withArgs(100);
new Checkout(pagamento).finalizar(pedido);
mock.verify();
```

*(Ilustração, não roda em `labs/`.)* No resultado, os dois provam o mesmo. A diferença é de
estilo, e é sobre ele o título do Fowler: "only mocks insist upon behavior verification",
enquanto os outros dublês "usually do, use state verification" ✅. Daí os dois estilos de
TDD do mesmo artigo: o **classical** usa o objeto real "if possible and a double if it's
awkward", e o **mockist** usa mock "for any object with interesting behavior" ✅. O preço
do mockist: "Mockist tests are thus more coupled to the implementation of a method", e esse
acoplamento "interferes with refactoring" ✅.

**Quando conferir chamadas é o certo.** Quando a chamada **é** o resultado: o código existe
para mandar algo para fora (postar na API, publicar o evento, enviar o e-mail). Aí não
há estado para olhar, e conferir a chamada, com spy ou mock, é verificar o comportamento
que importa. **Quando atrapalha:** quando a chamada é detalhe interno (salvar antes de
invalidar o cache, a ordem entre dois métodos privados). O teste trava a implementação, e
refatorar quebra o teste sem bug nenhum.

**O nome nas ferramentas engana.** O `jest.fn()` e o `vi.fn()` se chamam "mock", mas são
stub + spy: a própria doc do Jest diz "Mock functions are also known as 'spies'" ✅. A
resposta pronta (`mockResolvedValue`) é o lado stub; o `toHaveBeenCalledWith` depois do act
é o lado spy. O mock estrito, com a expectativa antes, existe (Sinon, `jest-mock-extended`
com `calledWith` estrito), mas é raro no código JS.

> **Caso real: fixture entra, spy grava o que saiu.** No teste de módulo do handler de
> mensagens:
>
> - **Arrange:** mensagens reais do Kafka, amostradas e congeladas num JSON, são a **fixture**: a
>   entrada do teste, uma por caso de que a regra depende (a mensagem normal, a que traz um campo
>   inválido, a que vem sem um campo opcional). A api de fora é um objeto com
>   `jest.fn().mockResolvedValue(undefined)`: **stub** (responde "ok") e **spy** (grava).
> - **Act:** o handler recebe o lote com a amostra.
> - **Assert:** `toHaveBeenCalledWith([esperado])` sobre a chamada à api. O spy conta o que o
>   handler mandou, e essa chamada **é** o resultado do módulo.
>
> O JSON e o spy são peças diferentes: o JSON é o que entra, o spy é onde se lê o que saiu. Foi
> um spy que fechou uma lacuna achada pelo mutation testing, que planta defeitos no código para ver se
> algum teste falha (slide 20): `expect(logger.warn).not.toHaveBeenCalled()` passou a conferir uma
> saída que o teste ignorava.
>
> Em outro teste, os dublês são escritos à mão, sem biblioteca: um stub do cadastro que devolve
> `[]` e um store que só anota se foi substituído (um spy). O comentário dele dá um motivo para o
> dublê que a tabela não tem: contra o Postgres local, com a correção revertida, o teste apagaria
> o cadastro do próprio desenvolvedor. O dublê também protege o ambiente.

> **Ponte com o embarcado.** O spy é o analisador lógico: grava o barramento, e depois você
> lê a captura e confere os bytes. O mock é o testador de protocolo programado com a
> sequência esperada, que acusa o primeiro byte errado no momento em que ele passa.

---

## Tamanho × escopo (níveis ISTQB, pirâmide e tamanhos do Google)

*(slide 9)*

Três vocabulários, mas só dois medem a mesma coisa. O ISTQB (nível) e a pirâmide (camada)
falam de **escopo**: quanto código o teste exercita. O Google (tamanho) fala de
**recurso**: quanto o teste usa de processo, máquina e rede. Por isso a correspondência
entre as colunas é **aproximada** e se abre no meio. O slide mostra o cruzamento (escopo na
linha, tamanho na coluna, camada da pirâmide na cor); a tabela abaixo põe os três nomes lado
a lado:

| ISTQB (nível) | Pirâmide (camada) | Google (tamanho típico) |
|---|---|---|
| component | unit | small |
| component integration | unit **ou** integration | small **ou** medium |
| system | E2E / UI | medium **ou** large |
| system integration | integration · contract | medium **ou** large |
| acceptance | — (é sobre quem valida) | — |

O component integration junta peças do mesmo sistema: se elas rodam num processo só, o
teste é small, e o Fowler o chamaria de sociable unit test ✅; se uma delas é um banco
local, ele vira medium. O system é medium quando tudo sobe na sua máquina e large quando roda num
ambiente. O system integration fala com sistemas de fora (outra API, um
broker), e tende a medium ou large. O acceptance não entra na conta: é definido por
**quem** valida, não por escopo nem por recurso.

O Google separa explicitamente: "there are two distinct dimensions for every test case:
size and scope" ✅. **Size** é o recurso que o teste usa (memória, processos, tempo):
"small tests run in a single process, medium tests run on a single machine, and large
tests run wherever they want" ✅. **Scope** é quanto código é validado (*Software
Engineering at Google*, cap. 11, 2020; a origem é o post "Test Sizes" de Simon Stewart,
2010-12-13 ✅). Um unit test que abre socket ou dorme 2 segundos continua sendo unit no
escopo, mas deixa de ser small.

**Por que o tamanho importa.** É ele, e não o escopo, que decide quanto o teste custa para
rodar: a velocidade, a chance de ser flaky (rede, disco, relógio) e onde ele pode rodar (no
editor, em paralelo no CI, só com Docker, só num ambiente).

> **Caso real: mesmo escopo, custos diferentes.** Os testes de módulo e os de integração têm o
> **mesmo nível** (component integration) e **tamanhos diferentes**: é o slide inteiro numa linha.
>
> - **Módulo é small:** um processo só, com a api trocada por `jest.fn()`.
> - **Integração é medium:** usa o Postgres local, no Docker. São os únicos que dependem de algo fora
>   do processo, e por isso são poucos: dividem o estado do banco (cada teste limpa o que grava) e
>   nunca rodam contra um ambiente compartilhado.
> - **O golden mostra o outro lado:** um processo só, e mesmo assim o mais lento da suíte, porque roda
>   dias inteiros de dado real. Tamanho não é tempo, mas os dois pesam no mesmo lugar: no loop.
>
> As contagens de cada família estão em [`real-case.md`](real-case.md).

> **Ponte com o embarcado.** Um unit test rodando **on-target**, na placa, tem escopo de
> unit e tamanho grande: precisa do hardware, do gravador, da bancada. O firmware inteiro
> rodando **no host**, com fakes de HAL, tem escopo quase de system e tamanho small. É o
> argumento do Grenning visto pelo tamanho: o seam da HAL é o que encolhe o teste.

---

## A pirâmide

*(slide 10)*

A test automation pyramid foi popularizada por Mike Cohn no livro *Succeeding with Agile*
(2009), onde se chama "Test Automation Pyramid" ✅ (segundo Fowler; o livro 📚). As camadas
de Cohn são Unit, Service e UI. O ponto central, nas palavras de Fowler: "you should have
many more low-level UnitTests than high level BroadStackTests running through a GUI" ✅
("TestPyramid", 2012-05-01). Ham Vocke escreveu o guia prático moderno, com exemplos por
camada ✅ ("The Practical Test Pyramid", martinfowler.com, 2018-02-26).

A pirâmide é sobre **custo, velocidade e confiança**, não uma proporção mágica.
Quanto mais alto, mais realista, e mais caro de escrever, rodar e manter.

> **Caso real: uma pirâmide com o topo manual.** Fora do golden, os testes formam uma pirâmide
> de livro: muitos unitários, menos de módulo e poucos de integração. O topo é um **roteiro
> manual de ponta a ponta**, uma meia hora antes de cada implantação e de novo no ambiente novo:
> o `/health` dos serviços, o atraso dos consumers, o login, as telas. É o checklist pós-deploy
> do slide 4, um smoke test manual. Num MVP com um desenvolvedor, é uma decisão legítima: a
> pirâmide diz onde o custo cai, e não obriga a automatizar cada camada. O golden não cabe nela;
> o slide 13 (o favo) volta nisso.

> **Ponte com o embarcado.** A mesma forma, com hardware embaixo: muitos testes no host,
> menos na bancada e no HIL, pouquíssimos no campo. O detalhe fica para o adendo, na próxima versão.

## Cada camada

*(slide 11)*

Cada camada é cega para alguma coisa, e por isso uma não substitui a outra:

| Camada | Exercita | Tempo | Pega | Não vê |
|---|---|---|---|---|
| Unit | uma função, uma classe (o time decide o tamanho da unidade ✅) | milissegundos | erro de lógica, caso limite, arredondamento | se as peças se encaixam |
| Integration | código + banco, fila ou API, real ou em container | segundos | SQL errado, migration, driver, serialização | o fluxo do usuário |
| E2E | o sistema inteiro, pelo navegador ou pela API pública | minutos | a jornada quebrada | onde está o defeito |

Um E2E que falha diz "algo quebrou"; um unit que falha diz "onde". A **forma da conversa**
entre dois serviços não está na tabela de propósito: quem a confere é o contract test, que
tem o seu lugar no Ato 2 (slide 17) e nas setas do slide 29.

**Caso limite** (*edge case*, *boundary*): o valor na fronteira de uma regra, onde o código
costuma errar. Zero, a lista vazia, o máximo do tipo, o primeiro e o último, o meio exato
do arredondamento (o 2,5 do slide 7). Testar só o valor "do meio" (o 2,3) deixa a fronteira
sem teste.

> **Caso real: o que cada camada pegou.**
>
> - **Unit:** uma suíte de uns 50 casos existe só para as armadilhas da tradução de Python para
>   TypeScript: o `round` que vai para o par, o fuso, a mediana e os percentis, a ordem dos
>   empates. São casos limite de livro, e um teste de módulo os esconderia no meio de uma
>   mensagem inteira.
> - **Integration:** a rede caiu enquanto uma tarefa segurava a conexão com o Postgres. O driver
>   (`pg`) emite um evento `error` na conexão; ninguém escutava esse evento, e a api inteira caiu.
>   Nenhum teste com o banco trocado por mock pegaria isso: o mock só faria o que quem o escreveu
>   supôs, e a suposição errada era justamente "o driver não emite nada". O teste que ficou
>   reproduz o caso contra o Postgres local: derruba a sessão no meio (`pg_terminate_backend`) e
>   exige que a execução falhe sozinha, com o processo de pé.
> - **E2E:** é o roteiro manual (slide 10).

---

## Anti-patterns e outras formas

*(slides 12 e 13)*

**Ice-cream cone (slide 12).** A pirâmide de ponta-cabeça: muito teste manual e de UI no
topo, pouco unit embaixo. O grosso da verificação fica no lugar mais caro: é lento, flaky
e, quando um teste falha, ele não diz onde está o defeito (o "Não vê" do E2E no slide 11).
Costuma ser onde o projeto chega quando o teste nasce depois, pelo lado de fora (QA
clicando, Selenium gravado).

- **O termo é do Alister Scott:** "the best pyramid to invert is the cloud one since it
  becomes the the [sic] software testing ice-cream cone (anti-pattern)" ✅ ("Testing Pyramids",
  sem data na página). O Ham Vocke usa o termo e aponta para essa página em "The Practical
  Test Pyramid" (2018-02-26 ✅). A origem de 2012, no blog WatirMelon, **não foi
  confirmada** ⚠️.
- **Teste manual no topo não é o anti-pattern.** O exploratory continua humano (slide 4).
  O problema é o manual ser o grosso, fazendo o trabalho que um teste automatizado
  embaixo faria a cada commit.
- **A saída** é empurrar cada bug achado em cima para um teste o mais embaixo possível:
  o bug que o QA achou na tela vira um unit da regra, ou um integration do SQL.

> **Caso real.** O sistema tem uma bola de sorvete: o roteiro manual de ponta a ponta. Mas ela
> fica em cima de uma base larga, de centenas de testes automatizados. O roteiro cobre o que
> nenhum deles vê: os serviços respondendo juntos, o atraso dos consumers, a tela. É uma pirâmide
> com topo manual, não um cone. O que separa os dois é o tamanho da base, não a existência de
> teste manual.

> **Ponte com o embarcado.** É o produto validado só na bancada final, com a placa
> montada: cada defeito aparece tarde e caro, e a bancada não diz se o erro é do
> firmware, do driver ou do hardware.

**Troféu e favo (slide 13).** Duas formas que mudam a ênfase sem revogar a pirâmide:

- **Testing Trophy** (Kent C. Dodds; aparece num tweet dele de 2018-02-06 e no post de
  2021-06-03 ✅). Camadas: static (lint e tipos), unit, **integration (a maior)** e E2E. O
  lema "Write tests. Not too many. Mostly integration." é do Guillermo Rauch e foi adotado
  por Dodds (2019-07-13 ✅). Contexto: apps JavaScript. 🗣️
- **Testing Honeycomb** (André Schaffer e Rickard Dybeck, Spotify Engineering,
  2018-01-11 ✅): "focus on Integration Tests, have a few Implementation Detail Tests and
  even fewer Integrated Tests (ideally none)". Contexto: microservices, em que cada serviço
  tem pouca lógica e o risco mora nas conversas. 🗣️ Os três termos, no post:
  - **Integrated test:** "A test that will pass or fail based on the correctness of
    another system" ✅. Depende de outro serviço estar certo; é o que eles evitam.
  - **Integration test:** "verify the correctness of our service in a more isolated
    fashion" ✅. No exemplo do serviço simples (banco SQL e API REST), cada teste sobe um
    banco de verdade, popula, sobe o serviço e consulta a API.
  - **Implementation detail test:** para "parts of the code that are naturally isolated"
    ✅, com complexidade interna própria.

  A armadilha é de leitura: integrated e integration soam iguais e são opostos.

Os três modelos concordam no topo: poucos testes lentos e caros. Eles divergem em onde pôr
o grosso do volume, e a resposta depende de **onde mora o risco** na arquitetura. É a
pergunta do Ato 3 (que teste vai em cada caixa) e do Ato 5 (como escolher).

> **Caso real.** A forma da mesma suíte depende de como se mede:
> - **pela contagem,** os testes fora do golden (unit, módulo e integração, do maior para o
>   menor) formam uma **pirâmide**;
> - **pelo peso,** o centro está no golden (umas dez vezes o tempo de todos os outros) e na
>   integração: um **favo**. O golden fica fora da pirâmide porque é um *tipo* de teste, não um
>   nível (Ato 2);
> - o reforço que o mutation testing pediu foi todo para baixo: unit e módulo.

> **Ponte com o embarcado.** Num firmware com pouca lógica e muito periférico, o risco
> mora no driver falando com o hardware, e o grosso do teste vai para lá; num com regra
> de controle complexa, vai para o unit da regra no host.

---

## Coverage e flaky tests

*(slide 14)*

**Coverage.** Fowler: "Test coverage is a useful tool for finding untested parts of a
codebase. Test coverage is of little use as a numeric statement of how good your tests
are." ✅ ("TestCoverage", 2012-04-17). Coverage diz que a linha **rodou**, não que o
resultado foi **verificado**.

- O lab `web-typescript` mostra isso: uma suíte com 100% de line coverage tem 43,75% de
  mutation score, porque não testa a regra do empate.
- MutGen: "some test suites achieve 100% coverage but only 4% mutation score" ✅ (Wang
  et al., IEEE TSE). É o número que o slide usa, por ser publicado.
- Não é só laboratório. Em 11 projetos Java abertos, "18% of covered outcomes can be changed without
  failing any test" ✅ ([Rahman et al., 2026](https://arxiv.org/abs/2610.33708), preprint): o teste passa por ali e não
  percebe a troca. E num projeto de empresa, arquivos com 100% de linhas "kill zero mutants" ✅ ([Pinto,
  2026](https://arxiv.org/abs/2612.22284), preprint). O assunto volta com o agente, no Ato 4 ("o teste oco").
- "Mocka tudo e você tem 100% de coverage e zero de confiança." 🗣️ (Akita, "Testes de
  Integração em MonoRepo", 2026-02-20).

**Qual porcentagem?** Nenhuma serve para todo código.

- Google: "There is no 'ideal code coverage number' that universally applies to all
  products" ✅ (Arguelles, Ivanković e Bender, "Code Coverage Best Practices", 2020-08-07).
  Como guia, 60% "acceptable", 75% "commendable" e 90% "exemplary", sem imposição de cima;
  e, no código que muda em cada commit, 99% é razoável e 90% é um bom piso. O valor da
  coverage está em "highlight not what's covered, but what's not covered".
- Fowler: "I would be suspicious of anything like 100%"; o número "would smell of someone
  writing tests to make the coverage numbers happy". Quem testa bem deve ficar "in the
  upper 80s or 90s", e "If you make a certain level of coverage a target, people will try
  to attain it" ✅ ("TestCoverage", 2012-04-17). É a lei de Goodhart: quando a medida vira
  meta, deixa de medir.
- Os quatro números que o Jest e o Vitest dão: statements e lines (a linha rodou),
  branches (cada lado de cada `if`, `?:`, `&&`, `||`) e functions. **Branches é o que mais
  informa**, porque é onde o caminho de erro aparece.
- A coverage como gate do pipeline é o slide 40.

> **Caso real.** Coverage e mutation lado a lado, nos mesmos módulos e com os mesmos testes:
> - **o schema da mensagem: 100% de linhas, 40% de mutação.** Toda mensagem passa por ele, então
>   qualquer teste o executa inteiro. Mas apagar um tipo de evento da lista aceita não derrubava
>   teste nenhum, e a coverage não tinha como mostrar isso. Depois do reforço, 100% e 100%;
> - **branches informa mais:** num dos consumers, linhas em 95% e branches em 69%; os 31% que
>   faltavam eram o caminho de erro, justo o que os testes novos cobriram;
> - **o uso que vale:** ler o que está em 0% (a leitura de inteiros, em 0% na suíte unitária
>   antiga, foi o primeiro sinal da lacuna) e olhar a coverage do diff, não a do repositório
>   inteiro: o "per-commit" do Google.

**Flaky.** Um teste flaky passa e falha com o mesmo código. No Google, cerca de 1,5% de
todas as execuções de teste dão resultado flaky, e "Almost 16% of our tests have some
level of flakiness" ✅ (John Micco, Google Testing Blog, 2016-05-27). Para Fowler, testes
não determinísticos são "useless" e "a virulent infection that can completely ruin your
entire test suite" ✅ ("Eradicating Non-Determinism in Tests", 2011-04-14). As causas
típicas que ele lista: falta de isolamento, comportamento assíncrono, serviço remoto,
tempo e vazamento de recurso. O dano é social: quando o vermelho vira ruído, ninguém mais
olha o vermelho de verdade.

> **Ponte com o embarcado.** Flaky é o equivalente do mau contato na bancada: o teste
> reprova às vezes, o operador aprende a apertar "repetir", e um dia passa um defeito real
> junto.

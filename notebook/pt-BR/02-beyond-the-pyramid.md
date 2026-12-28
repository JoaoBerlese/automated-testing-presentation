# Ato 2 — Além da pirâmide

> Aprofundamento de: slides 16–26. Fatos com fonte em `research/sources.md` §4, com a
> data de cada conferência. Legenda: ✅ fonte primária conferida · 📚 livro com autor e ano conferidos, não lido ·
> ⚠️ frágil ou divergente · 🗣️ opinião (com dono).

A pirâmide responde "em que nível testar". Este ato cobre o resto: técnicas que valem em
qualquer nível (contract, property-based, golden master, mutation), os tipos
non-functional (performance, security, usability, accessibility, compatibility) e os
momentos do ciclo (smoke, regression, acceptance, exploratory, produção).

---

## O mapa

*(slide 16)*

| Pergunta (o cartão do slide) | Técnica ou tipo |
|---|---|
| O acordo entre serviços vale? | contract testing |
| A regra vale para qualquer entrada? | property-based testing |
| A saída mudou (em relação a uma referência)? | golden master, characterization, snapshot, approval |
| Os testes pegam defeito (de verdade)? | mutation testing |
| Quão rápido, seguro e usável? | performance, security, usability, accessibility, compatibility |
| Em que momento do ciclo? | smoke, regression, acceptance, exploratory, testing in production |

Nada disso fica "fora" dos níveis da pirâmide: property-based roda como unit, contract como
integration, golden master em qualquer nível. São os outros eixos do slide 6 (tipo e
visão) e o momento do ciclo. E é um cardápio, não uma lista de obrigações: cada item entra
pelo risco que cobre (Ato 5).

> **Caso real.** O que o sistema do [caso real](real-case.md) usa deste mapa:
> - **golden master:** centenas de casos, com o Python como referência (slide 19);
> - **mutation testing:** o Stryker está no repositório e roda à mão, fora do comando de "pronto"
>   (slide 20);
> - **smoke:** o primeiro passo do roteiro manual, o `/health` de todos os serviços (slide 24);
> - **regression:** a suíte inteira, a cada mudança;
> - **ficou de fora** o property-based, e o formato da mensagem do Kafka é conferido no teste de
>   módulo, com mensagens reais como fixture (slide 8, o spy).

---

## Contract testing

*(slide 17)*

Num sistema com vários serviços, o jeito ingênuo de testar a conversa entre eles é o E2E:
subir tudo e ver se funciona. É lento, frágil, e quando falha não diz de quem é a culpa.
Contract testing troca isso por dois testes rápidos e independentes.

- **A ideia.** "Contract testing is a technique for testing an integration point by
  checking each application in isolation to ensure the messages it sends or receives
  conform to a shared understanding" ✅ (docs do Pact). O consumer gera o contrato a partir
  dos próprios testes; o provider roda a verificação contra o contrato. Nenhum dos dois
  sobe o outro.
- **Consumer-driven.** Ian Robinson descreveu o padrão em 2006: o consumer declara o que
  precisa, e o provider só tem obrigação com o que algum consumer usa de fato ✅
  ("Consumer-Driven Contracts", martinfowler.com, 2006-06-12). Uma mudança no provider que
  quebra um consumer aparece **no CI do provider**, antes do deploy.
- **Contract test contra serviço externo.** Fowler usa o termo também para o teste que
  confere se o test double de um serviço externo continua fiel ao serviço real ✅
  ("ContractTest", 2011-01-12).
- **Eventos.** O Pact cobre "HTTP and message integrations" ✅. Num consumer de eventos
  (Kafka), o contrato é o **schema da mensagem**: quem publica e quem consome testam
  contra o mesmo schema.

**Contract × os outros testes da fronteira.** Muita coisa parece contrato e não é. A
diferença está em **quem roda a verificação**:

| Teste | O que confere | Quem roda | Pega a mudança do outro lado? |
|---|---|---|---|
| Teste do consumer com mensagens gravadas (fixture) | o consumer entende o formato **como ele era** quando a amostra foi gravada | só o consumer | não: a amostra envelhece em silêncio |
| Teste do consumer com spy no lugar do provider | o consumer **envia** o que ele acha que o provider aceita | só o consumer | não: o spy aceita qualquer coisa |
| Teste do provider (integration, rotas) | o provider funciona com o que **ele** acha que recebe | só o provider | não: ninguém disse a ele o que o consumer manda |
| Schema na entrada | rejeita a mensagem fora do formato | o consumer, **em produção** | sim, mas tarde: depois do deploy |
| **Contract test** | o provider ainda entrega o que **o consumer declarou** que usa | **o provider**, no CI dele, contra o que o consumer gravou | **sim, antes do deploy** |

O contract é a única linha em que a expectativa de um lado é verificada **pelo outro**.
Cada teste comum testa um lado contra um dublê do outro; o contract confere que o dublê
continua fiel (é o "ContractTest" do Fowler, visto do outro lado).

> **Na prática.** Duas fronteiras comuns, e o que o contrato custaria em cada uma:
> - **O tópico é de outro time.** Quem consome pode validar o schema na entrada e testar com
>   mensagens reais gravadas. É **metade** de um contrato: protege o consumer, mas não avisa antes
>   se o formato mudar. O aviso exige que o outro time rode a verificação no CI dele: contract
>   testing é um acordo entre times, não só uma ferramenta.
> - **Os dois serviços são do mesmo repositório.** Imagine um consumer que envia dados para uma
>   api, cada um com a sua cópia do formato. O teste do consumer confere o envio contra um spy, que
>   aceita qualquer coisa; o da api confere a rota com o formato dela. Um lado renomeia um campo, e
>   os dois ficam verdes. Em produção, a api responde 400, o consumer trata o 400 como "mensagem
>   inválida", registra um `warn` e segue: **o dado se perde em silêncio.** Aqui o contrato custa
>   pouco: um schema só, num pacote comum, usado pelos dois (o contrato vira código e o compilador
>   verifica), ou um teste que manda para a rota as mensagens que o consumer gera. O Pact seria
>   demais.

> **Ponte com o embarcado.** É o ICD (interface control document) entre a placa e o
> módulo, só que executável e verificado a cada commit dos dois lados.

---

## Property-based testing

*(slide 18)*

Um teste por exemplo escolhe as entradas (2,5 → 2). Um teste por propriedade descreve algo
que vale para **todas** as entradas e deixa a ferramenta gerar centenas delas. Quando acha
uma falha, a ferramenta encolhe (shrink) a entrada até o menor contraexemplo.

A técnica nasce com o QuickCheck, de Koen Claessen e John Hughes, para Haskell ✅ (ICFP
2000). Hoje: **Hypothesis** em Python ("the property-based testing library for Python")
e **fast-check** em JS/TS ✅.

O lab tem duas propriedades (`labs/web-typescript/test/round.property.test.ts`):

- no empate (`n + 0,5`), o resultado é sempre par;
- o resultado é inteiro e nunca se afasta mais de 0,5 da entrada.

Aplicada ao `Math.round`, a propriedade falha logo nos primeiros casos (em 300 seeds, sempre até
o 10º, conferido em 2026-12-28) e encolhe sempre para o contraexemplo `n = 0` (ou seja, 0,5 →
1, que é ímpar). É a armadilha da tradução Python → TypeScript pega sem ninguém ter
pensado no exemplo.

**O que muda é o que se escreve.**

- **Teste por exemplo:** você escolhe a entrada e o resultado. "`round(2.5)` dá 2." Só
  testa os casos em que alguém pensou.
- **Teste por propriedade:** você escreve uma **regra que todo resultado tem que
  obedecer**: "no empate, o resultado é par"; "todo número que o schema aceita vira uma data
  válida"; "serializar e desserializar devolve o original". A ferramenta escolhe as
  entradas, inclusive as que ninguém imaginou.

**Não é testar todos os valores um a um.** É o engano mais comum. Todos seria impossível:
de -1 milhão a 1 milhão são 2 milhões de casos; os inteiros de 0 a 2^53 são uns 9
quatrilhões. A ferramenta **sorteia poucos**: 100 por propriedade, o padrão do fast-check,
em milissegundos. E o sorteio é **viciado de propósito** para onde o código costuma quebrar:
o zero, os extremos da faixa e os vizinhos deles. Conferido em 2026-12-07: em 100 inteiros
sorteados entre -1 milhão e 1 milhão, 18 caíram perto do zero ou dos extremos; num sorteio
uniforme, praticamente nenhum cairia. É por isso que a técnica acha o caso limite cedo.

**O que é encolher (shrink).** O primeiro caso que falha costuma ser feio (um número
grande, uma lista de 40 itens). A ferramenta então procura **o menor caso que ainda
falha**: tenta versões menores, guarda só as que continuam falhando e para quando não
consegue diminuir mais. Para inteiros, o fast-check tenta primeiro o zero e depois valores
cada vez mais perto dele. Dois casos medidos:

1. **O arredondamento.** Com o `Math.round`, todo `n` par falha (734.212,5 vira 734.213,
   ímpar). Digamos que o sorteio ache primeiro o `n = 734.212`. A ferramenta tenta o zero:
   0,5 vira 1, ímpar, ainda falha. Não há nada menor: o relatório diz `n = 0`. Foi um
   único passo de encolhimento (`numShrinks: 1`).
2. **A data.** Os números até 8,64e15 passam; os acima falham. Tentar o zero não serve
   (passa), então a ferramenta vai se aproximando da fronteira por cima, como numa busca
   binária, e para em **8.640.000.000.000.001**: o primeiro número da faixa ruim. O
   contraexemplo encolhido **é a fronteira do bug**.

O valor do encolhimento é esse: o mesmo defeito, no formato mais fácil de entender.

**Property-based × mutation testing.** Os dois geram muitos casos, mas de coisas
diferentes:

| | Property-based | Mutation testing |
|---|---|---|
| O que varia | a **entrada** do código | o **código** (os mutants) |
| O que fica fixo | o código e a propriedade | os testes que já existem |
| Pergunta | o código obedece à regra para qualquer entrada? | os testes percebem quando o código muda? |
| Acha | um defeito no **código** | uma lacuna nos **testes** |
| Custo | milissegundos, a cada commit | a suíte inteira por mutant, à mão |

Em uma linha: **o property-based testa o código; o mutation testa os testes.** Eles se completam: o
mutation testing diz que faltou um teste, e uma propriedade é um jeito de escrevê-lo para muitas
entradas de uma vez.

Boas propriedades: ida e volta (serializar e desserializar devolve o original),
invariantes (o total não muda depois de reordenar), comparação com uma implementação de
referência mais simples. A propriedade é um **oracle parcial**: não diz o resultado
exato, diz o que sempre tem que valer.

> **Caso real.** O sistema não usa property-based. Dois pontos dele ensinam a técnica:
> - **O golden contra o Python** faz o papel de "comparar com uma implementação de referência", só
>   que com dias reais como entrada, e não entradas geradas (slide 19).
> - **A mensagem venenosa** (slide 37): um inteiro de hora entre 8,64e15 (a última data do
>   JavaScript) e 2^53 (o limite do `int()` do Zod) passava pelo schema e travava o tópico. O
>   Stryker não muda números, então o mutation testing não apontava esse limite. Uma propriedade
>   acha. Simulação à parte, com o fast-check do lab:
>
>   ```ts
>   // todo inteiro que o schema aceita vira uma data válida?
>   fc.property(fc.maxSafeNat(), (ms) => !Number.isNaN(new Date(ms).getTime()));
>   ```
>
>   Em 8 seeds, falhou entre o 1º e o 8º caso gerado e encolheu sempre para
>   **8.640.000.000.000.001**, a primeira data inválida: exatamente a faixa do defeito.

> **Ponte com o embarcado.** É o teste com entradas aleatórias na bancada (fuzzing do
> protocolo serial, varredura de tensão), com a diferença de que, quando falha, a
> ferramenta reduz a entrada sozinha até o caso mínimo.

---

## Golden master e characterization

*(slide 19)*

Quatro nomes para a mesma família: comparar a saída com uma referência gravada.

| Nome | A referência é… | Uso típico | O que o teste prova |
|---|---|---|---|
| Golden master | a saída gravada de uma versão confiável | reescrita, tradução de linguagem | faz o mesmo que ela |
| Characterization test | o que o código legado faz hoje (Feathers, 2004 📚) | refatorar sem especificação | não mudou, certo ou errado |
| Snapshot | a saída gravada na primeira execução ("make sure the output of your functions does not change unexpectedly", Vitest ✅) | UI, JSON, mensagens | não mudou, certo ou errado |
| Approval test | a saída que um humano aprovou ("taking a snapshot of the results, and confirming that they have not changed", approvaltests.com ✅) | relatórios, saídas grandes | continua como foi aprovado |

Gravar entrada e saída de uma versão confiável e exigir o mesmo resultado
é um tipo de teste com nome e literatura.

**O lab.** `scripts/record-golden.py` roda o `round()` do Python 3 em 217 entradas (os
empates, casos de borda e 200 valores aleatórios com semente fixa) e grava
`golden/round.json`. O teste `test/round.golden.test.ts` exige que a versão
TypeScript dê o mesmo resultado em todas. A referência é o Python, não o código novo.

**O perigo.** Se a referência é o próprio código que está sendo testado, o teste só
congela o comportamento atual, bug incluído. Um snapshot atualizado sem olhar o diff
(`vitest -u`) é um teste desligado. Por isso o título do slide: **a referência decide o
que o teste prova**. Referência de fora (uma implementação validada, um humano que
aprovou) prova que o código faz o mesmo que uma fonte confiável; referência gravada do próprio código
novo prova só que ele não mudou.

**A referência também pode estar errada.** Ao reescrever um app de Rails para Rust, o Akita comparou
cada comportamento com o da versão antiga e achou um bug **nela**: os arquivos vencidos não estavam
sendo apagados em produção. O defeito "só apareceu porque a reescrita conferiu cada comportamento" 🗣️
([2026-12-10](https://www.akitaonrails.com/2026/12/10/reescrevi-meu-frank-mega-de-rails-pra-rust-topcoat/)). Por isso uma diferença pede uma
pergunta antes da correção: quem está errado, o novo ou o antigo? Se for o antigo, a decisão é de gente,
e a referência se regrava de propósito.

**Boas práticas** (as três que o slide leva nas notas):

- a referência vem de fora do código testado;
- o arquivo de referência só se regrava por script, de propósito, com revisão do diff;
  nunca à mão;
- a falha mostra o primeiro ponto em que as saídas diferem, e não um diff de milhares de
  linhas.

> **Caso real.** O golden do sistema é o exemplo mais completo do estudo:
> - **A referência vem de fora.** O protótipo em Python gravou entrada e saída da regra em alguns
>   dias reais, escolhidos entre os já revisados à mão. São centenas de casos em poucos arquivos,
>   mais milhares de mensagens reais lidas como o Python as lê.
> - **As regras que o protegem:** diferença é erro da tradução até prova em contrário, e não se
>   afrouxa a comparação para o teste passar; os arquivos não se editam à mão, só se regravam pelo
>   script do Python, e regravar sem mudança dá os mesmos bytes (um diff na regravação é diferença
>   de verdade); na falha, o teste mostra o primeiro caminho em que os dois JSON diferem.
> - **O agente não toca a pasta:** um hook do Claude Code recusa a escrita ali, pelo editor e pelo
>   shell. É o "quem está sendo testado não controla o teste" (slide 38).
> - **Depois da implantação,** o TypeScript vira a verdade da regra, e o Python fica congelado como
>   o oracle que gravou o golden.
> - **O limite honesto:** o golden traz a sua própria cópia da configuração, a do dia da gravação.
>   Ele confere o código da regra, e não a configuração: uma mudança nela passa por ele sem aviso.

> **Ponte com o embarcado.** É o vetor de teste gravado do modelo de referência (o Simulink,
> a planilha validada) contra o qual o firmware é conferido; e o mesmo cuidado: o vetor
> não se regrava a partir do firmware.

> **Da pesquisa de IA e testes:**
> - O Akita usa "snapshots dourados" no REA Launcher SDK: se uma atualização muda
>   qualquer byte da saída gravada, o teste quebra 🗣️ (2026-11-02).
> - O teste que o agente gera espelhando o código é um **characterization test
>   involuntário** (`notebook/pt-BR/04-agentic-coding.md`).

---

## Mutation testing

*(slide 20)*

Mutation testing injeta defeitos pequenos no código (trocar `===` por `!==`, `+` por `-`,
uma condição por `true`) e roda a suíte contra cada versão defeituosa (um **mutant**). Se
algum teste falha, o mutant "morreu". Se nenhum falha, ele **sobreviveu**: existe uma
mudança de comportamento que nenhum teste percebe. O mutation score é a fração de mutants
mortos. É a resposta à pergunta "os testes pegam defeito?" do slide 16.

**A ideia é antiga.** O artigo que a apresenta é DeMillo, Lipton e Sayward, "Hints on Test
Data Selection: Help for the Practicing Programmer", *IEEE Computer* 11(4), abril de 1978 ✅.
A ideia é ainda mais velha: Lipton a propôs em 1971, "in a class term paper" ✅ ([Offutt e
Untch, "Mutation 2000"](https://web.archive.org/web/2015/http://cs.gmu.edu/~offutt/rsrch/papers/mut00.pdf)).
O que mudou desde então foi o custo: rodar a suíte centenas de vezes ficou viável.

No lab, com o StrykerJS:

| Suíte | Line coverage | Mutation score |
|---|---|---|
| fraca (só valores longe do empate) | 100% | 43,75% (7 mortos, 9 sobreviventes) |
| forte (os empates e a diferença com `Math.round`) | — | 100% (16 de 16) |

Um dos sobreviventes da suíte fraca, do relatório do Stryker:

```diff
- return floor % 2 === 0 ? floor : floor + 1;
+ return floor % 2 !== 0 ? floor : floor + 1;
```

### Uma ferramenta por linguagem

O conceito não depende da linguagem; a ferramenta, sim. Algumas, conferidas em 12/2026 ✅:

| Linguagem | Ferramenta |
|---|---|
| Java e JVM | PIT (pitest.org) |
| JavaScript e TypeScript, C#, Scala | Stryker (StrykerJS, Stryker.NET, Stryker4s) |
| Python | mutmut |
| Rust | cargo-mutants |
| C e C++ | Mull (sobre o LLVM; "mutation testing and fault injection tool") |

A lista envelhece; a pergunta para escolher, não: a ferramenta roda com o test runner que
o projeto já usa, roda só os testes que passam pela linha mutada (senão o custo explode) e
dá para restringir o que se muta (um módulo, o diff)?

### Como ler um sobrevivente

O score é o resumo; o que se avalia é cada sobrevivente. Cada um cai num destes cinco
casos, e só os três primeiros pedem teste:

1. **O dado de teste é parecido demais:** os exemplos não distinguem o código certo do
   mutado.
2. **O caminho de erro nunca roda:** o dado real é sempre válido, e tirar a validação
   inteira passa.
3. **O teste passa pelo motivo errado:** ele fica verde por outra razão que não a que diz
   testar.
4. **O mutant é equivalente:** muda o código e não o resultado. Nenhum teste o mata, e
   nenhuma ferramenta o reconhece: é preciso ler.
5. **Ruído ou inalcançável:** o texto de um log, um valor que o domínio nunca produz.

Por isso 100% não é meta, e não se escreve teste só para subir o score: o teste novo
confere um comportamento que alguém quer garantir.

- **O limite:** mede se o assert **reage** a uma mudança de comportamento, **não** se o
  esperado está certo (Zhao et al., ISSTA 2026 ✅). Um teste com o esperado errado mata
  mutant do mesmo jeito. O assunto volta no Ato 4, slide 37.
- **Precisa de coverage, mas vai além:** um mutant em linha que nenhum teste roda não tem
  como morrer. A coverage é necessária e não suficiente (slide 14).
- **O custo:** a suíte roda uma vez por mutant. Usar nos módulos críticos, à mão ou no
  diff, não no repositório inteiro a cada commit; e não como gate (slide 40).
- **O número só se compara com ele mesmo:** depende do que se muta e de que testes rodam.
  Compare o mesmo módulo, com a mesma configuração, ao longo do tempo.

> **Caso real.** O sistema mede a força dos testes com o Stryker.
> - **Antes e depois** dos testes que a primeira medição pediu:
>
>   | O que se muta | Antes | Depois |
>   |---|---:|---:|
>   | a paridade com o Python | 79,5% | 90,0% |
>   | o consumer (handler, schema e caso de uso) | 66,7% | 93,3% |
>
> - **O golden e o unitário se completam.** A paridade deu 60,5% só com o teste unitário e 79,5%
>   com o golden (slide 19): o golden roda o código com dado real em volume. O que faltava estava
>   onde o dado real nunca vai: o erro, o sinal trocado, a entrada inválida. E é o mesmo módulo com
>   dois números: por isso o score só se compara com ele mesmo.
> - **Os três sobreviventes que pediram teste:**
>   - *dado parecido demais:* a média exata era testada só com números negativos da mesma grandeza,
>     e tratar todo número como negativo passava;
>   - *erro que nunca roda:* com milhares de mensagens reais, todas válidas, tirar inteira a
>     validação da leitura de inteiros passava;
>   - *motivo errado:* o teste "ignora sem ler a mensagem que não interessa" usava uma amostra com
>     JSON inválido. Com o filtro desligado, a mensagem era lida, recusada e descartada, e o teste
>     seguia verde. Uma linha, `expect(logger.warn).not.toHaveBeenCalled()`, matou o mutant.
> - **Os que ficaram vivos de propósito:** um que dá o mesmo número no arredondamento (equivalente);
>   o texto de um log e um número subnormal numa média (ruído). São parte dos 6 a 10% que faltam
>   para 100%.
> - **Um defeito no código de produção,** achado por um sobrevivente: a mensagem venenosa, contada em
>   "Property-based testing" (slide 18).
> - **O uso:** fora do comando de "pronto", de propósito; roda-se à mão quando se mexe nesses
>   módulos (de 10 s a um minuto e meio). Com `coverageAnalysis: "perTest"`, cada mutant roda só os
>   testes que passam pela linha.
> - **Dois detalhes de ferramenta:** o Stryker não muta números (o limite de 8,64e15 só é protegido
>   pelos testes escritos para ele, e quem acha esse tipo de caso é o property-based); e o score
>   varia um pouco entre rodadas (89,5% numa, 90,0% noutra), porque um mutant que trava conta como
>   morto por tempo, e o tempo depende da máquina.

> **Ponte com o embarcado.** É **fault injection no código**: como injetar falha no
> barramento para ver se o watchdog pega. O Mull se descreve justamente como ferramenta de
> mutation e de fault injection.

---

## Performance e resiliência (load, stress, spike, soak)

*(slide 21)*

O slide faz duas perguntas diferentes: **quanto o sistema aguenta** (performance) e **o que
acontece quando algo cai** (resiliência).

O k6 (Grafana) organiza os testes de carga por formato ✅:

| Tipo | Definição do k6 |
|---|---|
| Smoke | o script funciona e o sistema responde "under minimal load" |
| Average-load | o sistema "under expected normal conditions" |
| Stress | "at its limits when load exceeds the expected average" |
| Spike | "sudden, short, and massive increases in activity" |
| Soak | "reliability and performance … over extended periods" (vazamento, degradação) |
| Breakpoint | sobe a carga aos poucos "to identify the capacity limits" |

Os nomes não são padrão: a própria página do k6 diz que "no consensus even exists about the
names of these test types" ✅. O que vale é o formato (quanta carga, por quanto tempo, com
que rampa), não o rótulo. O k6 recomenda "Start with smoke tests, then progress to higher
loads and longer durations" ✅. O smoke do k6 é o do script de carga; não confundir com o
smoke depois do deploy (slide 24).

### Sem meta, não é teste

Rodar carga e olhar o gráfico é medir, não testar. O teste aparece quando há um critério de
passa ou falha, que o k6 chama de **threshold**: "Thresholds are the pass/fail criteria that
you define for your test metrics" ✅. Os exemplos da documentação:

- `http_req_duration: ['p(95)<200']`: 95% das requisições abaixo de 200 ms;
- `http_req_failed: ['rate<0.01']`: menos de 1% de erro.

O percentil (p95, p99) importa mais que a média: a média esconde a cauda, e é na cauda que
está o usuário que desiste. A meta sai do requisito (o critério de aceite, o SLA), não do
primeiro resultado.

Cuidado prático: carga contra um staging menor que a produção mede o staging.

### Ferramentas

| Ferramenta | O teste é escrito em |
|---|---|
| k6 (Grafana) | JavaScript |
| Gatling | Java, JavaScript, TypeScript (e sem código) |
| Apache JMeter | aplicação Java; o plano de teste é montado na interface |
| Locust | Python |

Conferidas no site de cada uma em 12/2026 ✅. A escolha costuma seguir a linguagem do time e
o lugar onde o resultado vai parar (o painel que já existe).

### Resiliência e chaos engineering

**Chaos engineering** é "the discipline of experimenting on a system in order to build
confidence in the system's capability to withstand turbulent conditions in production" ✅
(Principles of Chaos Engineering). Em vez de esperar o banco cair, derruba de propósito e vê
se o sistema se recupera. Os princípios avançados ✅:

1. **Hipótese sobre o estado estável:** olhar a saída mensurável ("the measurable output of
   a system"), não o funcionamento interno.
2. **Eventos do mundo real:** a falha injetada é a que acontece de verdade (servidor que
   morre, rede lenta, pico de tráfego).
3. **Em produção:** "Systems behave differently depending on environment and traffic
   patterns".
4. **Automatizado e contínuo:** rodar à mão "is labor-intensive and ultimately
   unsustainable".
5. **Estrago contido** (*blast radius*): o efeito do experimento sobre o usuário é limitado
   e controlado.

**Um degrau antes do chaos:** a mesma pergunta cabe num teste de integração. Derrubar a
conexão do banco no meio da operação, devolver um 503 de uma dependência, mandar uma
mensagem inválida no meio do lote. Não substitui o experimento em produção, mas pega boa
parte deles mais cedo, a custo de teste comum.

> **Na prática.** O slide é um cardápio, e não uma lista a cumprir. Num sistema interno, de escala
> pequena e conhecida:
> - **Carga raramente é o risco.** A meta que importa costuma ser uma só, como o tempo máximo entre
>   o evento e a tela, e dá para medi-la com o sistema no ar.
> - **O risco é a resiliência, e boa parte dela cabe na integração** (o degrau antes do chaos): a
>   conexão com o banco cai e o processo segue de pé; um 503 da api sobe ao consumer, que tenta de
>   novo; uma mensagem inválida não derruba o lote.
> - **Atraso baixo não prova que o consumo é contínuo.** Um consumer que para e depois drena tudo em
>   um minuto também mostra atraso perto de zero. O que revela a parada são os intervalos entre
>   gravações, depois de horas no ar: uma observação de soak.

> **Ponte com o embarcado.** O soak é o **burn-in** e o ensaio de longa duração: horas ligado
> para ver vazamento, aquecimento, deriva. O chaos é o **fault injection no nível do
> sistema**: puxar o cabo, derrubar a alimentação, saturar o barramento, e ver se o sistema
> volta ao estado seguro.

---

## Security

*(slide 22)*

O OWASP DevSecOps Guideline separa três lentes ✅:

| Lente | O que olha | Quando | Exemplos |
|---|---|---|---|
| **SAST** (static code analysis) | o código-fonte, sem rodar | todo commit | Semgrep, SonarQube |
| **SCA** (dependency scanning) | as bibliotecas de terceiros e suas vulnerabilidades conhecidas | todo commit e contínuo | Dependabot, `npm audit`, `pip-audit` |
| **DAST** | a aplicação rodando, de fora: "'Black-Box' testing … by injecting malicious payloads" (SQL injection, XSS) | num ambiente rodando | ZAP |

- **SAST:** Semgrep e SonarQube são os que o próprio OWASP cita ✅. Muitos linters já trazem
  regras de segurança: o Biome (JS/TS) tem um grupo `security`, com `noGlobalEval`,
  `noDangerouslySetInnerHtml` e `noSecrets` (chave de API no código) ✅.
- **SCA:** "Dependabot alerts notify you about vulnerable dependencies" ✅ (GitHub). O
  `npm audit` "submits a description of the dependencies configured in your project to your
  default registry" ✅: a lista de dependências sai da máquina, o que vale saber em projeto
  de cliente. O `pip-audit` faz o mesmo para Python ("scanning Python environments for known
  vulnerabilities") ✅.
- **DAST:** o ZAP se apresenta como "The world's most widely used web app scanner. Free and
  open source." ✅ (a afirmação de ser o mais usado é dele).

### O que nenhuma lente vê: o acesso

As três lentes acham **padrões conhecidos**: código perigoso, versão com CVE, injeção
clássica. Nenhuma sabe **quem pode fazer o quê** no sistema, porque isso é regra de negócio.
E é o primeiro da lista: o **OWASP Top 10:2025** ✅ abre com A01 Broken Access Control.

| | Categoria (2025) |
|---|---|
| A01 | Broken Access Control |
| A02 | Security Misconfiguration |
| A03 | Software Supply Chain Failures (o que o SCA olha) |
| A04 | Cryptographic Failures |
| A05 | Injection (o que o DAST procura) |
| A06 | Insecure Design |
| A07 | Authentication Failures |
| A08 | Software or Data Integrity Failures |
| A09 | Security Logging and Alerting Failures |
| A10 | Mishandling of Exceptional Conditions |

O teste de acesso é teste de integração comum: para cada papel, chamar cada rota e conferir
que quem não pode recebe a recusa, e não só que quem pode recebe o dado. Ferramenta nenhuma
escreve esse teste, porque só o time sabe a regra. Nenhuma das lentes substitui alguém que
entende o modelo de ameaça do sistema.

> **Ponte com o embarcado.** O SAST é o **MISRA e a análise estática** (Polyspace, cppcheck).
> O SCA é conferir o CVE da **pilha de terceiros** (RTOS, stack TCP/IP, biblioteca de
> criptografia). O teste de acesso é conferir o **nível de privilégio**: o que o bootloader
> aceita, se a porta de debug fica fechada no produto.

---

## Usability, accessibility e compatibility

*(slide 23)*

Os três olham para quem usa e formam uma escala de automação: usability quase não se
automatiza, accessibility em parte, compatibility quase toda. As barras do slide são
ilustrativas: a ordem é a lição, não o número.

### Usability: quase nada se automatiza

É fácil de entender e usar? A resposta vem de observar alguém fazendo uma tarefa real, sem
ajudar, e anotar onde ele trava. Nenhuma ferramenta faz isso.

Jakob Nielsen, "Why You Only Need to Test with 5 Users" (2000-03-18) ✅: "The best results
come from testing no more than 5 users and running as many small tests as you can afford".
No modelo dele, cada usuário revela em média 31% dos problemas, e cinco revelam cerca de 85%.
O ponto principal é a rodada: três estudos de 5 usuários, com correção entre eles, valem
mais que um estudo de 15, porque cada rodada testa a correção anterior e chega aos problemas
que os primeiros escondiam. É um modelo, não uma lei: vale para um grupo de usuários
parecidos; grupos bem diferentes pedem rodadas separadas.

### Accessibility: a ferramenta pega uma parte

- **O critério é a WCAG 2.2**, W3C Recommendation de 2024-12-12 ✅, em três níveis que se
  acumulam ✅: A (o mínimo), AA (A e AA) e AAA (todos). Na prática, AA é o alvo usual.
- **A ferramenta:** o axe-core (Deque) roda dentro do Playwright, do Cypress, do Selenium.
  O Playwright avisa: "Automated accessibility tests can detect some common accessibility
  problems … But many accessibility problems can only be discovered through manual
  testing" ✅.
- **Quanto ela pega depende da conta.** A Deque, que faz o axe, diz que a automação achou
  **57%** dos problemas em mais de 2.000 auditorias (2021-03-10) ✅, contando pelo **volume**
  de problemas encontrados. A estimativa mais citada, de 20 a 30%, conta pelos **critérios**
  da WCAG que dá para testar automaticamente. É número de fabricante, com interesse no
  resultado: o que vale levar é "uma parte, não tudo".
- **O que fica à mão:** navegar só pelo teclado, ouvir a tela com um leitor (NVDA,
  VoiceOver), conferir a ordem do foco e se o texto alternativo faz sentido.

### Compatibility: quase toda automatizada

Navegadores e dispositivos. O Playwright tem "One API to drive Chromium, Firefox, and
WebKit" ✅: a mesma suíte E2E roda nos três motores. O WebKit é o motor do Safari. A matriz
(que navegadores, que versões, que telas) sai do que os usuários usam de fato, não de uma
lista ideal.

> **Caso real.** As telas do sistema não têm teste de layout, por escolha escrita: a tela se confere
> no navegador. O roteiro manual confere os papéis: sem sessão, qualquer tela leva ao login; quem só
> lê não vê os botões de editar.
> - **O mais perto de usability foi o protótipo das telas,** antes das telas de verdade. Ao olhar a
>   tela, a regra de negócio mudou: a especificação juntava dois números num só, e a tela mostrou que
>   eles precisavam aparecer separados. É o argumento do protótipo: ver a tela revela o
>   que o texto não revela.
> - **Escolha pelo risco:** numa ferramenta interna, com público pequeno e conhecido, o risco que
>   pesa está na regra (o golden), não na tela.

> **Ponte com o embarcado.** Compatibility no hardware é revisão de placa, firmware do modem e
> a matriz de versão do app × versão do firmware. Usability é a **IHM testada com o operador
> em campo**: o botão que ninguém acha com luva, o display que some no sol.

---

## Smoke, sanity e regression

*(slide 24)*

| Teste | A pergunta | Contra o quê | Quando |
|---|---|---|---|
| **Smoke** | o essencial liga? | o sistema implantado | logo depois do deploy |
| **Sanity** | esta parte parece razoável? | a área mexida, raso, muitas vezes à mão | depois de um fix pequeno |
| **Confirmation** | **este** defeito sumiu? | o teste daquele bug | no dia do fix |
| **Regression** | quebrei o que funcionava? | todos os testes que já existiam | toda mudança |

O ISTQB v4 define **confirmation** e **regression** ✅ (§2.2.3). **Smoke** e **sanity** são
termos de uso corrente que o syllabus não define, e as definições variam entre fontes ⚠️.
O sanity é o mais vago dos quatro, e muita gente o usa como sinônimo de smoke. O que importa no
dia a dia: smoke depois de todo deploy e uma suíte de regression automatizada que roda a cada
mudança. O smoke do deploy não é o smoke do k6
(slide 21), que confere o script de carga com carga mínima.

### Confirmation e regression: o mesmo teste em dois momentos

O teste escrito para um bug muda de papel com o tempo:

1. **Antes do fix,** ele falha: reproduz o defeito.
2. **No dia do fix,** passa: é o **confirmation test**, a prova de que a correção resolveu.
3. **Daí em diante,** fica na suíte: é **regression test**, e impede que o bug volte
   quando alguém mexer naquele código.

**Como ter certeza de que o teste pega o bug.** Um teste que nunca falhou não prova que
reproduz o bug: pode passar por qualquer motivo (o "motivo errado" do slide 20). A falha que
se força não é uma falha qualquer, é **o próprio bug de volta**. Dois caminhos:

- **teste antes do fix:** escrito com o bug ainda no código, fica vermelho; depois da
  correção, verde;
- **teste depois do fix:** desfaz-se a correção (o bug volta), o teste tem que ficar
  vermelho; restaura-se a correção.

É o mesmo princípio do mutation testing, feito à mão para um defeito só.

### O nome diz a pergunta, não o comando

Smoke, sanity, confirmation e regression **não são níveis da pirâmide** nem entram em
nenhum dos eixos do slide 6: são **papéis**. Qualquer teste, de unit a E2E, pode cumprir
qualquer um deles. O que os separa é a pergunta que o resultado responde.

**O engano comum: confundir o comando com a pergunta.** Uma única execução da suíte
responde várias perguntas de uma vez: o teste novo do bug ficou verde (**confirmation**)?
Os outros continuam verdes (**regression**)? Rodar tudo sempre não apaga a diferença entre
as perguntas; só a esconde, porque as respostas saem do mesmo comando. A diferença está em
**qual teste se olha** no resultado.

**O smoke muda o alvo, não só o momento.** A suíte roda contra o **código**, na máquina ou
no CI. O smoke roda contra o **sistema implantado**, no ambiente: a imagem que subiu, com as
variáveis, os segredos, o banco e as filas de lá. Por isso pega o que nenhum teste da suíte
pega: o defeito que não está no código, e sim na junção do código com o ambiente (uma
variável que falta no manifesto, uma migração que não rodou, um segredo errado).

Sanity × confirmation não é o tamanho do fix: a confirmation é **estreita e precisa** (um
teste, um defeito); o sanity é **largo e raso** (uma olhada na região).

**Quando os nomes viram prática.** Com uma suíte de poucos minutos, rodar tudo sempre é o
certo, e os nomes parecem teoria. Eles ganham vida quando rodar tudo sempre fica caro, e é
preciso escolher o que roda em cada momento:

1. **a cada commit:** o subconjunto rápido (unit e o que a mudança afeta): confirmation e
   parte da regression;
2. **a cada merge:** a regression inteira, com a integração;
3. **depois do deploy:** o smoke, contra o ambiente;
4. **de noite ou à mão:** o lento demais para o dia a dia (E2E longo, mutation, carga).

**Mas o CI não começa por causa do tamanho.** Ele vale mesmo com a suíte de 2 minutos,
porque garante o que a disciplina local não garante: roda sempre, no código já junto com o
dos outros, e bloqueia o vermelho. A explicação completa está no Ato 3
(`03-web-system-design.md`, "O que é o CI a cada commit").

**Em uma linha:** o nome não diz qual teste roda, diz qual pergunta o resultado responde.

> **Na prática.** Num projeto com um comando só de "pronto" (typecheck, lint e testes), smoke,
> sanity, confirmation e regression parecem todos o mesmo comando. Não são:
> - **O comando responde confirmation e regression de uma vez:** o teste do bug corrigido e todos os
>   outros rodam juntos.
> - **O smoke é outra coisa.** Se falta uma variável de ambiente no deploy, o comando fica verde (os
>   testes usam os valores locais) e o smoke (o `/health` dos serviços no ambiente novo) fica
>   vermelho: o serviço não sobe.
> - **Um hook do agente que roda o comando não é CI:** só existe nas sessões do agente. Quem edita
>   por outro caminho não passa por ele, e ele não bloqueia um merge vermelho (slides 32 e 38).

> **Caso real.** A regra da casa no sistema é a do título: correção de bug vem com o teste que falha
> sem ela, e confere-se revertendo a correção.
> - **Um exemplo:** a mensagem venenosa (slide 18) foi corrigida junto com o teste que a reproduz: em
>   vez de travar o tópico, ela é descartada com aviso.
> - **O smoke** é o começo do roteiro manual: o `/health` dos serviços responde, e o atraso dos
>   consumers fica perto de zero. O roteiro inteiro vai além do smoke: é uma regressão manual de
>   ponta a ponta (o topo manual da pirâmide, slide 12).

> **Ponte com o embarcado.** O smoke é o **power-on self test** e o "liga e pisca o LED"
> depois de gravar o firmware. A regression é a bateria de bancada que roda a cada versão.

> **Da pesquisa de IA e testes:** o dono do "um teste por bug" é o Akita, com um teste que
> "já comece falhando" e a imagem de regression como "andar pra trás" 🗣️ (Akitando #130,
> 2022-10-25).

---

## Acceptance, BDD e exploratory

*(slide 25)*

O fio comum dos três: é **gente** que decide o que é o certo (acceptance, BDD) ou acha o
que ninguém escreveu como teste (exploratory).

### Acceptance: quem decide é quem usa

**Acceptance** "focuses on validation and on demonstrating readiness for deployment"; as
formas incluem UAT, operacional, contratual, regulatória, alpha e beta ✅ (ISTQB §2.2.1).
Dois cuidados práticos:

- **O critério é mensurável e combinado antes.** "O cliente gostou" não é critério; "95% das
  buscas respondidas em até 1 s" é. Sem isso, o aceite vira negociação no fim.
- **Ensaiar às cegas.** Quem confere marca a resposta certa **sem ver** a do sistema; depois
  se comparam. Quem vê a resposta antes tende a concordar com ela.

### BDD: conversa, exemplo, teste

**BDD** expressa o comportamento desejado em linguagem natural, "usually using the
Given/When/Then format", e os casos viram testes executáveis ✅ (ISTQB §2.1.3). Nasceu do
ensino de TDD: Dan North trocou "test" por "behaviour" para o time focar no comportamento
que importa ✅ ("Introducing BDD", 2006-09-20).

O engano mais comum é confundir BDD com a ferramenta. O criador do Cucumber, Aslak
Hellesøy, em "The world's most misunderstood collaboration tool" (2014-03-03) ✅🗣️: "If you
think Cucumber is a testing tool, please read on, because you are wrong", e "BDD is not a
tool you can download". A documentação do Cucumber descreve três práticas ✅, nesta ordem:

1. **Discovery:** conversas entre quem imagina e quem entrega o software, até chegar a
   exemplos concretos;
2. **Formulation:** escrever os exemplos juntos, como especificação executável, numa
   linguagem comum;
3. **Automation:** "Taking one example at a time, we automate it by connecting it to the
   system as a test."

A ferramenta só entra no passo 3. Um exemplo genérico, em Gherkin:

```gherkin
Cenário: cupom vencido não dá desconto
  Dado um carrinho de 100 reais
  E um cupom que venceu ontem
  Quando o cliente aplica o cupom
  Então o total continua em 100 reais
```

**Ferramentas** ✅: Cucumber, "available for most mainstream programming languages" (oficial
em JavaScript, Java, Ruby, Kotlin, Scala e C++); behave, "behaviour-driven development,
Python style"; Reqnroll, para .NET; Behat, para PHP.

### Exploratory: aprender e testar ao mesmo tempo

**Exploratory:** "tests are simultaneously designed, executed, and evaluated while the
tester learns about the test object" ✅ (ISTQB §4.4.2), muitas vezes em sessões com tempo
fixo e um **charter**: a missão da sessão ("explorar o pagamento com a
conexão caindo no meio"), não um roteiro. Cem Kaner tem a definição longa, que ele mesmo diz
não ser consenso ✅🗣️ ("Defining Exploratory Testing", 2008). O exploratory é o teste manual
que continua valendo depois que o repetitivo virou código.

> **Caso real.** O sistema tem os três, e o acceptance é o melhor exemplo do estudo.
> - **Acceptance com critério mensurável.** O critério é uma porcentagem dos resultados dentro de uma
>   tolerância, combinada antes. E foi ensaiado **às cegas**: quem revisava marcava a resposta sem ver
>   a do sistema, e um script comparava. O ensaio dá um número para comparar com a meta e mostra que
>   correção vale a pena; "o cliente gostou" não faz isso.
> - **Exploratory.** As mesmas revisões acharam o que nenhuma regra previa: situações do mundo real
>   que o sistema lia como outra coisa. Viraram perguntas e correções da regra, não casos de teste
>   escritos antes.
> - **BDD sem ferramenta.** Não há Gherkin. Mas os testes têm nome de comportamento ("deve falhar a
>   execução e manter o cadastro guardado"), e a documentação descreve cada um na língua do negócio
>   ("toda rota que pede papel recusa quem não tem sessão"). É o espírito do BDD (o comportamento
>   antes do código) sem o Cucumber.

> **Ponte com o embarcado.** Acceptance é o **FAT e o SAT** (o teste de aceite na fábrica e no
> local, com o cliente presente e o critério assinado antes). Exploratory é o engenheiro
> explorando o equipamento na bancada, tentando o que o procedimento não manda.

> **Da pesquisa de IA e testes:** "Manual testing ainda é a última linha de defesa" 🗣️
> (Akita, 2026-06-05), mesmo com agentes e suíte grande.

---

## Testing in production

*(slide 26)*

Nenhum ambiente de teste é igual à produção. Testar em produção, com segurança, é reduzir
o estrago do que escapou dos testes anteriores, não substituí-los.

### Deploy não é release

O conceito central: **deploy** é pôr o código em produção; **release** é o momento em que o
usuário passa a ver a mudança. A feature flag separa os dois. O código sobe desligado, e
liga-se depois, para uma fatia ou para todos. Hodgson chama isso de "separating [feature]
release from [code] deployment" ✅, o princípio de Continuous Delivery que as Release
Toggles implementam. A consequência prática: **voltar atrás é desligar a flag**, em
segundos e sem deploy novo, em vez de reimplantar a versão anterior.

O texto de referência é o de Cindy Sridharan, ["Testing in Production, the safe way"](https://web.archive.org/web/20201203011126/https://copyconstruct.medium.com/testing-in-production-the-safe-way-18ca102d0ef1)
(2018-03-25, lido na cópia do Internet Archive). Ela separa a produção em **três fases: deploy, release e
post-release** ✅. Na última, com a versão já servindo todo mundo, testar se parece menos com teste e mais
com depurar e acompanhar métricas. E ela avisa: "Testing in production is by no means a substitute to
pre-production testing nor is it, by any stretch, easy" ✅.

**São duas técnicas, com alvos diferentes.** Elas podem andar juntas, mas não são a mesma
coisa:

| | Canary release | Feature flag |
|---|---|---|
| O que se controla | quem recebe a **versão nova** | quem vê a **função nova**, dentro da mesma versão |
| Como cresce | poucos usuários, metade, todos | desligada, para alguns, para todos |
| Como se volta atrás | o tráfego volta para a versão antiga ("reroute users back to the old version" ✅) | desliga a flag, sem deploy |
| O que custa | duas versões no ar ao mesmo tempo | um `if` a mais, que precisa ser removido depois |

- **Canary release:** "a technique to reduce the risk of introducing a new software version
  in production by slowly rolling out the change to a small subset of users" ✅ (Danilo
  Sato, martinfowler.com, 2014-06-25).
- **Feature toggle (feature flag):** "allowing teams to modify system behavior without
  changing code" ✅ (Pete Hodgson, martinfowler.com, 2017-10-09). **Cada flag é estoque:**
  "Toggles introduce complexity" ✅, e "Savvy teams view their Feature Toggles as inventory
  which comes with a carrying cost, and work to keep that inventory as low as possible" ✅.
  Flag de release que fica para sempre vira dois sistemas para testar.

### O oracle é a observabilidade

Em produção, quem diz se deu certo não é um assert: é a **observabilidade** (métrica, log e
trace), comparando a fatia nova com a antiga. Erros, latência e um número de negócio
(pedidos, gravações por minuto). Sem ela, canary é só deploy lento: a fatia pequena recebe a
versão nova, e ninguém sabe se piorou.

### Ferramentas

| Para quê | Exemplos ✅ |
|---|---|
| Flags | OpenFeature ("vendor-agnostic, community-driven API for feature flagging", projeto CNCF), Unleash ("Open-source feature management platform") |
| Canary no Kubernetes | Argo Rollouts ("Canary and Blue-Green made easy"), Flagger ("Progressive Delivery Operator for Kubernetes") |

> **Na prática.** Muitos projetos não têm flag nem canary: **deploy é release**.
> - **Voltar atrás é um deploy novo,** o da versão anterior, e não desligar uma flag. É mais lento, e
>   as migrações de banco, aplicadas antes dos serviços, complicam o caminho de volta.
> - **Mesmo assim há teste em produção, à mão:** o roteiro repetido no ambiente novo e as métricas
>   depois de horas no ar. A observabilidade pode ser uma consulta SQL.
> - **Canary não encaixa fácil em consumer de eventos.** Num consumer de Kafka, a "fatia de usuários"
>   vira uma fatia de partições, e as duas versões gravam no mesmo banco: é outro desenho, não um
>   ajuste de rota. Com público pequeno e conhecido, o roteiro em produção cumpre o papel.

> **Ponte com o embarcado.** É o lote piloto antes da produção em série, e o OTA escalonado
> para uma fração da frota antes de liberar para todos. A flag é o parâmetro de configuração
> que liga a função nova sem regravar o firmware.

# Ato 3 — Web e system design

> Aprofundamento de: slides 28–32. Fatos com fonte em `research/sources.md` §4, com a
> data de cada conferência. Legenda: ✅ fonte primária conferida · 📚 livro com autor e ano conferidos, não lido ·
> ⚠️ frágil ou divergente · 🗣️ opinião (com dono).

Os Atos 1 e 2 deram o vocabulário e o catálogo. Este ato aplica tudo numa arquitetura web
comum e responde três perguntas práticas: que teste vai em cada caixa, em que ambiente e em
que momento do pipeline.

**Uma stack concreta, de propósito.** Nos Atos 1, 2, 4 e 5, ferramenta só aparece como
exemplo de vários ecossistemas. Neste ato, não: as ferramentas são de uma stack web em
TypeScript (Vitest, Supertest, MSW, Testcontainers, Playwright), porque mostrar uma stack
inteira de uma vez ensina mais que uma lista. A escolha do teste por caixa vale para
qualquer stack; trocar a stack é trocar os nomes do desenho do slide 30.

---

## Uma arquitetura típica

*(slide 28)*

| Caixa | Papel | Fala com |
|---|---|---|
| webapp + BFF | a interface e o servidor dedicado a ela | api, por HTTP |
| api | regra de negócio e acesso a dados | banco; publica eventos |
| tópico de eventos | o broker (por exemplo Kafka) | quem publica e quem consome |
| consumer de eventos | processa eventos de forma assíncrona | tópico, banco |
| scheduler | dispara jobs por horário | banco ou api |
| banco | o estado (por exemplo Postgres) | api, consumer, scheduler |

**BFF** é o padrão de Sam Newman: "Single-purpose Edge Services for UIs and external
parties" ✅ ("Pattern: Backends For Frontends", 2015-11-18). Um servidor que existe para uma
interface específica e adapta a api ao que ela precisa.

Três jeitos de conversar, três tipos de risco (as três faixas do desenho):

| | Como conversa | O que falha | A pergunta para o teste |
|---|---|---|---|
| **HTTP** (webapp + BFF → api) | pede e espera a resposta | contrato de request e response, timeout, erro | os dois lados concordam? e se o outro demorar ou cair? |
| **Eventos** (api → tópico → consumer) | publica e segue em frente | schema da mensagem, ordem, repetição | a mesma mensagem duas vezes faz estrago? e uma inválida? |
| **Tempo** (scheduler) | o relógio dispara o job | atraso, job em dobro, job que não rodou | e se ele rodar duas vezes? e se o serviço estava parado na hora? |

A diferença de fundo é **quem percebe a falha**. No HTTP, quem chamou recebe o erro na
hora. No evento, quem publicou já foi embora: a falha aparece depois, em outro serviço. No
tempo, ninguém chamou, e o job que não rodou não dá erro nenhum; é preciso dar pela falta.

> **Caso real.** O sistema do [caso real](real-case.md) tem os três jeitos, com duas diferenças para
> o desenho genérico:
> - **Só a api acessa o Postgres.** O consumer e o scheduler não vão ao banco: chamam a api por HTTP.
>   A regra e a escrita ficam num lugar só, e em troca aparece mais uma fronteira HTTP para testar
>   (slide 17).
> - **A api não publica eventos.** Eles chegam de fora. Um dos consumers entrega à api; o outro lê de
>   um tópico, traduz e publica em outro.
>
> E os riscos de eventos e de tempo têm, cada um, o seu teste:
> - **mensagem repetida:** o consumo é "pelo menos uma vez", então o reenvio depois de um restart é
>   esperado, e não pode virar linha nova;
> - **mensagem inválida:** não derruba o lote nem trava o tópico;
> - **o serviço parado na hora do job:** a tarefa do dia roda depois da parada, e é pulada se já
>   rodou;
> - **job em dobro:** uma trava no banco impede duas execuções ao mesmo tempo, e o teste confere que
>   ela é solta quando a conexão cai, e a próxima execução a pega.

> **Ponte com o embarcado.** É um sistema com barramento síncrono (HTTP, como um
> request/response no SPI), filas assíncronas (eventos, como interrupções enfileiradas) e
> um RTC que dispara tarefas (o scheduler).

---

## Que teste vai em cada caixa

*(slide 29)*

| Caixa | Teste principal | Ferramenta | Por quê |
|---|---|---|---|
| webapp + BFF | component e poucos E2E das jornadas críticas | Vitest, Playwright | o E2E é caro: só onde parar o negócio |
| api | integration HTTP; contract com os consumers | Supertest, Pact | o risco é a forma da conversa |
| tópico + consumer | contract do schema; integration com broker real | Pact (message), Testcontainers | o risco é a mensagem mudar sem aviso |
| scheduler | unit da regra; integration do job | Vitest | a regra separada do relógio |
| banco | integration com banco real (migration, SQL) | Testcontainers | mock de banco esconde o SQL errado |

A regra geral: **unit em toda caixa que tem regra; integration e contract onde as caixas se
tocam; E2E só nas jornadas críticas.** É a pirâmide (ou o favo, num sistema com muitos
serviços pequenos) aplicada caixa a caixa.

No desenho do slide, isso vira uma frase: **unit dentro da caixa, integration e contract nas
setas.** A regra mora dentro da caixa, e dá para testá-la sozinha. O que mora na seta (a
forma da conversa, o SQL, o driver) só se testa com os dois lados, ou com um lado e o
contrato do outro. Dois pontos ficaram fora do desenho, para não enchê-lo: o integration com
**broker real**, entre o tópico e o consumer, e o teste de **component** do webapp, que
aparece lá como unit.

Dois cuidados práticos:

- **Relógio injetável.** Job que lê `Date.now()` direto não é testável; job que recebe o
  relógio como dependência é. É um test double de tempo.
- **Idempotência.** Consumer de eventos e scheduler precisam de teste para "a mesma
  mensagem chegou duas vezes" e "o job rodou de novo depois de cair".

> **Caso real.** O sistema caixa a caixa (ordem de grandeza):
>
> | Caixa | O que mais a testa |
> |---|---|
> | webapp + BFF | o roteiro manual, no navegador |
> | api | ~15 testes de integração com o Postgres |
> | consumers | ~50 de módulo, os dos handlers com mensagens reais gravadas |
> | scheduler | uns poucos unit, sobre a hora de rodar |
> | a regra de negócio | ~600 golden e ~60 unit |
>
> - **A regra mora numa biblioteca, não numa caixa.** Ela não aparece no desenho da arquitetura,
>   porque não é um serviço, e tem nove em cada dez testes. Os serviços são finos: recebem, chamam a
>   regra e gravam. Separar a regra do transporte é o que permite testá-la sem subir nada.
> - **O mapa serve para perguntar, não para preencher.** Cada caixa com menos teste que o mapa é uma
>   decisão ou um risco aceito. A que mais merece a pergunta é a seta em que a falha seria
>   silenciosa (slide 17).

> **Ponte com o embarcado.** Dentro da caixa está a regra do firmware, que se testa no host;
> na seta está o barramento. O contract é conferir o quadro contra o protocolo combinado
> (tamanho, ordem dos bytes, CRC); o integration é o driver falando com o periférico de
> verdade; o E2E é o produto montado na bancada.

---

## Ferramentas TypeScript (incl. API testing)

*(slide 30)*

Todo teste tem três papéis, e cada ferramenta ocupa um: **quem roda** o teste, **quem chama**
o código e **quem responde** do outro lado.

| Papel | Ferramenta | O que faz | Fonte |
|---|---|---|---|
| quem roda | **Vitest** (ou Jest) | acha os arquivos, executa, confere os asserts; traz mocks, snapshot e coverage | "Next Generation testing framework" ✅ |
| quem chama | **Supertest** | faz a requisição HTTP à aplicação | "HTTP assertions made easy via superagent" ✅ |
| quem chama | **Playwright** | navegador real, três motores | "One API to drive Chromium, Firefox, and WebKit" ✅ |
| quem responde, de mentira | **MSW** | intercepta a rede e responde no lugar da API externa | "API mocking library for browser and Node.js" ✅ |
| quem responde, de verdade | **Testcontainers** | dependência real e descartável em Docker | "throwaway, lightweight instances of databases, message brokers, web browsers" ✅ |

O Playwright Test é a exceção do desenho: ele "bundles test runner, assertions, isolation,
parallelization" ✅, ou seja, traz o próprio runner. Do Ato 2 vêm Pact (contract), fast-check
(property-based), Stryker (mutation) e k6 (carga).

**MSW × Testcontainers.** MSW é um stub de rede: serve para a API de terceiros que você não
controla e não quer chamar no teste. Testcontainers é a dependência real: serve para o
banco e o broker que são seus e cujo comportamento você precisa testar de verdade.

**API testing** é testar a interface programática direto (regra, formato, código de erro,
autorização), sem passar pela UI. É o meio-termo entre unit e E2E. Dois jeitos de chamar:

- **com porta temporária:** o Supertest. "if the server is not already listening for
  connections then it is bound to an ephemeral port for you so there is no need to keep track
  of ports" ✅. A requisição passa pela rede local;
- **sem porta nenhuma:** o `inject()` do Fastify, que entrega à aplicação uma requisição
  HTTP falsa ("fake HTTP injection" ✅). As rotas, a validação e a autorização rodam; a rede,
  não.

### Como o runner acha os testes

Pelo **nome do arquivo**. O padrão do Vitest é `**/*.{test,spec}.?(c|m)[jt]s?(x)`; o do Jest
aceita também o que estiver em `__tests__` ✅. O arquivo de teste importa o código de `src/`,
o mesmo da produção, e os testes se registram quando o arquivo executa. Daí vêm duas
armadilhas silenciosas:

- **o nome errado:** um `tests/Foo.ts` sem o `.test` nunca roda, e nada avisa. Teste novo se
  confere vendo o nome dele na saída, ou vendo-o falhar uma vez;
- **o verde vazio:** `--passWithNoTests` ("Allows the test suite to pass when no files are
  found" ✅) faz zero testes dar verde. Existe para pacote que ainda não tem teste; o preço é
  que uma pasta renomeada também passa.

> **Caso real.** O sistema tem os três papéis, quase todos com outros nomes:
>
> | Papel | No sistema |
> |---|---|
> | quem roda | Jest, com o SWC traduzindo o TypeScript |
> | quem chama | o `inject()` do Fastify, no teste dos papéis de acesso; o resto chama o caso de uso direto |
> | quem responde, de mentira | dublês com `jest.fn()` nas interfaces da fronteira |
> | quem responde, de verdade | um Postgres do `docker compose` |
>
> - **O que se aprende é o papel, não a ferramenta.** Das cinco do slide, nenhuma está lá (só o Jest,
>   a alternativa ao Vitest), e os três papéis estão preenchidos.
> - **Postgres fixo × descartável.** O do `docker compose` é mais simples e sobe uma vez só, mas o
>   estado fica entre uma rodada e outra: cada teste limpa o que grava, e alguém tem que lembrar de
>   aplicar a migração nova. O Testcontainers cria um banco novo e paga o tempo de subida.
> - **Cuidado com o verde vazio:** com `--passWithNoTests`, um pacote sem teste nenhum também passa.
>   O verde dele diz que os tipos e o lint passaram, só isso.
> - **O Stryker com o Jest** reaproveita o `jest.config.ts` do pacote e só restringe o `testMatch`, no
>   `stryker.config.json`. O lab deste estudo usa o runner do Vitest.

> **Ponte com o embarcado.** Quem roda é o Unity ou o CppUTest; quem chama é o teste no host;
> quem responde é o fake da HAL (de mentira) ou a placa na bancada (de verdade). E a armadilha
> do nome tem parente: no Unity puro, um teste escrito e não chamado com `RUN_TEST` também
> nunca roda.

---

## Ambientes

*(slide 31)*

| Ambiente | Pergunta | O que roda | Dados |
|---|---|---|---|
| Local | meu código funciona? | unit, integration com containers | inventados |
| QA / preview | esta mudança, sozinha, funciona? | E2E da mudança, exploratory | inventados |
| Staging | o deploy funciona como em produção? | smoke, E2E, carga, DAST | parecidos com os reais |
| Produção | funciona para quem usa? | canary, smoke, observabilidade | reais |

Da esquerda para a direita, duas coisas crescem juntas: a semelhança com o real e o custo da
falha. Na máquina, só você vê o erro; em produção, quem vê é o usuário. Por isso cada defeito
deve ser pego o mais à esquerda possível, e o que sobra para a direita é o que só o ambiente
real mostra.

**Os nomes variam de empresa para empresa.** Há quem chame de QA o que aqui é staging, e quem
tenha um ambiente só para os dois. O que vale é a pergunta que ele responde. Preview (review
app por pull request) deixa o QA testar a mudança isolada antes do merge.

**Por que o ambiente precisa ser parecido.** Staging só vale o quanto se parece com produção:
versão, configuração, volume e forma dos dados.

- **Twelve-Factor App, fator X:** "Keep development, staging, and production as similar as
  possible" ✅. O exemplo do que evitar é usar SQLite na máquina e PostgreSQL em produção: as
  pequenas incompatibilidades entre os dois só aparecem depois do deploy.
- **Fowler:** "we want to set up our test environment to be as exact a mimic of our production
  environment as possible" ✅, com o mesmo banco, na mesma versão.

> **Na prática.** Um time pequeno costuma ter três ambientes: a máquina, o QA e a produção, sem
> staging.
>
> - **O QA acumula dois papéis:** testar a mudança e ensaiar o deploy. Funciona; o preço é que uma
>   mudança em teste e um ensaio de versão disputam o mesmo lugar.
> - **Dados "limpos demais" têm remédio:** testar com mensagens reais gravadas, sem dado pessoal. É uma
>   resposta à crítica do Akita, logo abaixo.
> - **Ler do ambiente compartilhado, gravar só no próprio.** Em desenvolvimento, um consumer group
>   separado evita tirar mensagens do serviço que roda no QA. Teste que grava e apaga nunca roda
>   contra um ambiente compartilhado.
> - **Monte uma vez e promova a mesma imagem.** Se a imagem da produção é montada de novo a partir da
>   release, o que foi testado não é exatamente o que sobe.

> **Ponte com o embarcado.** É a escada simulador no host, placa de desenvolvimento, bancada
> com o hardware final e campo. A pergunta muda em cada degrau do mesmo jeito, e a placa de
> desenvolvimento tem o defeito do staging: parecida com o produto, mas não igual (outra
> fonte, outra antena, outro ruído). Montar a imagem de novo equivale a recompilar o firmware
> depois da homologação: o binário que vai a campo não é o que passou na bancada.

> **Da pesquisa de IA e testes:**
> - Staging usa dados de teste, e dados de teste são "limpos demais"; por isso o Akita
>   mantém um modo de integração, na própria máquina, com dados e APIs reais 🗣️ (2026-02-20).
> - **Realista não quer dizer copiado.** Não é contradição, são dois lugares: "O Integration Environment
>   Não É Staging" 🗣️ (mesmo post). Para o staging, um servidor que fica no ar, ele pede infraestrutura idêntica à da produção
>   e "Dados 100% sintéticos": usuários e pedidos verossímeis, sem dado pessoal nem chave de produção, e
>   pagamento e e-mail trocados por mocks 🗣️ ([2026-12-03](https://www.akitaonrails.com/2026/12/03/checando-seguranca-de-seus-web-apps-com-artex/)).
> - "nenhum agente de IA deve ter acesso a produção. Nunca." e "Agente em staging, por
>   outro lado, eu defendo." 🗣️ (Akita, 2026-07-11). O assunto é do Ato 4
>   (`04-agentic-coding.md`).

---

## CI como gate

*(slide 32)*

**Continuous Integration**, na definição de Fowler: cada pessoa integra as mudanças "at
least daily", e "Each of these integrations is verified by an automated build (including
test) to detect integration errors as quickly as possible" ✅ ("Continuous Integration",
versão de 2024-01-18).

O **deployment pipeline** resolve o conflito entre feedback rápido e teste completo:
"breaking up your build into stages. Each stage provides increasing confidence, usually at
the cost of extra time. Early stages can find most problems yielding faster feedback" ✅
(Fowler, "DeploymentPipeline", 2013-05-30).

| Momento | O que roda | Tempo | Bloqueia? |
|---|---|---|---|
| Pull request | lint, typecheck, unit, SAST, SCA | segundos a minutos | sim: não faz merge |
| Merge na main | integration, contract, E2E crítico | minutos | sim: não faz deploy |
| Staging | smoke, E2E, DAST, carga | minutos a horas | sim: não promove |
| Produção | canary, smoke, alertas | contínuo | rollback ou flag desligada |

Vermelho em qualquer estágio para a linha: é isso que faz do pipeline um **gate**, e não um
relatório.

### O que é o CI a cada commit

Um servidor (GitHub Actions, GitLab CI, Jenkins) reage a cada push: pega o código, numa
máquina limpa, monta tudo do zero e roda os testes. Três coisas mudam em relação a rodar na
própria máquina:

- **a máquina é limpa:** o que só funciona por causa de um arquivo esquecido ou de uma versão
  instalada à mão falha ali;
- **o código já está junto com o dos outros:** num pull request, o GitHub Actions roda por
  padrão sobre o resultado do merge com a `main` ✅, e não só sobre o branch;
- **ninguém precisa lembrar:** com o check marcado como obrigatório, o vermelho impede o
  merge ("Required status checks must have a successful, skipped, or neutral status before
  collaborators can make changes to a protected branch" ✅).

**O hook confere o seu trabalho; o CI confere o trabalho do time, já junto.** O hook (de git
ou do agente) roda na sua máquina e dá o retorno mais rápido, mas pode ser pulado e só vê o
seu código. Os dois se somam: o hook evita mandar vermelho, o CI garante que o vermelho não
entra.

**Por que "minutos".** O primeiro estágio tem que ser rápido, senão ninguém espera por ele e
o gate vira sugestão. A referência é o build de dez minutos do XP: "For most projects,
however, the XP guideline of a ten minute build is perfectly within reason" ✅ (Fowler, 2024).
O preço é assumido: o commit build "will take a number of shortcuts that will reduce the
ability to detect bugs", e o segundo estágio, com banco real, "might take a couple of hours to
run" ✅.

**Uma ressalva sobre o nome.** Para o Fowler, CI é só o build da `main`: "Only once this
integration build is green can the developer consider the integration to be complete" ✅. Rodar
o servidor nos branches ajuda, mas "that's not the same as Continuous Integration" ✅, porque
o ponto é todos integrarem num branch só, todo dia. O uso comum hoje, e o do slide, é mais
largo: chama de CI o check do pull request.

> **Na prática.** Imagine um projeto com um comando único de "pronto" (typecheck, lint e testes), que
> cada um roda na própria máquina antes do pull request, e sem CI.
>
> - **O que isso não pega:** dois pull requests verdes que quebram quando se juntam; uma verificação
>   esquecida; algo que só funciona naquela máquina.
> - **O que falta é pouco:** um job com `npm ci`, um Postgres com as migrações e o mesmo comando. Com
>   uma suíte de 2 minutos, fica bem dentro dos dez do Fowler.
> - **O comando único é a parte difícil, e já está pronta.** O CI só precisa chamá-lo.

> **Ponte com o embarcado.** É a linha de produção com estações de teste cada vez mais caras:
> ICT (in-circuit test) barato para tudo, teste funcional para o que passou, burn-in para
> amostra. Reprovou numa estação, a placa não segue.

> **Da pesquisa de IA e testes:** o Akita relata um pipeline de cerca de 22 s em todo commit
> (RuboCop, bundler-audit, Brakeman, testes) que pegou bug real "mais de 50 vezes" num
> projeto de 2026. É claim dele, n = 1 ✅🗣️ (2026-02-20). Nos repos dele de 2026, o CI roda em
> todo push e PR com format, lint, security scan e suíte ✅.

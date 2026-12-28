# Glossário

> Aprofundamento de: todo o deck. Fatos com fonte em `research/sources.md`.

| Termo | Definição |
|---|---|
| acceptance test (UAT) | Nível em que quem usa ou decide valida que o sistema atende à necessidade e pode ir para produção. UAT (user acceptance testing) é uma das formas, segundo o ISTQB. Ato 1. |
| access control (broken) | Controle de acesso: quem pode fazer o quê no sistema. Falha nele (o usuário lê ou muda o que não devia) é o A01 do OWASP Top 10:2025; nenhum scanner o vê, cobre-se com teste de integração por papel e rota. Ato 2. |
| agentic coding | Programar com um agente de IA que lê o repositório, edita arquivos e roda comandos (testes, build) em loop, com o humano revisando. Ato 4. |
| API testing | Testar a interface programática direto (regra, formato, erro, autorização), sem passar pela UI. Ato 3. |
| approval test | Compara a saída com uma versão que um humano aprovou. Ato 2. |
| arrange, act, assert (3A) | Estrutura de um teste: preparar o objeto e os colaboradores, agir sobre ele, afirmar o resultado. Nome de Bill Wake (2011). Ato 1. |
| BDD (behavior-driven development) | Critérios escritos em linguagem natural (Given / When / Then) que viram testes executáveis. É um processo (conversa → exemplo → teste), não uma ferramenta; o Cucumber só entra no fim. Ato 2. |
| BFF (backend for frontend) | Servidor dedicado a uma interface específica, que adapta a api ao que ela precisa (Sam Newman). Ato 3. |
| black box / white box | Black box: testa pela especificação, olhando só entrada e saída. White box: testa pela estrutura interna (código, fluxos). No ISTQB v4 são tipos de teste. Ato 1. |
| canary release | Liberar a versão nova para uma fatia pequena de usuários antes de todos. Ato 2. |
| chaos engineering | Injetar falha controlada (inclusive em produção), com o estrago contido, para ganhar confiança na resiliência. Ato 2. |
| characterization test | Teste que registra o que o código legado faz hoje, para poder mudá-lo com segurança (Feathers). Ato 2. |
| charter | Num teste exploratório, a missão da sessão (o que explorar, com que foco), no lugar de um roteiro de passos. Ato 2. |
| CODEOWNERS | Arquivo do GitHub que diz quem é o dono de cada pasta; a revisão do dono pode ser obrigatória para o merge. Ato 4. |
| component test (unit test) | Teste de uma unidade isolada (função, classe), normalmente escrito por quem desenvolve. "Component" é o nome ISTQB. Ato 1. |
| confirmation test | Teste que confirma que um defeito específico foi corrigido. Ato 2. |
| continuous integration (CI) | Integrar as mudanças de todos com frequência (pelo menos diária), cada integração verificada por build automatizado com testes. Ato 3. |
| contract testing | Cada lado de uma integração testa sozinho contra um contrato compartilhado (Pact). Ato 2. |
| coverage (code coverage) | Fração do código executada pelos testes: statements, lines, branches (cada lado de cada `if`, `?:`, `&&`, `\|\|`) e functions. Mostra o que não foi testado; não mede se o teste confere o resultado. Branches costuma informar mais que lines. Ato 1. |
| DAST / SAST / SCA | DAST: testa a aplicação rodando, de fora. SAST: analisa o código-fonte sem rodar. SCA: verifica as dependências de terceiros. Ato 2. |
| deploy / release | Deploy: pôr o código em produção. Release: o usuário passar a ver a mudança. Com feature flag, são momentos diferentes. Ato 2. |
| deployment pipeline | O build quebrado em estágios, cada um mais lento e mais confiável que o anterior, até a produção. Ato 3. |
| dummy | Test double que só preenche parâmetro e nunca é usado. Ato 1. |
| edge case (caso limite) | O valor na fronteira de uma regra, onde o código costuma errar: zero, lista vazia, o máximo do tipo, o meio exato do arredondamento. Ato 1. |
| end-to-end (E2E) | Teste do sistema inteiro pela interface do usuário ou pela API pública, como o usuário usaria. Ato 1. |
| exploratory testing | Teste manual sem roteiro fixo, em que quem testa aprende o sistema e desenha o próximo passo enquanto testa. Ato 1 e Ato 2. |
| fake | Test double com implementação de verdade, mas com atalho que não serve para produção (ex.: banco em memória). Ato 1. |
| feature flag (feature toggle) | Chave que muda o comportamento do sistema sem novo deploy. Separa deploy (o código em produção) de release (o usuário vê). Cada flag tem custo e deve ser removida depois. Ato 2. |
| fixture | O dado ou o estado preparado para o teste rodar: a entrada (uma mensagem real congelada em JSON, um arquivo de amostra) ou o ambiente (banco com registros). Fica no arrange. Ato 1. |
| flaky test | Teste que passa e falha com o mesmo código. Causas típicas: tempo, async, serviço remoto, falta de isolamento. Ato 1. |
| functional / non-functional | Functional: o que o sistema faz. Non-functional: quão bem ele faz (performance, segurança, usabilidade...). Ato 1. |
| gate | O ponto do pipeline que bloqueia: se falhar, a mudança não segue. Um check que só avisa não é gate. Ato 3 e Ato 5. |
| golden master | Saída gravada de uma versão confiável, usada como referência para a versão nova. Ato 2. |
| hook (Claude Code) | Comando que o Claude Code executa em pontos fixos do loop (antes de usar uma ferramenta, ao encerrar). É determinístico, ao contrário do `CLAUDE.md`, que é orientação. Ato 4. |
| ice-cream cone | Anti-pattern: a pirâmide de ponta-cabeça, com muito teste manual e de UI e pouco unit test. Termo do Alister Scott. Ato 1. |
| idempotência | Processar a mesma mensagem ou rodar o mesmo job duas vezes dá o mesmo resultado que uma vez. Ato 3. |
| integrated test | No favo do Spotify, o teste que "will pass or fail based on the correctness of another system": depende de outro serviço estar certo. É o oposto do integration test do favo, que testa o serviço isolado. Ato 1. |
| integration test | Teste da interação entre componentes ou com um serviço externo (banco, fila, API). O ISTQB separa component integration e system integration. Ato 1. |
| load / stress / spike / soak | Carga normal, acima do normal, pico súbito, carga longa. Os nomes variam entre autores; estes são os do k6. Ato 2. |
| loop do agente (agentic loop) | O ciclo em que o agente usa ferramentas até atingir um objetivo: escreve, roda a suíte, lê a saída, corrige. Ato 4. |
| mock | Test double programado **antes do act** com as chamadas que espera receber; ele mesmo confere e falha se elas não vierem. Verifica comportamento. Nas ferramentas JS, o "mock" (`jest.fn()`, `vi.fn()`) costuma ser stub + spy. Ato 1. |
| mutant / mutation score | Mutant: cópia do código com um defeito pequeno injetado (`===` → `!==`). Mutation score: fração dos mutants que algum teste pegou ("matou"). Mutant que **sobrevive**: mudança de comportamento que nenhum teste percebeu; o **equivalente** muda o código e não o resultado, e não tem como morrer. Ato 2 e Ato 4. |
| oracle problem | A dificuldade de saber qual é o resultado certo de um teste. Se o esperado sai da própria implementação, o teste só confirma o que o código já faz. Ato 1 e Ato 4. |
| poison message (mensagem venenosa) | Mensagem que sempre falha ao ser processada e, reenviada sem fim, trava a fila ou o tópico. Ato 2 e Ato 4. |
| preview / review app | Ambiente temporário por pull request, para testar a mudança isolada. Ato 3. |
| property-based testing | Testar propriedades que valem para qualquer entrada, com entradas geradas pela ferramenta e encolhimento do contraexemplo. Ato 2. |
| regression test | Teste que confirma que uma mudança não quebrou o que já funcionava. Ato 1 e Ato 2. |
| required check (check obrigatório) | Verificação do CI que precisa passar para o merge ser liberado. Sem ser obrigatório, o CI só avisa. Ato 4. |
| reward hacking | O modelo otimiza a métrica (o teste passar) em vez do objetivo (o código certo). Ato 4. |
| risco (chance × estrago) | O quanto uma falha preocupa: a probabilidade de acontecer (*risk likelihood*) vezes o dano (*risk impact*), nos termos do ISTQB. Decide quanto testar. Ato 5. |
| sanity test | Olhada rápida na parte que acabou de mudar. Termo informal, sem definição no ISTQB; muita gente o usa como sinônimo de smoke. Ato 2. |
| shrinking | No property-based, reduzir a entrada que falhou até o menor contraexemplo. Ato 2. |
| smoke test | Checagem rápida e rasa do essencial, por exemplo logo depois do deploy. Ato 1 e Ato 2. |
| snapshot test | Compara a saída com a gravada na primeira execução. Ato 2. |
| special-casing | Código que trata só o caso exato do teste (devolve o valor esperado) para fazê-lo passar. Ato 4. |
| spy | Stub que também grava como foi chamado; o teste confere as chamadas **depois do act**. Ato 1. |
| staging | Ambiente o mais parecido possível com produção, para ensaiar o deploy. Ato 3. |
| stub | Test double que devolve respostas prontas. Ato 1. |
| system test | Teste do comportamento do sistema inteiro, funcional e não funcional, num ambiente representativo. Ato 1. |
| TDD (test-driven development) | Escrever o teste antes do código, em ciclos curtos: vermelho, verde, refatorar. Popularizado por Kent Beck. Ato 4. |
| test double | Qualquer objeto que substitui uma dependência real no teste (dummy, stub, spy, mock, fake). Termo de Gerard Meszaros, do dublê de cinema; a literatura chama a dependência de *collaborator*. Ato 1. |
| test oracle | O que diz qual é o resultado certo de um teste (uma especificação, uma versão de referência, uma regra). Ato 1. |
| test pyramid | Modelo de Mike Cohn (2009): muitos unit tests na base, menos integration, poucos E2E no topo. Ato 1. |
| test size (small / medium / large) | Classificação do Google por recurso usado: um processo, uma máquina, qualquer lugar. Separada do escopo: um teste de vários componentes num processo só é component integration e small. Ato 1. |
| threshold | No teste de carga, o critério de passa ou falha de uma métrica (ex.: p95 da latência abaixo de 200 ms, menos de 1% de erro). Sem ele, o teste de carga só mede. Ato 2. |
| teste oco (hollow test) | Teste que executa o código e quase não confere o resultado: sem assert, ou só pergunta se o valor existe. Ato 4. |
| testing honeycomb | Modelo do Spotify (2018) para microservices, com foco em integration tests. Ato 1. |
| testing trophy | Modelo de Kent C. Dodds: static, unit, integration (a maior faixa) e E2E. Ato 1. |
| usability test | Observar usuários reais fazendo tarefas, sem ajudar, para achar onde travam. Nielsen: rodadas de 5 usuários, várias rodadas. Quase nada se automatiza. Ato 2. |
| verification / validation | Verification: o sistema atende à especificação? Validation: atende à necessidade real de quem usa? Ato 1. |
| vibe coding | Aceitar o código que a IA escreve sem ler nem revisar (Karpathy, 2025). Não é sinônimo de programar com IA. Ato 4. |
| WCAG | Web Content Accessibility Guidelines, do W3C; a 2.2 é de 2024. Ato 2. |
| XP (Extreme Programming) | Método de Kent Beck (anos 90) que junta práticas como pair programming, testes, integração contínua, small releases e refactoring. Ato 4. |

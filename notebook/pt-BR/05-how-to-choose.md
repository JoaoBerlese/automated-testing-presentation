# Ato 5 — Como escolher

> Aprofundamento de: slides 40–41 e o encerramento (o último slide). Fatos com fonte em
> `research/sources.md`. Legenda: ✅ fonte primária conferida · ⚠️ frágil ou divergente ·
> 🗣️ opinião (com dono).

O objetivo do estudo era **saber escolher a ferramenta e a quantidade certas para cada
situação**. Este ato é a síntese. Os modelos daqui (a matriz e as perguntas)
são **enquadramento deste estudo** 🗣️: juntam o que os Atos 1 a 4 mostraram, mas não são de
um autor específico.

---

## Risco × custo

*(slide 40)*

Não dá para testar tudo, e isso é princípio, não falta de disciplina: "Exhaustive testing is
impossible. Testing everything is not feasible except in trivial cases" ✅ (ISTQB CTFL v4.0.1,
§1.3). Então a pergunta deixa de ser "quanta coverage?" e vira **"onde o meu esforço de teste
rende mais?"**. A resposta cruza dois lados.

**O risco da falha** é **chance × estrago**. O ISTQB usa os mesmos dois fatores: *risk
likelihood* (a probabilidade) e *risk impact* (o dano); juntos, eles dão o nível do risco ✅
(§5.2.1).

| Aumenta a chance de quebrar | Aumenta o estrago |
|---|---|
| código que muda toda semana | dinheiro: cobrança, cálculo, pagamento |
| regra com muitas condições | dado perdido, corrompido ou vazado |
| lugar onde o time já errou | segurança e permissão |
| integração com sistema de fora | reputação e confiança de quem usa |
| código que ninguém mais entende | **tempo até perceber**: a falha silenciosa custa mais |

Os dois fatores importam. Só pelo estrago, a gente testaria a fundo até um cálculo estável há
anos; só pela chance, testaria a fundo um texto de tela que muda todo dia.

**O custo do teste** é escrever, rodar e manter:

- escrever: quanto esforço para montar o cenário;
- rodar: tempo de CI, infraestrutura (containers, navegadores, ambiente);
- manter: o teste quebra quando a implementação muda sem bug (mock demais), ou fica flaky.

| | Teste barato | Teste caro |
|---|---|---|
| **Risco alto** | **Teste a fundo:** cálculo, dinheiro, permissão. Unit e property-based, com mutation testing nesses módulos. **Comece aqui.** | **Poucos e escolhidos:** E2E só nas jornadas críticas, contract nas fronteiras, canary, revisão humana. |
| **Risco baixo** | **Teste o básico:** unit da regra, sem cerimônia. | **Não automatize:** exploratory, observabilidade e corrigir rápido. |

**Por que começar em cima, à esquerda?** É o maior risco coberto por hora de trabalho. A regra
que mexe com dinheiro costuma dar para isolar numa função pura, e aí o teste custa
milissegundos. Se o teste do que é arriscado está caro, vale perguntar se o código dá para
separar: muitas vezes o quadrante muda com um refactoring.

**Teste não é a única ferramenta.** No quadrante "risco alto, teste caro", às vezes a
resposta é outra técnica:

- o tipo (TypeScript estrito), que elimina classes inteiras de erro;
- a observabilidade, que encurta o "tempo até perceber";
- o rollback ou a feature flag, que encurta o "tempo até corrigir";
- a verificação formal na fronteira mais crítica.

Kent Beck, autor de *Test-Driven Development: By Example*, respondendo "quão fundo vão seus unit tests?" em 2008: "I get
paid for code that works, not for tests, so my philosophy is to test as little as possible
to reach a given level of confidence" ✅🗣️. Ele diz que não testa o tipo de erro que não
costuma cometer, toma cuidado extra com "logic with complicated conditionals" e, em time,
testa com cuidado o código que o time "collectively, tend to get wrong" (Stack Overflow,
2008-09-30). É a **chance** da matriz, dita por quem escreveu o livro do TDD: testar mais onde
se costuma errar.

### Coverage e mutation como gate?

Um gate é o que bloqueia o merge. A tentação é pôr um número: "abaixo de 80% de coverage não
entra". A resposta deste estudo é **não como mínimo do projeto** 🗣️. O número mede o meio, e
quem é cobrado por ele aprende a subir o número (é o reward hacking do slide 36, feito por
gente).

| | Para que serve | Como usar |
|---|---|---|
| **Coverage** | achar o que **não** foi testado | olhar no diff do pull request; perguntar "por que isto ficou de fora?" |
| **Mutation score** | achar teste que roda e não confere | à mão nos módulos críticos, ou só nas linhas alteradas |
| **Teste vermelho** | dizer que algo quebrou | **este bloqueia o merge** |

- **No Google, coverage:** "There is no 'ideal code coverage number' that universally applies to
  all products", sem "broad top-down mandates". O olhar por commit vale mais que o total ✅
  (Arguelles, Ivanković e Bender, 2020).
- **No Google, mutation:** os mutants aparecem na **revisão de código**, só nas linhas que
  mudaram e "at most one mutant" por linha, para não afogar quem revisa ✅ (Petrović e Ivanković,
  ICSE-SEIP 2018). É comentário para uma pessoa decidir, não bloqueio por nota.

> **Caso real.** A estratégia de testes do sistema do [caso real](real-case.md) se chama, literalmente,
> "**o mínimo, pelo risco**", e foi escrita antes do código. Na matriz:
>
> | Quadrante | O que ele tem |
> |---|---|
> | risco alto, teste barato | o golden da regra (a tradução do Python para o TypeScript) e os unitários só nas armadilhas da tradução: fuso, arredondamento, empates |
> | risco alto, teste caro | poucos testes de integração, com o Postgres local, e o ponta a ponta **manual**, antes de cada implantação |
> | risco baixo, teste barato | quase nada: não se cria teste fora dessas camadas |
> | risco baixo, teste caro | nenhum teste de layout, por decisão escrita: a tela se confere no navegador |
>
> **Onde mora o risco dele?** Na tradução: a regra já funcionava em Python, e o perigo era o TypeScript
> dar outro número sem ninguém perceber. É estrago alto (o resultado errado parece certo) com chance
> alta (os dois arredondam de jeitos diferentes). Por isso o golden vem primeiro, com cerca de 80% dos
> testes. Ele é barato de escrever e de manter, porque um script gera os casos; de rodar, não: é o mais
> lento da suíte. O custo tem três partes, e aqui duas pesaram mais que a terceira.
>
> **Coverage não é gate lá,** de propósito: mede-se à mão, e o motivo está escrito, "diz que a linha
> rodou, e não que um teste falharia".

> **Ponte com o embarcado.** É o FMEA: severidade × ocorrência define onde a verificação aperta. O
> FMEA tem um terceiro fator, a **detecção** (a chance de perceber a falha antes do cliente), que
> aqui aparece como "tempo até perceber".

> **Da pesquisa de IA e testes:** "você prova a fronteira onde o erro é catastrófico, e deixa
> o resto com teste" 🗣️ (Akita, 2026-10-24, sobre prova formal × teste).

---

## Antes de escrever o teste, quatro perguntas

*(slide 41)*

A matriz decide onde investir no projeto inteiro. No dia a dia, chega **uma mudança**, e a
dúvida é outra: que teste eu escrevo para isto? Quatro perguntas, com o exemplo de um desconto
novo na compra:

1. **O que dói se quebrar?** Decide **quanto** testar (slide 40). No desconto: cobrar errado, do
   cliente ou da loja. Risco alto, então vale testar a fundo.
2. **Onde dá para pegar mais cedo?** Decide o **nível** (slides 10, 11 e 29). A conta do desconto
   é uma função pura: unit test, com os limites (0%, 100%, o centavo que sobra no
   arredondamento, o cupom vencido hoje). A chegada do valor na cobrança é outra coisa: um
   integration ou contract test na fronteira, e o E2E que a compra já tem.
3. **De onde vem o esperado?** Decide **se o teste prova algo** (slides 7, 19 e 36). Da regra
   escrita pelo negócio, com um exemplo calculado à mão. Nunca do que o código novo devolveu. É a
   pergunta que o agentic coding deixou mais importante: se o agente escreve o código e o teste, o
   valor certo precisa vir de fora dele.
4. **O que vai quebrar sem ter bug?** Decide o **custo de manter** (slides 8, 12 e 14). O teste
   que confere "chamou `calcularDesconto` uma vez" quebra num refactoring que não mudou nada. O
   que confere "100 com 10% dá 90" só quebra se a conta mudar.

**A regra do nível tem dono:** "Push your tests as far down the test pyramid as you can" ✅
(Vocke, 2018). E a companheira dela, para quando um bug escapa: "If a higher-level test spots an
error and there's no lower-level test failing, you need to write a lower-level test" ✅. O bug
achado em cima é um pedido de teste embaixo.

**Teste repetido também custa.** Dez dias depois daquela reescrita (Ato 2, golden master), o Akita apagou
"mais de mil linhas de testes unitários internos que só repetiam o que a suíte de integração HTTP já
cobria" 🗣️ ([2026-12-20](https://www.akitaonrails.com/2026/12/20/frank-mega-de-ruby-on-rails-a-rust-topcoat-licoes-aprendidas/)). Não contradiz o Vocke: o unit test vale quando pega **mais cedo ou mais
preciso** o que o de cima pegaria. Se só confirma a mesma coisa, é mais um teste para mudar a cada
refactoring. É um app pequeno, de uma pessoa: serve de exemplo, não de regra.

> **Caso real.** As quatro perguntas na mensagem que travava o tópico (slide 37):
> 1. **O que dói?** O consumer tenta a mesma mensagem para sempre, o consumo para e a tela passa a mostrar
>    dado velho. Risco alto.
> 2. **Onde pegar mais cedo?** Na validação da mensagem, com ela entregue direto ao handler: sem Kafka, em
>    milissegundos.
> 3. **De onde vem o esperado?** Do limite do `Date` do JavaScript (8,64e15 ms), um fato de fora do código:
>    acima dele, a mensagem é inválida.
> 4. **O que quebra sem bug?** Pouco: o teste entrega uma mensagem e confere se ela é recusada, sem olhar
>    como.
>
> E uma quinta, que vale sempre: **onde mais isso pode acontecer?** O segundo consumer tinha o mesmo
> limite, e ganhou o mesmo teste.

> **Ponte com o embarcado.** São as perguntas de um plano de verificação: a severidade, em que
> etapa dá para pegar (host, bancada, linha), qual é o instrumento de referência e quanto custa
> manter o setup de teste.

---

## Encerramento

*(encerramento, o último slide)*

"O teste certo, no lugar certo, na medida certa":

- **certo:** confere o que a regra manda, não o que o código faz;
- **no lugar:** o nível mais baixo que pega o erro;
- **na medida:** mais onde o risco é alto.

O deck em cinco linhas, uma por ato:

1. **Fundamentos:** todo time já testa; automatizar muda a frequência, e a pirâmide é sobre custo.
2. **Além da pirâmide:** cada técnica responde uma pergunta que o nível do teste não responde.
3. **Web e system design:** unit dentro da caixa, integration e contract nas setas, e cada estágio
   do pipeline impede uma coisa.
4. **Agentic coding:** o teste permite ao agente se corrigir, e por isso precisa de proteção.
5. **Como escolher:** risco alto e teste barato primeiro.

O adendo de embarcado, na próxima versão, mostra a mesma ideia com hardware embaixo.

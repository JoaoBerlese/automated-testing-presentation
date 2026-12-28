# O caso real

> Anexo dos Atos 1 a 5. Os blocos `> **Caso real.**` do caderno falam todos deste sistema.

Um **sistema web orientado a eventos**, em produção, feito por um desenvolvedor com um agente de
código. Nome, negócio e detalhes de operação ficam de fora de propósito; aqui interessa o que ele
ensina sobre teste.

## O sistema

| Peça | O que faz |
|---|---|
| webapp + BFF | as telas, a sessão e os papéis de acesso |
| api | aplica a regra e é a única que fala com o banco |
| dois consumers | leem eventos do Kafka; um entrega à api, o outro traduz e publica em outro tópico |
| scheduler | dispara as tarefas por tempo |
| Postgres | guarda o resultado |
| biblioteca da regra | a regra de negócio, sem rede nem banco |

Tudo em TypeScript, num repositório só. A regra nasceu num **protótipo em Python**, validado à mão
sobre dias reais, e foi traduzida. É daí que vem o maior risco: a tradução dar outro número sem
ninguém perceber.

## A suíte

São uns 700 testes, e a forma dela responde a esse risco:

| Família | Quantos | O que protege |
|---|---:|---|
| golden | ~600 | a tradução: a saída do TypeScript tem que ser a do Python |
| unitário | ~70 | as armadilhas da tradução: arredondamento, fuso, empates |
| módulo | ~50 | os consumers, com mensagens reais gravadas |
| integração | ~15 | o que só o Postgres de verdade mostra |
| roteiro manual | 1 | o ponta a ponta, antes de cada implantação |

## Onde ele aparece

| Lição | Onde |
|---|---|
| a comparação que já era teste, sem o nome | Ato 1, slide 4 |
| a queda de conexão que nenhum mock mostraria | Ato 1, slide 11 |
| 100% de coverage com 40% de mutation score | Ato 1, slide 14 |
| o golden master e as regras que o protegem | Ato 2, slide 19 |
| os sobreviventes que pediram teste | Ato 2, slide 20 |
| a mensagem que travava o tópico | Ato 4, slide 37, e a síntese no Ato 5 |
| a trava exagerada que ensinou a contornar | Ato 4, slide 38 |

## Como ler os números

- **Contagem é ordem de grandeza;** muda a cada semana e não ensina nada pela precisão.
- **Porcentagem é medida** (coverage e mutation score), porque nela o número é a lição.
- **`> **Na prática.**`** é uma situação comum em muitos projetos, contada em forma genérica.

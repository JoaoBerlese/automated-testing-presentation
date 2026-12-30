---
marp: true
theme: testing
paginate: true
html: true
title: Testes automatizados — o que, como e quanto testar
description: Estudo e apresentação de referência sobre testes automatizados: arquitetura de testes, tipos, web, agentic coding e como escolher.
---

<!-- _class: title -->
<!-- _paginate: false -->

<div class="eyebrow">Estudo de referência · Dezembro de 2026</div>

# Testes automatizados

## O que, como e quanto testar

<div class="barra"><span class="unit"></span><span class="integ"></span><span class="e2e"></span></div>

<!--
Caderno: notebook/pt-BR/README.md

- A barra da capa é a pirâmide deitada: muito unit, menos integration, pouco E2E.
- As três cores valem para o deck inteiro: petróleo = unit, roxo = integration, magenta = E2E. Verde e vermelho ficam para o resultado: passou, falhou.
-->

---

<!-- _class: mapa -->

<div class="eyebrow">O mapa</div>

# Cinco atos, do vocabulário à escolha

<div class="atos">
  <div class="ato-card"><b>1 · Fundamentos</b>o vocabulário, a pirâmide<br>e para que serve cada camada</div>
  <div class="ato-card"><b>2 · Além da pirâmide</b>contract, property-based,<br>golden master, mutation…</div>
  <div class="ato-card"><b>3 · Web e system design</b>que teste vai em cada caixa<br>da arquitetura</div>
  <div class="ato-card"><b>4 · Agentic coding</b>o teste quando quem escreve<br>o código é um agente</div>
  <div class="ato-card cobre"><b>5 · Como escolher</b>risco × custo:<br>a medida certa</div>
  <div class="ato-card futuro"><b>Adendo · Embarcado</b>na próxima versão: simulação,<br>HIL, bancada e campo</div>
</div>

<!--
Caderno: notebook/pt-BR/README.md

- O objetivo não é decorar ferramenta: é saber escolher o teste certo para cada risco.
- O eixo é o mundo web. O adendo, previsto para a próxima versão, mostra a mesma ideia com hardware embaixo; até lá, as pontes com o embarcado estão nestas notas.
-->

---

<!-- _class: ato -->
<!-- _paginate: false -->

<div class="numero">1</div>

# Fundamentos

O vocabulário comum, a pirâmide e para que serve cada camada.

<!--
Caderno: notebook/pt-BR/01-fundamentals.md

- Este ato dá nome ao que o time já faz: o que é um teste, em que nível ele roda e quanto custa.
- O fio é o custo do feedback: quanto mais cedo e mais barato o teste, mais vezes ele roda.
-->

---

<div class="eyebrow">Ponto de partida</div>

# Todo time já testa.<br>Automatizar muda a frequência.

| O que já se faz | Nome na literatura | Com automação |
|---|---|---|
| Repetir o mesmo roteiro antes da release | **regression** manual | vira código, roda a cada commit |
| Conferir o essencial depois do deploy | **smoke test** | vira código, roda a cada deploy |
| O bug que voltou vira item do roteiro | **regression test** | vira código, roda a cada commit |
| Usar sem roteiro, procurando o estranho | **exploratory** | continua humano |
| O cliente valida antes de aceitar | **acceptance** (UAT) | quem decide continua humano |

<!--
Caderno: notebook/pt-BR/01-fundamentals.md#todo-time-ja-testa

- Tudo nesta tabela é black box: quem testa olha a entrada e a saída, sem ver o código.
- A diferença está no roteiro. Com roteiro é regression, e automatiza bem; sem roteiro é exploratory, e o valor está em quem pensa enquanto testa.
- Ponte com o embarcado: bancada = HIL, teste de fábrica = end-of-line, certificação = conformance.
-->

---

<div class="eyebrow">Por que automatizar</div>

# Automatizar é encurtar o feedback

<svg class="desenho" width="1136" height="392" viewBox="0 0 1136 392" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="s05a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="f-cobre"/></marker></defs>
<rect x="1" y="1" width="267" height="318" rx="10" class="cartao"/>
<text x="20" y="42" font-size="26" class="f-azul b">Segundos</text>
<text x="20" y="70" font-size="18" class="f-tinta">unit test no editor</text>
<g><circle cx="26" cy="104" r="5" class="f-falha"/></g>
<text x="20" y="296" font-size="18" class="f-suave">uma mudança suspeita</text>
<rect x="290" y="1" width="267" height="318" rx="10" class="cartao"/>
<text x="309" y="42" font-size="26" class="f-azul b">Minutos</text>
<text x="309" y="70" font-size="18" class="f-tinta">CI a cada commit</text>
<g><circle cx="315" cy="104" r="4" class="f-claro"/><circle cx="326.7" cy="104" r="4" class="f-claro"/><circle cx="338.4" cy="104" r="4" class="f-claro"/><circle cx="350.1" cy="104" r="5" class="f-falha"/><circle cx="361.8" cy="104" r="4" class="f-claro"/><circle cx="373.5" cy="104" r="4" class="f-claro"/></g>
<text x="309" y="296" font-size="18" class="f-suave">algumas</text>
<rect x="579" y="1" width="267" height="318" rx="10" class="cartao"/>
<text x="598" y="42" font-size="26" class="f-azul b">Dias</text>
<text x="598" y="70" font-size="18" class="f-tinta">QA manual na release</text>
<g><circle cx="604" cy="104" r="4" class="f-claro"/><circle cx="615.7" cy="104" r="4" class="f-claro"/><circle cx="627.4" cy="104" r="4" class="f-claro"/><circle cx="639.1" cy="104" r="4" class="f-claro"/><circle cx="650.8" cy="104" r="4" class="f-claro"/><circle cx="662.5" cy="104" r="4" class="f-claro"/><circle cx="674.2" cy="104" r="4" class="f-claro"/><circle cx="685.9" cy="104" r="4" class="f-claro"/><circle cx="697.6" cy="104" r="4" class="f-claro"/><circle cx="709.3" cy="104" r="4" class="f-claro"/><circle cx="721" cy="104" r="4" class="f-claro"/><circle cx="732.7" cy="104" r="4" class="f-claro"/><circle cx="744.4" cy="104" r="4" class="f-claro"/><circle cx="756.1" cy="104" r="4" class="f-claro"/><circle cx="767.8" cy="104" r="4" class="f-claro"/><circle cx="779.5" cy="104" r="4" class="f-claro"/><circle cx="791.2" cy="104" r="4" class="f-claro"/><circle cx="802.9" cy="104" r="4" class="f-claro"/><circle cx="814.6" cy="104" r="4" class="f-claro"/><circle cx="826.3" cy="104" r="4" class="f-claro"/><circle cx="604" cy="117" r="4" class="f-claro"/><circle cx="615.7" cy="117" r="4" class="f-claro"/><circle cx="627.4" cy="117" r="4" class="f-claro"/><circle cx="639.1" cy="117" r="4" class="f-claro"/><circle cx="650.8" cy="117" r="4" class="f-claro"/><circle cx="662.5" cy="117" r="4" class="f-claro"/><circle cx="674.2" cy="117" r="4" class="f-claro"/><circle cx="685.9" cy="117" r="4" class="f-claro"/><circle cx="697.6" cy="117" r="4" class="f-claro"/><circle cx="709.3" cy="117" r="4" class="f-claro"/><circle cx="721" cy="117" r="5" class="f-falha"/><circle cx="732.7" cy="117" r="4" class="f-claro"/><circle cx="744.4" cy="117" r="4" class="f-claro"/><circle cx="756.1" cy="117" r="4" class="f-claro"/><circle cx="767.8" cy="117" r="4" class="f-claro"/><circle cx="779.5" cy="117" r="4" class="f-claro"/><circle cx="791.2" cy="117" r="4" class="f-claro"/><circle cx="802.9" cy="117" r="4" class="f-claro"/><circle cx="814.6" cy="117" r="4" class="f-claro"/><circle cx="826.3" cy="117" r="4" class="f-claro"/><circle cx="604" cy="130" r="4" class="f-claro"/><circle cx="615.7" cy="130" r="4" class="f-claro"/><circle cx="627.4" cy="130" r="4" class="f-claro"/><circle cx="639.1" cy="130" r="4" class="f-claro"/><circle cx="650.8" cy="130" r="4" class="f-claro"/><circle cx="662.5" cy="130" r="4" class="f-claro"/><circle cx="674.2" cy="130" r="4" class="f-claro"/><circle cx="685.9" cy="130" r="4" class="f-claro"/></g>
<text x="598" y="296" font-size="18" class="f-suave">dezenas</text>
<rect x="868" y="1" width="267" height="318" rx="10" class="cartao"/>
<text x="887" y="42" font-size="26" class="f-azul b">Semanas</text>
<text x="887" y="70" font-size="18" class="f-tinta">o cliente em produção</text>
<g><circle cx="893" cy="104" r="4" class="f-claro"/><circle cx="904.7" cy="104" r="4" class="f-claro"/><circle cx="916.4" cy="104" r="4" class="f-claro"/><circle cx="928.1" cy="104" r="4" class="f-claro"/><circle cx="939.8" cy="104" r="4" class="f-claro"/><circle cx="951.5" cy="104" r="4" class="f-claro"/><circle cx="963.2" cy="104" r="4" class="f-claro"/><circle cx="974.9" cy="104" r="4" class="f-claro"/><circle cx="986.6" cy="104" r="4" class="f-claro"/><circle cx="998.3" cy="104" r="4" class="f-claro"/><circle cx="1010" cy="104" r="4" class="f-claro"/><circle cx="1021.7" cy="104" r="4" class="f-claro"/><circle cx="1033.4" cy="104" r="4" class="f-claro"/><circle cx="1045.1" cy="104" r="4" class="f-claro"/><circle cx="1056.8" cy="104" r="4" class="f-claro"/><circle cx="1068.5" cy="104" r="4" class="f-claro"/><circle cx="1080.2" cy="104" r="4" class="f-claro"/><circle cx="1091.9" cy="104" r="4" class="f-claro"/><circle cx="1103.6" cy="104" r="4" class="f-claro"/><circle cx="1115.3" cy="104" r="4" class="f-claro"/><circle cx="893" cy="117" r="4" class="f-claro"/><circle cx="904.7" cy="117" r="4" class="f-claro"/><circle cx="916.4" cy="117" r="4" class="f-claro"/><circle cx="928.1" cy="117" r="4" class="f-claro"/><circle cx="939.8" cy="117" r="4" class="f-claro"/><circle cx="951.5" cy="117" r="4" class="f-claro"/><circle cx="963.2" cy="117" r="4" class="f-claro"/><circle cx="974.9" cy="117" r="4" class="f-claro"/><circle cx="986.6" cy="117" r="4" class="f-claro"/><circle cx="998.3" cy="117" r="4" class="f-claro"/><circle cx="1010" cy="117" r="4" class="f-claro"/><circle cx="1021.7" cy="117" r="4" class="f-claro"/><circle cx="1033.4" cy="117" r="4" class="f-claro"/><circle cx="1045.1" cy="117" r="4" class="f-claro"/><circle cx="1056.8" cy="117" r="4" class="f-claro"/><circle cx="1068.5" cy="117" r="4" class="f-claro"/><circle cx="1080.2" cy="117" r="4" class="f-claro"/><circle cx="1091.9" cy="117" r="4" class="f-claro"/><circle cx="1103.6" cy="117" r="4" class="f-claro"/><circle cx="1115.3" cy="117" r="4" class="f-claro"/><circle cx="893" cy="130" r="4" class="f-claro"/><circle cx="904.7" cy="130" r="4" class="f-claro"/><circle cx="916.4" cy="130" r="4" class="f-claro"/><circle cx="928.1" cy="130" r="4" class="f-claro"/><circle cx="939.8" cy="130" r="4" class="f-claro"/><circle cx="951.5" cy="130" r="4" class="f-claro"/><circle cx="963.2" cy="130" r="4" class="f-claro"/><circle cx="974.9" cy="130" r="4" class="f-claro"/><circle cx="986.6" cy="130" r="4" class="f-claro"/><circle cx="998.3" cy="130" r="4" class="f-claro"/><circle cx="1010" cy="130" r="4" class="f-claro"/><circle cx="1021.7" cy="130" r="4" class="f-claro"/><circle cx="1033.4" cy="130" r="4" class="f-claro"/><circle cx="1045.1" cy="130" r="4" class="f-claro"/><circle cx="1056.8" cy="130" r="4" class="f-claro"/><circle cx="1068.5" cy="130" r="4" class="f-claro"/><circle cx="1080.2" cy="130" r="4" class="f-claro"/><circle cx="1091.9" cy="130" r="4" class="f-claro"/><circle cx="1103.6" cy="130" r="4" class="f-claro"/><circle cx="1115.3" cy="130" r="4" class="f-claro"/><circle cx="893" cy="143" r="4" class="f-claro"/><circle cx="904.7" cy="143" r="4" class="f-claro"/><circle cx="916.4" cy="143" r="4" class="f-claro"/><circle cx="928.1" cy="143" r="4" class="f-claro"/><circle cx="939.8" cy="143" r="4" class="f-claro"/><circle cx="951.5" cy="143" r="4" class="f-claro"/><circle cx="963.2" cy="143" r="4" class="f-claro"/><circle cx="974.9" cy="143" r="4" class="f-claro"/><circle cx="986.6" cy="143" r="4" class="f-claro"/><circle cx="998.3" cy="143" r="4" class="f-claro"/><circle cx="1010" cy="143" r="4" class="f-claro"/><circle cx="1021.7" cy="143" r="4" class="f-claro"/><circle cx="1033.4" cy="143" r="4" class="f-claro"/><circle cx="1045.1" cy="143" r="4" class="f-claro"/><circle cx="1056.8" cy="143" r="4" class="f-claro"/><circle cx="1068.5" cy="143" r="4" class="f-claro"/><circle cx="1080.2" cy="143" r="4" class="f-claro"/><circle cx="1091.9" cy="143" r="4" class="f-claro"/><circle cx="1103.6" cy="143" r="4" class="f-claro"/><circle cx="1115.3" cy="143" r="4" class="f-claro"/><circle cx="893" cy="156" r="4" class="f-claro"/><circle cx="904.7" cy="156" r="4" class="f-claro"/><circle cx="916.4" cy="156" r="4" class="f-claro"/><circle cx="928.1" cy="156" r="4" class="f-claro"/><circle cx="939.8" cy="156" r="4" class="f-claro"/><circle cx="951.5" cy="156" r="4" class="f-claro"/><circle cx="963.2" cy="156" r="4" class="f-claro"/><circle cx="974.9" cy="156" r="4" class="f-claro"/><circle cx="986.6" cy="156" r="4" class="f-claro"/><circle cx="998.3" cy="156" r="4" class="f-claro"/><circle cx="1010" cy="156" r="4" class="f-claro"/><circle cx="1021.7" cy="156" r="4" class="f-claro"/><circle cx="1033.4" cy="156" r="4" class="f-claro"/><circle cx="1045.1" cy="156" r="4" class="f-claro"/><circle cx="1056.8" cy="156" r="4" class="f-claro"/><circle cx="1068.5" cy="156" r="4" class="f-claro"/><circle cx="1080.2" cy="156" r="4" class="f-claro"/><circle cx="1091.9" cy="156" r="4" class="f-claro"/><circle cx="1103.6" cy="156" r="4" class="f-claro"/><circle cx="1115.3" cy="156" r="4" class="f-claro"/><circle cx="893" cy="169" r="4" class="f-claro"/><circle cx="904.7" cy="169" r="4" class="f-claro"/><circle cx="916.4" cy="169" r="4" class="f-claro"/><circle cx="928.1" cy="169" r="4" class="f-claro"/><circle cx="939.8" cy="169" r="4" class="f-claro"/><circle cx="951.5" cy="169" r="4" class="f-claro"/><circle cx="963.2" cy="169" r="4" class="f-claro"/><circle cx="974.9" cy="169" r="4" class="f-claro"/><circle cx="986.6" cy="169" r="4" class="f-claro"/><circle cx="998.3" cy="169" r="4" class="f-claro"/><circle cx="1010" cy="169" r="4" class="f-claro"/><circle cx="1021.7" cy="169" r="4" class="f-claro"/><circle cx="1033.4" cy="169" r="4" class="f-claro"/><circle cx="1045.1" cy="169" r="4" class="f-claro"/><circle cx="1056.8" cy="169" r="4" class="f-claro"/><circle cx="1068.5" cy="169" r="4" class="f-claro"/><circle cx="1080.2" cy="169" r="4" class="f-claro"/><circle cx="1091.9" cy="169" r="4" class="f-claro"/><circle cx="1103.6" cy="169" r="4" class="f-claro"/><circle cx="1115.3" cy="169" r="4" class="f-claro"/><circle cx="893" cy="182" r="4" class="f-claro"/><circle cx="904.7" cy="182" r="4" class="f-claro"/><circle cx="916.4" cy="182" r="4" class="f-claro"/><circle cx="928.1" cy="182" r="4" class="f-claro"/><circle cx="939.8" cy="182" r="4" class="f-claro"/><circle cx="951.5" cy="182" r="4" class="f-claro"/><circle cx="963.2" cy="182" r="4" class="f-claro"/><circle cx="974.9" cy="182" r="4" class="f-claro"/><circle cx="986.6" cy="182" r="4" class="f-claro"/><circle cx="998.3" cy="182" r="4" class="f-claro"/><circle cx="1010" cy="182" r="4" class="f-claro"/><circle cx="1021.7" cy="182" r="4" class="f-claro"/><circle cx="1033.4" cy="182" r="4" class="f-claro"/><circle cx="1045.1" cy="182" r="4" class="f-claro"/><circle cx="1056.8" cy="182" r="4" class="f-claro"/><circle cx="1068.5" cy="182" r="4" class="f-claro"/><circle cx="1080.2" cy="182" r="4" class="f-claro"/><circle cx="1091.9" cy="182" r="4" class="f-claro"/><circle cx="1103.6" cy="182" r="4" class="f-claro"/><circle cx="1115.3" cy="182" r="4" class="f-claro"/><circle cx="893" cy="195" r="4" class="f-claro"/><circle cx="904.7" cy="195" r="4" class="f-claro"/><circle cx="916.4" cy="195" r="4" class="f-claro"/><circle cx="928.1" cy="195" r="4" class="f-claro"/><circle cx="939.8" cy="195" r="4" class="f-claro"/><circle cx="951.5" cy="195" r="4" class="f-claro"/><circle cx="963.2" cy="195" r="4" class="f-claro"/><circle cx="974.9" cy="195" r="4" class="f-claro"/><circle cx="986.6" cy="195" r="4" class="f-claro"/><circle cx="998.3" cy="195" r="4" class="f-claro"/><circle cx="1010" cy="195" r="4" class="f-claro"/><circle cx="1021.7" cy="195" r="4" class="f-claro"/><circle cx="1033.4" cy="195" r="5" class="f-falha"/><circle cx="1045.1" cy="195" r="4" class="f-claro"/><circle cx="1056.8" cy="195" r="4" class="f-claro"/><circle cx="1068.5" cy="195" r="4" class="f-claro"/><circle cx="1080.2" cy="195" r="4" class="f-claro"/><circle cx="1091.9" cy="195" r="4" class="f-claro"/><circle cx="1103.6" cy="195" r="4" class="f-claro"/><circle cx="1115.3" cy="195" r="4" class="f-claro"/><circle cx="893" cy="208" r="4" class="f-claro"/><circle cx="904.7" cy="208" r="4" class="f-claro"/><circle cx="916.4" cy="208" r="4" class="f-claro"/><circle cx="928.1" cy="208" r="4" class="f-claro"/><circle cx="939.8" cy="208" r="4" class="f-claro"/><circle cx="951.5" cy="208" r="4" class="f-claro"/><circle cx="963.2" cy="208" r="4" class="f-claro"/><circle cx="974.9" cy="208" r="4" class="f-claro"/><circle cx="986.6" cy="208" r="4" class="f-claro"/><circle cx="998.3" cy="208" r="4" class="f-claro"/><circle cx="1010" cy="208" r="4" class="f-claro"/><circle cx="1021.7" cy="208" r="4" class="f-claro"/><circle cx="1033.4" cy="208" r="4" class="f-claro"/><circle cx="1045.1" cy="208" r="4" class="f-claro"/><circle cx="1056.8" cy="208" r="4" class="f-claro"/><circle cx="1068.5" cy="208" r="4" class="f-claro"/><circle cx="1080.2" cy="208" r="4" class="f-claro"/><circle cx="1091.9" cy="208" r="4" class="f-claro"/><circle cx="1103.6" cy="208" r="4" class="f-claro"/><circle cx="1115.3" cy="208" r="4" class="f-claro"/><circle cx="893" cy="221" r="4" class="f-claro"/><circle cx="904.7" cy="221" r="4" class="f-claro"/><circle cx="916.4" cy="221" r="4" class="f-claro"/><circle cx="928.1" cy="221" r="4" class="f-claro"/><circle cx="939.8" cy="221" r="4" class="f-claro"/><circle cx="951.5" cy="221" r="4" class="f-claro"/><circle cx="963.2" cy="221" r="4" class="f-claro"/><circle cx="974.9" cy="221" r="4" class="f-claro"/><circle cx="986.6" cy="221" r="4" class="f-claro"/><circle cx="998.3" cy="221" r="4" class="f-claro"/><circle cx="1010" cy="221" r="4" class="f-claro"/><circle cx="1021.7" cy="221" r="4" class="f-claro"/><circle cx="1033.4" cy="221" r="4" class="f-claro"/><circle cx="1045.1" cy="221" r="4" class="f-claro"/><circle cx="1056.8" cy="221" r="4" class="f-claro"/><circle cx="1068.5" cy="221" r="4" class="f-claro"/><circle cx="1080.2" cy="221" r="4" class="f-claro"/><circle cx="1091.9" cy="221" r="4" class="f-claro"/><circle cx="1103.6" cy="221" r="4" class="f-claro"/><circle cx="1115.3" cy="221" r="4" class="f-claro"/><circle cx="893" cy="234" r="4" class="f-claro"/><circle cx="904.7" cy="234" r="4" class="f-claro"/><circle cx="916.4" cy="234" r="4" class="f-claro"/><circle cx="928.1" cy="234" r="4" class="f-claro"/><circle cx="939.8" cy="234" r="4" class="f-claro"/><circle cx="951.5" cy="234" r="4" class="f-claro"/><circle cx="963.2" cy="234" r="4" class="f-claro"/><circle cx="974.9" cy="234" r="4" class="f-claro"/><circle cx="986.6" cy="234" r="4" class="f-claro"/><circle cx="998.3" cy="234" r="4" class="f-claro"/><circle cx="1010" cy="234" r="4" class="f-claro"/><circle cx="1021.7" cy="234" r="4" class="f-claro"/><circle cx="1033.4" cy="234" r="4" class="f-claro"/><circle cx="1045.1" cy="234" r="4" class="f-claro"/><circle cx="1056.8" cy="234" r="4" class="f-claro"/><circle cx="1068.5" cy="234" r="4" class="f-claro"/><circle cx="1080.2" cy="234" r="4" class="f-claro"/><circle cx="1091.9" cy="234" r="4" class="f-claro"/><circle cx="1103.6" cy="234" r="4" class="f-claro"/><circle cx="1115.3" cy="234" r="4" class="f-claro"/><circle cx="893" cy="247" r="4" class="f-claro"/><circle cx="904.7" cy="247" r="4" class="f-claro"/><circle cx="916.4" cy="247" r="4" class="f-claro"/><circle cx="928.1" cy="247" r="4" class="f-claro"/><circle cx="939.8" cy="247" r="4" class="f-claro"/><circle cx="951.5" cy="247" r="4" class="f-claro"/><circle cx="963.2" cy="247" r="4" class="f-claro"/><circle cx="974.9" cy="247" r="4" class="f-claro"/><circle cx="986.6" cy="247" r="4" class="f-claro"/><circle cx="998.3" cy="247" r="4" class="f-claro"/><circle cx="1010" cy="247" r="4" class="f-claro"/><circle cx="1021.7" cy="247" r="4" class="f-claro"/><circle cx="1033.4" cy="247" r="4" class="f-claro"/><circle cx="1045.1" cy="247" r="4" class="f-claro"/><circle cx="1056.8" cy="247" r="4" class="f-claro"/><circle cx="1068.5" cy="247" r="4" class="f-claro"/><circle cx="1080.2" cy="247" r="4" class="f-claro"/><circle cx="1091.9" cy="247" r="4" class="f-claro"/><circle cx="1103.6" cy="247" r="4" class="f-claro"/><circle cx="1115.3" cy="247" r="4" class="f-claro"/></g>
<text x="887" y="296" font-size="18" class="f-suave">centenas</text>
<path d="M4,350 H1130" class="traco s-cobre" stroke-width="3" marker-end="url(#s05a)"/>
<text x="2" y="382" font-size="18" class="f-suave">só uma coisa mudou: a causa é óbvia</text>
<text x="1134" y="382" font-size="18" class="f-suave e">achar a causa vira arqueologia</text>
<circle cx="466" cy="376" r="5" class="f-falha"/><text x="480" y="382" font-size="18" class="f-suave">a mudança que quebrou</text>
</svg>

<div class="fonte">O "custa 100× mais em produção" é contestado: Bossavit, <em>The Leprechauns of Software Engineering</em>, cap. 10 · quantidades ilustrativas</div>

<!--
Caderno: notebook/pt-BR/01-fundamentals.md#por-que-automatizar

- O argumento forte é o do feedback loop. Cada bolinha é uma mudança que entrou desde o último teste; a vermelha é a que quebrou. Quanto mais tarde o teste, mais suspeitas.
- O número "10× a 100×" (atribuído a Boehm, 1981) tem dados fracos e mal citados; usar a direção, não o número.
- Ponte com o embarcado: o mesmo bug custa segundos no teste do host, uma tarde na bancada e um recall ou uma campanha de OTA com milhares de placas no campo. A intuição do "100×" vem daí.
-->

---

<div class="eyebrow">Vocabulário</div>

# Três eixos para classificar um teste

<svg class="desenho" width="1136" height="420" viewBox="0 0 1136 420" xmlns="http://www.w3.org/2000/svg">
<rect x="1" y="1" width="1134" height="102" rx="10" class="cartao"/>
<text x="22" y="46" font-size="24" class="f-azul b">Nível</text>
<text x="22" y="74" font-size="18" class="f-suave">Quanto do sistema?</text>
<path d="M330,36 H1040" class="traco s-linha" stroke-width="4"/>
<circle cx="330" cy="36" r="12" class="f-cobre"/>
<text x="330" y="70" font-size="17" class="m b f-tinta">component</text>
<text x="330" y="90" font-size="16" class="m f-suave">(unit)</text>
<circle cx="507.5" cy="36" r="6" class="f-linha"/>
<text x="507.5" y="70" font-size="17" class="m f-tinta">component integration</text>
<circle cx="685" cy="36" r="12" class="f-azul"/>
<text x="685" y="70" font-size="17" class="m b f-tinta">system</text>
<circle cx="862.5" cy="36" r="6" class="f-linha"/>
<text x="862.5" y="70" font-size="17" class="m f-tinta">system integration</text>
<circle cx="1040" cy="36" r="6" class="f-linha"/>
<text x="1040" y="70" font-size="17" class="m f-tinta">acceptance</text>
<rect x="1" y="117" width="1134" height="102" rx="10" class="cartao"/>
<text x="22" y="162" font-size="24" class="f-azul b">Tipo</text>
<text x="22" y="190" font-size="18" class="f-suave">O que verifica?</text>
<path d="M330,152 H1040" class="traco s-linha" stroke-width="4"/>
<circle cx="330" cy="152" r="12" class="f-cobre"/>
<text x="330" y="186" font-size="17" class="m b f-tinta">functional</text>
<text x="330" y="206" font-size="16" class="m f-suave">"o quê"</text>
<circle cx="1040" cy="152" r="12" class="f-azul"/>
<text x="1040" y="186" font-size="17" class="m b f-tinta">non-functional</text>
<text x="1040" y="206" font-size="16" class="m f-suave">"quão bem"</text>
<rect x="1" y="233" width="1134" height="102" rx="10" class="cartao"/>
<text x="22" y="278" font-size="24" class="f-azul b">Visão</text>
<text x="22" y="306" font-size="18" class="f-suave">Enxerga o código?</text>
<path d="M330,268 H1040" class="traco s-linha" stroke-width="4"/>
<circle cx="330" cy="268" r="12" class="f-cobre"/>
<text x="330" y="302" font-size="17" class="m b f-tinta">white box</text>
<text x="330" y="322" font-size="16" class="m f-suave">pela estrutura</text>
<circle cx="1040" cy="268" r="12" class="f-azul"/>
<text x="1040" y="302" font-size="17" class="m b f-tinta">black box</text>
<text x="1040" y="322" font-size="16" class="m f-suave">pela especificação</text>
<circle cx="14" cy="372" r="10" class="f-cobre"/><text x="34" y="378" font-size="18" class="f-tinta"><tspan class="b">Unit test que cobre cada if de uma função:</tspan> component, functional, white box</text>
<circle cx="14" cy="404" r="10" class="f-azul"/><text x="34" y="410" font-size="18" class="f-tinta"><tspan class="b">Teste de carga na API:</tspan> system, non-functional, black box</text>
</svg>

<div class="fonte">ISTQB CTFL Syllabus v4.0.1 (2024), §2.2 · os três eixos são enquadramento deste estudo</div>

<!--
Caderno: notebook/pt-BR/01-fundamentals.md#os-tres-eixos-nivel-tipo-e-visao

- Muita confusão vem de misturar eixos numa lista só ("unit, regression, load, E2E, smoke…"). Um teste tem um valor em cada régua.
- A visão depende de onde saem os casos, não do nível: o unit test que cobre cada `if` é white box; o que sai da documentação, como o do slide 7, é black box.
- No ISTQB v4 são quatro tipos: functional, non-functional, black-box e white-box. Separar a "visão" é escolha didática deste estudo.
- Verification: atende à especificação? Validation: atende à necessidade de quem usa? (ISTQB §1.1).
- Ponte com o embarcado: o ensaio de EMC da certificação é system, non-functional, black box; o teste do driver no host com um fake da UART é component, functional, white box.
-->

---

<!-- _class: codigo -->

<div class="eyebrow">Anatomia de um teste</div>

# Arrange, act, assert e o oracle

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

<p class="lead">O <strong>oracle</strong> diz o resultado certo e vem de fora do código: aqui, a documentação do <code>round</code> do Python.</p>

<div class="fonte">Bill Wake, "3A – Arrange, Act, Assert" (2011) · Barr et al., "The Oracle Problem in Software Testing" (IEEE TSE, 2015)</div>

<!--
Caderno: notebook/pt-BR/01-fundamentals.md#anatomia-de-um-teste

- 3A: preparar, agir, afirmar. Um act por teste; muitos acts encadeados viram um teste difícil de diagnosticar.
- Oracle problem: distinguir o comportamento correto do incorreto. Se o esperado sai da própria implementação, o teste só confirma o que o código faz.
- Esse ponto volta no Ato 4 (slide 36): é o risco central dos testes gerados por agente.
- Ponte com o embarcado: o oracle é o datasheet, a norma ou o instrumento de referência (multímetro calibrado, analisador de protocolo), nunca a leitura que o firmware faz de si mesmo.
-->

---

<!-- _class: tabela -->

<div class="eyebrow">Test doubles · Gerard Meszaros · 2007</div>

# Cinco jeitos de substituir<br>uma dependência

| Double | O que faz | Exemplo web |
|---|---|---|
| **Dummy** | Só preenche parâmetro; nunca é usado | um logger que ninguém chama |
| **Stub** | Devolve respostas prontas | câmbio que sempre responde 5,00 |
| **Spy** | Stub que grava como foi chamado | API de destino que grava o que recebeu |
| **Mock** | Espera chamadas certas; falha se não vierem | <code>cobrar(100)</code>, exatamente uma vez |
| **Fake** | Implementação real, com atalho | banco em memória |

<div class="fonte">Fowler, "Mocks Aren't Stubs" (2007), resumindo Meszaros, <em>xUnit Test Patterns</em> (2007)</div>

<!--
Caderno: notebook/pt-BR/01-fundamentals.md#test-doubles

- Só o mock verifica comportamento (as chamadas); os outros verificam estado (o resultado).
- Excesso de mock acopla o teste à implementação: muda o código, quebra o teste, sem bug nenhum.
- Ponte com o embarcado: o fake de HAL é um fake; o registrador simulado que devolve valor fixo é um stub.
- Na ferramenta, o nome engana: `jest.fn()` e `vi.fn()` se chamam mock, mas são stub + spy ("Mock functions are also known as 'spies'", docs do Jest). O mock estrito, com a expectativa programada antes, é raro em JS.
-->

---

<!-- _class: tabela junta -->

<div class="eyebrow">Tamanho × escopo · ISTQB · Google</div>

# Nível mede escopo;<br>tamanho mede recurso

| Escopo | small: um processo | medium: uma máquina | large: onde quiser |
|---|---|---|---|
| **component** | <span class="tag unit">unit</span> função pura | <span class="tag unit">unit</span> que abre socket | |
| **component integration** | <span class="tag unit">unit</span> peças juntas | <span class="tag integ">integration</span> com banco local | |
| **system** | | <span class="tag e2e">E2E</span> na sua máquina | <span class="tag e2e">E2E</span> no ambiente |
| **system integration** | | <span class="tag contract">contract</span> contra o acordo | <span class="tag integ">integration</span> com a API real |

<p class="lead">Na mesma linha, o escopo é igual e o custo não: quem encarece o teste é o recurso.<br>O <strong>acceptance</strong> fica fora do quadro: ele é sobre quem valida.</p>

<div class="fonte">ISTQB CTFL v4.0.1 (2024) · Cohn (2009) · Winters et al., <em>Software Engineering at Google</em>, cap. 11 (2020) · o cruzamento é deste estudo</div>

<!--
Caderno: notebook/pt-BR/01-fundamentals.md#tamanho-x-escopo-niveis-istqb-piramide-e-tamanhos-do-google

- O Google separa "size and scope": size = recurso (small: um processo; medium: uma máquina; large: onde quiser); scope = quanto código é validado. A cor é a camada da pirâmide.
- O mesmo escopo cabe em tamanhos diferentes: várias peças juntas num processo só são small; com um banco local, medium. Um unit test que abre socket deixa de ser small.
- O tamanho decide a velocidade, a chance de ser flaky e onde o teste pode rodar.
- Ponte com o embarcado: unit test on-target (na placa) tem escopo de unit e tamanho grande; o firmware inteiro no host com fake de HAL tem escopo quase de system e tamanho small. O seam da HAL é o que encolhe o teste.
-->

---

<div class="eyebrow">Test automation pyramid · Mike Cohn · 2009</div>

# A pirâmide é sobre custo,<br>não sobre proporção

<svg class="desenho" width="1136" height="394" viewBox="0 0 1136 394" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="s10a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="f-suave"/></marker></defs>
<path d="M280,4 L369,128 H191 z" class="f-e2e"/><path d="M186,136 H374 L460,256 H100 z" class="f-integ"/><path d="M94,264 H466 L556,390 H4 z" class="f-unit"/>
<text x="280" y="106" font-size="21" class="f-branco b m">E2E / UI</text>
<text x="280" y="204" font-size="23" class="f-branco b m">Integration / Service</text>
<text x="280" y="336" font-size="25" class="f-branco b m">Unit</text>
<path d="M604,388 V10" class="traco" stroke-width="3" marker-end="url(#s10a)"/>
<text transform="translate(630,200) rotate(-90)" font-size="17" class="f-suave m">mais lento, mais caro, mais realista</text>
<text x="672" y="48" font-size="22" class="f-e2e b">Topo: poucos</text>
<text x="672" y="76" font-size="18" class="f-tinta">lentos e frágeis;</text>
<text x="672" y="101" font-size="18" class="f-tinta">dão confiança no sistema inteiro</text>
<text x="672" y="176" font-size="22" class="f-integ b">Meio: alguns</text>
<text x="672" y="204" font-size="18" class="f-tinta">segundos cada; pegam o encaixe</text>
<text x="672" y="229" font-size="18" class="f-tinta">das peças (banco, fila, API)</text>
<text x="672" y="308" font-size="22" class="f-unit b">Base: muitos</text>
<text x="672" y="336" font-size="18" class="f-tinta">milissegundos cada;</text>
<text x="672" y="361" font-size="18" class="f-tinta">isolam a lógica e apontam a causa</text>
</svg>

<div class="fonte">Cohn, <em>Succeeding with Agile</em> (2009) · Fowler, "TestPyramid" (2012)</div>

<!--
Caderno: notebook/pt-BR/01-fundamentals.md#a-piramide

- Cohn chamou as camadas de Unit / Service / UI; os nomes variam, a ideia não.
- Não existe proporção oficial: quantos testes vão em cada camada depende de onde mora o risco (slide 13).
- Ponte com o embarcado: a mesma forma, com hardware embaixo: muitos testes no host, menos na bancada e no HIL, pouquíssimos no campo.
-->

---

<div class="eyebrow">Para que serve cada camada</div>

# Cada camada pega o que<br>a outra deixa passar

<div class="colunas">
  <div class="col unit">
    <h3>Unit</h3>
    <ul>
      <li>Uma função ou uma classe<br>(quem define é o time)</li>
      <li>Milissegundos,<br>sem rede nem banco</li>
      <li><strong>Pega:</strong> erro de lógica<br>e caso limite (zero, vazio, o 0,5)</li>
      <li><strong>Não vê:</strong> o encaixe das peças</li>
    </ul>
  </div>
  <div class="col integ">
    <h3>Integration</h3>
    <ul>
      <li>O código com o banco, a fila<br>ou outra API</li>
      <li>Segundos, com a dependência<br>de verdade</li>
      <li><strong>Pega:</strong> SQL errado, migration,<br>driver, serialização</li>
      <li><strong>Não vê:</strong> o fluxo do usuário</li>
    </ul>
  </div>
  <div class="col e2e">
    <h3>E2E</h3>
    <ul>
      <li>O sistema inteiro, visto<br>pelo lado de fora</li>
      <li>Minutos,<br>com o ambiente completo</li>
      <li><strong>Pega:</strong> a jornada quebrada</li>
      <li><strong>Não vê:</strong> onde está o defeito</li>
    </ul>
  </div>
</div>

<p class="lead">Um E2E que falha diz "algo quebrou"; um unit que falha diz onde.</p>

<div class="fonte">Fowler, "UnitTest" (2014) e "TestPyramid" (2012) · Vocke, "The Practical Test Pyramid" (2018)</div>

<!--
Caderno: notebook/pt-BR/01-fundamentals.md#cada-camada

- Ponte com o embarcado: unit = função de firmware no host; integration = driver + periférico; E2E = o produto na bancada.
- Caso limite (edge case): o valor na fronteira de uma regra, onde o código costuma errar: zero, lista vazia, o máximo, o meio exato do arredondamento.
- "Unidade" não é só função: o que é uma unit é decisão do time (Fowler, "UnitTest", 2014).
-->

---

<div class="eyebrow">Anti-pattern · Ice-cream cone · Alister Scott</div>

# A pirâmide de ponta-cabeça

<svg class="desenho" width="1136" height="430" viewBox="0 0 1136 430" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="s12a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="f-cobre"/></marker></defs>
<ellipse cx="230" cy="58" rx="200" ry="54" class="f-suave"/><path d="M36,120 H424 L364,214 H96 z" class="f-e2e"/><path d="M101,222 H359 L305,306 H155 z" class="f-integ"/><path d="M160,314 H300 L230,424 z" class="f-unit"/>
<text x="230" y="65" font-size="22" class="f-branco b m">teste manual</text>
<text x="230" y="175" font-size="22" class="f-branco b m">E2E / UI</text>
<text x="230" y="272" font-size="20" class="f-branco b m">integration</text>
<text x="230" y="352" font-size="18" class="f-branco b m">unit</text>
<path d="M476,40 V404" class="traco s-cobre" stroke-width="3" marker-end="url(#s12a)"/>
<text x="520" y="44" font-size="23" class="f-azul b">O sintoma</text>
<text x="520" y="75" font-size="20" class="f-tinta">Muito teste manual e de UI, pouco unit:</text>
<text x="520" y="103" font-size="20" class="f-tinta">o grosso da verificação está no lugar mais caro.</text>
<text x="520" y="172" font-size="23" class="f-azul b">O preço</text>
<text x="520" y="203" font-size="20" class="f-tinta">A suíte é lenta e flaky e, quando falha,</text>
<text x="520" y="231" font-size="20" class="f-tinta">não diz onde está o defeito.</text>
<text x="520" y="300" font-size="23" class="f-cobre b">A saída</text>
<text x="520" y="331" font-size="20" class="f-tinta">Cada bug achado em cima vira um teste</text>
<text x="520" y="359" font-size="20" class="f-tinta">o mais embaixo possível.</text>
<text x="520" y="404" font-size="18" class="f-suave">Teste manual no topo não é o problema; ser o grosso, sim.</text>
</svg>

<div class="fonte">Scott, "Testing Pyramids" · Vocke, "The Practical Test Pyramid" (2018)</div>

<!--
Caderno: notebook/pt-BR/01-fundamentals.md#anti-patterns-e-outras-formas

- É onde quase todo projeto chega quando o teste nasce depois, pelo lado de fora (QA clicando, Selenium gravado).
- O termo é do Alister Scott ("Testing Pyramids"), citado pelo Ham Vocke em "The Practical Test Pyramid" (2018); a data de origem não foi confirmada.
-->

---

<div class="eyebrow">Testing Trophy · Testing Honeycomb</div>

# O grosso do teste vai<br>para onde mora o risco

<svg class="desenho" width="1136" height="330" viewBox="0 0 1136 330" xmlns="http://www.w3.org/2000/svg">
<rect x="1" y="1" width="556" height="326" rx="10" class="cartao"/>
<rect x="579" y="1" width="556" height="326" rx="10" class="cartao"/>
<text x="22" y="38" font-size="22" class="f-azul b">Testing Trophy</text>
<text x="22" y="64" font-size="17" class="f-suave">apps de front-end</text>
<text x="600" y="38" font-size="22" class="f-azul b">Testing Honeycomb</text>
<text x="600" y="64" font-size="17" class="f-suave">microservices</text>
<path d="M118,86 H162 L172,122 H108 z" class="f-e2e"/><path d="M50,128 H230 C230,186 196,212 176,218 H104 C84,212 50,186 50,128 z" class="f-integ"/><path d="M112,224 H168 V262 H112 z" class="f-unit"/><path d="M84,268 H196 L208,308 H72 z" class="f-suave"/>
<text x="260" y="110" font-size="18" class="f-tinta"><tspan class="b f-e2e">E2E:</tspan> poucos</text>
<text x="260" y="178" font-size="18" class="f-tinta"><tspan class="b f-integ">Integration:</tspan> a maior faixa</text>
<text x="260" y="249" font-size="18" class="f-tinta"><tspan class="b f-unit">Unit:</tspan> alguns</text>
<text x="260" y="294" font-size="18" class="f-tinta"><tspan class="b f-suave">Static:</tspan> lint e tipos</text>
<path d="M694,84 H746 L762,106 L746,128 H694 L678,106 z" class="f-e2e"/><path d="M662,134 H778 L818,196 L778,258 H662 L622,196 z" class="f-integ"/><path d="M694,264 H746 L762,286 L746,308 H694 L678,286 z" class="f-unit"/>
<text x="836" y="102" font-size="17" class="f-e2e b">Integrated: quase nenhum</text>
<text x="836" y="126" font-size="17" class="f-tinta">depende de outro sistema</text>
<text x="836" y="190" font-size="17" class="f-integ b">Integration: o foco</text>
<text x="836" y="214" font-size="17" class="f-tinta">o serviço isolado, com banco</text>
<text x="836" y="282" font-size="17" class="f-unit b">Implementation detail: poucos</text>
<text x="836" y="306" font-size="17" class="f-tinta">só a lógica complexa</text>
</svg>

<p class="lead">No front-end, o risco está no encaixe dos componentes; nos microservices, na conversa<br>entre serviços. Nos dois, o topo continua pequeno.</p>

<div class="fonte">Kent C. Dodds (troféu, 2018; "Write tests. Not too many. Mostly integration.", 2019) · Schaffer e Dybeck, Spotify Engineering (favo, 2018)</div>

<!--
Caderno: notebook/pt-BR/01-fundamentals.md#anti-patterns-e-outras-formas

- Troféu: para apps JavaScript, com TypeScript e lint como base "static". Favo: para microservices, onde a lógica de cada serviço é pequena e o risco está nas conversas.
- Nenhum dos dois revoga a pirâmide: todos dizem "poucos testes lentos e caros no topo".
- Armadilha de leitura no favo: integrated e integration são opostos. Integrated "will pass or fail based on the correctness of another system" (é o que se evita); integration testa o serviço isolado, com banco de verdade.
- Opinião com dono: Dodds e Spotify falam do contexto deles.
-->

---

<div class="eyebrow">Duas armadilhas</div>

# Coverage não é qualidade.<br>Flaky destrói a confiança.

<div class="colunas">
  <div class="col">
    <h3>Coverage diz o que rodou</h3>
<svg class="desenho" width="500" height="112" viewBox="0 0 500 112" xmlns="http://www.w3.org/2000/svg">
<text x="0" y="16" font-size="16" class="f-suave">linhas que rodaram</text><text x="500" y="16" font-size="18" class="f-azul b e">100%</text><g transform="translate(0,24)"><rect x="0" y="0" width="500" height="22" rx="4" fill="#ECE9E1"/><rect x="0" y="0" width="500" height="22" rx="4" class="f-azul"/></g>
<text x="0" y="74" font-size="16" class="f-suave">defeitos plantados que algum teste pegou</text><text x="500" y="74" font-size="18" class="f-falha b e">4%</text><g transform="translate(0,82)"><rect x="0" y="0" width="500" height="22" rx="4" fill="#ECE9E1"/><rect x="0" y="0" width="20" height="22" rx="4" class="f-falha"/></g>
</svg>
    <ul>
      <li>Serve para achar o que <strong>não</strong> foi testado</li>
      <li>A linha rodou; nada garante<br>que o resultado foi conferido</li>
      <li>Virou meta? Aparece teste que só agrada o número</li>
    </ul>
  </div>
  <div class="col cobre">
    <h3>Flaky passa e falha com o mesmo código</h3>
<svg class="desenho" width="500" height="112" viewBox="0 0 500 112" xmlns="http://www.w3.org/2000/svg">
<text x="0" y="16" font-size="16" class="f-suave">o mesmo commit, oito execuções</text>
<circle cx="26" cy="66" r="24" class="f-ok"/><path d="M15,66 l8,9 l15,-17" fill="none" stroke="#fff" stroke-width="4"/><circle cx="89" cy="66" r="24" class="f-ok"/><path d="M78,66 l8,9 l15,-17" fill="none" stroke="#fff" stroke-width="4"/><circle cx="152" cy="66" r="24" class="f-falha"/><path d="M143,57 l18,18 m0,-18 l-18,18" fill="none" stroke="#fff" stroke-width="4"/><circle cx="215" cy="66" r="24" class="f-ok"/><path d="M204,66 l8,9 l15,-17" fill="none" stroke="#fff" stroke-width="4"/><circle cx="278" cy="66" r="24" class="f-ok"/><path d="M267,66 l8,9 l15,-17" fill="none" stroke="#fff" stroke-width="4"/><circle cx="341" cy="66" r="24" class="f-ok"/><path d="M330,66 l8,9 l15,-17" fill="none" stroke="#fff" stroke-width="4"/><circle cx="404" cy="66" r="24" class="f-falha"/><path d="M395,57 l18,18 m0,-18 l-18,18" fill="none" stroke="#fff" stroke-width="4"/><circle cx="467" cy="66" r="24" class="f-ok"/><path d="M456,66 l8,9 l15,-17" fill="none" stroke="#fff" stroke-width="4"/>
</svg>
    <ul>
      <li>No Google (2016), ~16% dos testes<br>têm alguma flakiness</li>
      <li>Causas: tempo, async, rede,<br>falta de isolamento</li>
      <li>O vermelho vira ruído, e ninguém mais olha</li>
    </ul>
  </div>
</div>

<div class="fonte">Fowler, "TestCoverage" (2012) · Wang et al., MutGen (IEEE TSE): "some test suites achieve 100% coverage but only 4% mutation score" · Micco, Google Testing Blog (2016) · Fowler, "Eradicating Non-Determinism in Tests" (2011)</div>

<!--
Caderno: notebook/pt-BR/01-fundamentals.md#coverage-e-flaky-tests

- Fowler: coverage é "a useful tool for finding untested parts of a codebase", e "of little use as a numeric statement of how good your tests are". E: "I would be suspicious of anything like 100%".
- Google (2020): "There is no 'ideal code coverage number' that universally applies to all products". O número como gate é o slide 40.
- Akita (2026-02-20): "Mocka tudo e você tem 100% de coverage e zero de confiança."
- Fowler sobre teste não determinístico: "useless" e "a virulent infection". Causas típicas: tempo, async, serviço remoto, falta de isolamento.
-->

---

<!-- _class: ato -->
<!-- _paginate: false -->

<div class="numero">2</div>

# Além da pirâmide

A pirâmide diz o nível. Este ato é o resto:<br>técnicas, tipos e momentos do ciclo.

<!--
Caderno: notebook/pt-BR/02-beyond-the-pyramid.md

- Nada disso fica "fora" dos níveis: property-based roda como unit, contract como integration, golden master em qualquer nível. São os outros eixos do slide 6.
- É um cardápio: cada técnica entra pelo risco que cobre, e o slide 16 é o índice.
-->

---

<div class="eyebrow">O mapa do ato</div>

# Seis perguntas que<br>a pirâmide não responde

<div class="atos">
  <div class="ato-card"><b>O acordo entre<br>serviços vale?</b>contract testing</div>
  <div class="ato-card"><b>A regra vale para<br>qualquer entrada?</b>property-based testing</div>
  <div class="ato-card"><b>A saída mudou?</b>golden master, characterization, snapshot, approval</div>
  <div class="ato-card"><b>Os testes pegam defeito?</b>mutation testing</div>
  <div class="ato-card"><b>Quão rápido,<br>seguro e usável?</b>performance, security, usability, accessibility, compatibility</div>
  <div class="ato-card cobre"><b>Em que momento do ciclo?</b>smoke, regression, acceptance, exploratory, produção</div>
</div>

<!--
Caderno: notebook/pt-BR/02-beyond-the-pyramid.md

- Cada cartão é uma pergunta que o nível do teste não responde; a resposta é uma técnica, um tipo ou um momento do ciclo.
- Quase tudo aqui é ortogonal ao nível: há property-based em unit e em integration.
-->

---

<div class="eyebrow">Contract testing · Ian Robinson · 2006</div>

# Cada lado testa sozinho,<br>contra o mesmo acordo

<svg class="desenho" width="1136" height="308" viewBox="0 0 1136 308" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="s17a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="f-suave"/></marker><marker id="s17b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="f-falha"/></marker></defs>
<rect x="1" y="21" width="318" height="128" rx="10" class="cartao"/><rect x="817" y="21" width="318" height="128" rx="10" class="cartao"/>
<path d="M468,1 H640 L668,29 V169 H468 z" class="f-cobre"/><path d="M640,1 V29 H668 z" fill="#C98E5E"/>
<text x="160" y="72" font-size="24" class="f-azul b m">Consumer</text>
<text x="160" y="102" font-size="18" class="m">quem chama: webapp, BFF</text>
<text x="976" y="72" font-size="24" class="f-azul b m">Provider</text>
<text x="976" y="102" font-size="18" class="m">quem responde: api, tópico</text>
<text x="568" y="82" font-size="22" class="f-branco b m">contrato</text>
<text x="568" y="110" font-size="16" class="f-branco m">"uso estes campos"</text>
<path d="M322,85 H464" class="traco" marker-end="url(#s17a)"/><path d="M814,85 H672" class="traco" marker-end="url(#s17a)"/>
<text x="393" y="72" font-size="17" class="f-suave m">grava</text>
<text x="743" y="72" font-size="17" class="f-suave m">confere</text>
<rect x="1" y="193" width="548" height="112" rx="10" class="cartao"/><rect x="587" y="193" width="548" height="112" rx="10" class="cartao"/>
<text x="24" y="228" font-size="19" class="f-azul b">Teste 1, no CI do consumer</text>
<text x="24" y="257" font-size="18" class="f-tinta">roda contra um dublê do provider;</text>
<text x="24" y="283" font-size="18" class="f-tinta">o que ele usou vira o contrato</text>
<text x="610" y="228" font-size="19" class="f-azul b">Teste 2, no CI do provider</text>
<text x="610" y="257" font-size="18" class="f-tinta">repete o contrato contra o código real:</text>
<text x="610" y="283" font-size="18" class="f-tinta"><tspan class="f-falha b">mudou um campo? Fica vermelho aqui</tspan></text>
</svg>

<p class="lead">Dois testes rápidos no lugar de um E2E entre serviços, e o erro aparece antes do deploy.<br>Vale para HTTP e para mensagens: num tópico, o contrato é o schema.</p>

<div class="fonte">Robinson, "Consumer-Driven Contracts" (2006) · Fowler, "ContractTest" (2011)<br>Ferramenta: Pact (JS/TS, Java, Python, Go e outras linguagens)</div>

<!--
Caderno: notebook/pt-BR/02-beyond-the-pyramid.md#contract-testing

- Pact: "Contract testing is a technique for testing an integration point by checking each application in isolation".
- Consumer-driven: quem consome escreve o que precisa, e o provider prova que entrega. A mudança que quebraria um consumer aparece no CI do provider, antes do deploy.
- Não confundir com o teste do consumer contra mensagens gravadas ou contra um spy: ali só um lado testa. No contract, a expectativa de um lado é verificada pelo outro.
-->

---

<!-- _class: codigo junta -->

<div class="eyebrow">Property-based testing · QuickCheck · Claessen e Hughes · 2000</div>

# A regra vale para<br>qualquer entrada

```ts
const tieGoesToEven = (round: (x: number) => number) =>
  fc.property(fc.integer({ min: -1_000_000, max: 1_000_000 }), (n) => {
    const r = round(n + 0.5);
    return r % 2 === 0; // no empate, o resultado é sempre par
  });

it("on a tie, the result is even", () => {
  fc.assert(tieGoesToEven(roundLikePython));
});
```

<div class="fluxo">
  <div class="passo"><b>Sorteia</b>100 entradas, com preferência<br>pelos extremos</div>
  <div class="seta">→</div>
  <div class="passo falha"><b>Falha</b>com o <code>Math.round</code> no lugar,<br>já nos primeiros casos</div>
  <div class="seta">→</div>
  <div class="passo cobre"><b>Encolhe</b>até o menor que ainda falha:<br>n = 0 (0,5 vira 1, ímpar)</div>
</div>

<div class="fonte">Claessen e Hughes, "QuickCheck" (ICFP 2000) · ferramentas: Hypothesis (Python), fast-check (JS/TS), QuickCheck (Haskell)</div>

<!--
Caderno: notebook/pt-BR/02-beyond-the-pyramid.md#property-based-testing

- Em vez de escolher exemplos, descreve uma regra e deixa a ferramenta sortear as entradas; na falha, ela encolhe (shrink) até o menor caso que ainda falha.
- O n = 0 é o caso limite do slide 11, achado pela ferramenta sem ninguém pensar nele.
- Bom para regra de negócio, parser, serialização ida e volta, conversão de unidade.
- A propriedade é um oracle parcial: não diz o resultado exato, diz o que sempre tem que valer.
-->

---

<!-- _class: tabela -->

<div class="eyebrow">Golden master · characterization · snapshot · approval</div>

# A referência decide<br>o que o teste prova

| Nome | A referência é… | O que o teste prova |
|---|---|---|
| **Golden master** | a saída de uma versão confiável | faz o mesmo que ela |
| **Approval** | a saída que um humano aprovou | continua como foi aprovado |
| **Characterization** | o que o código legado faz hoje | não mudou, certo ou errado |
| **Snapshot** | a saída da primeira execução | não mudou, certo ou errado |

<div class="caixa cuidado"><strong>Cuidado:</strong> se a referência sai do próprio código novo, o teste congela o comportamento atual, bug incluído.<br>Snapshot atualizado sem olhar o diff (<code>-u</code>) é teste desligado.</div>

<div class="fonte">Feathers, <em>Working Effectively with Legacy Code</em> (2004) · approvaltests.com · Vitest, "Snapshot"</div>

<!--
Caderno: notebook/pt-BR/02-beyond-the-pyramid.md#golden-master-e-characterization

- Gravar entrada e saída de uma versão confiável e exigir o mesmo resultado é um tipo de teste, com nome e literatura.
- O cuidado do slide é um characterization test involuntário; volta no Ato 4, quando o agente grava a referência do próprio código.
- Boas práticas: a referência vem de fora do código testado; o arquivo só se regrava por script, com revisão do diff, nunca à mão; a falha mostra o primeiro ponto em que as saídas diferem, e não um diff de milhares de linhas.
-->

---

<!-- _class: codigo -->

<div class="eyebrow">Mutation testing · DeMillo, Lipton e Sayward · 1978</div>

# Plante um defeito:<br>algum teste tem que falhar

```diff
  // no empate, fica o vizinho par; o mutant inverte a condição
- return floor % 2 === 0 ? floor : floor + 1;
+ return floor % 2 !== 0 ? floor : floor + 1;
```

<svg class="desenho" width="1136" height="204" viewBox="0 0 1136 204" xmlns="http://www.w3.org/2000/svg">
<rect x="1" y="1" width="1134" height="74" rx="10" class="cartao"/><rect x="1" y="89" width="1134" height="74" rx="10" class="cartao"/>
<text x="22" y="33" font-size="19" class="b">Suíte que evita o empate</text>
<text x="22" y="58" font-size="16" class="f-suave">100% de line coverage</text>
<rect x="330" y="23" width="31" height="31" rx="5" class="f-ok"/><path d="M338,39 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="367" y="23" width="31" height="31" rx="5" class="f-ok"/><path d="M375,39 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="404" y="23" width="31" height="31" rx="5" class="f-ok"/><path d="M412,39 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="441" y="23" width="31" height="31" rx="5" class="f-ok"/><path d="M449,39 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="478" y="23" width="31" height="31" rx="5" class="f-ok"/><path d="M486,39 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="515" y="23" width="31" height="31" rx="5" class="f-ok"/><path d="M523,39 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="552" y="23" width="31" height="31" rx="5" class="f-ok"/><path d="M560,39 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="589" y="23" width="31" height="31" rx="5" class="f-falha"/><circle cx="604.5" cy="38.5" r="5" class="f-branco"/><rect x="626" y="23" width="31" height="31" rx="5" class="f-falha"/><circle cx="641.5" cy="38.5" r="5" class="f-branco"/><rect x="663" y="23" width="31" height="31" rx="5" class="f-falha"/><circle cx="678.5" cy="38.5" r="5" class="f-branco"/><rect x="700" y="23" width="31" height="31" rx="5" class="f-falha"/><circle cx="715.5" cy="38.5" r="5" class="f-branco"/><rect x="737" y="23" width="31" height="31" rx="5" class="f-falha"/><circle cx="752.5" cy="38.5" r="5" class="f-branco"/><rect x="774" y="23" width="31" height="31" rx="5" class="f-falha"/><circle cx="789.5" cy="38.5" r="5" class="f-branco"/><rect x="811" y="23" width="31" height="31" rx="5" class="f-falha"/><circle cx="826.5" cy="38.5" r="5" class="f-branco"/><rect x="848" y="23" width="31" height="31" rx="5" class="f-falha"/><circle cx="863.5" cy="38.5" r="5" class="f-branco"/><rect x="885" y="23" width="31" height="31" rx="5" class="f-falha"/><circle cx="900.5" cy="38.5" r="5" class="f-branco"/>
<text x="1114" y="46" font-size="24" class="f-falha b e">43,75%</text>
<text x="22" y="121" font-size="19" class="b">Suíte com os casos de empate</text>
<text x="22" y="146" font-size="16" class="f-suave">mesmo código</text>
<rect x="330" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M338,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="367" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M375,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="404" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M412,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="441" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M449,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="478" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M486,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="515" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M523,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="552" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M560,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="589" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M597,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="626" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M634,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="663" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M671,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="700" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M708,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="737" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M745,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="774" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M782,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="811" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M819,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="848" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M856,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="885" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M893,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/>
<text x="1114" y="134" font-size="24" class="f-ok b e">100%</text>
<rect x="2" y="180" width="18" height="18" rx="4" class="f-ok"/><rect x="290" y="180" width="18" height="18" rx="4" class="f-falha"/>
<text x="28" y="195" font-size="16" class="f-suave">mutant morto: um teste falhou</text>
<text x="316" y="195" font-size="16" class="f-suave">mutant vivo: ninguém percebeu a mudança</text>
<text x="1134" y="195" font-size="16" class="f-suave e">mutation score</text>
</svg>

<p class="lead">O score mede se o teste <strong>reage</strong>, não se o esperado está certo.</p>

<div class="fonte">DeMillo, Lipton e Sayward, IEEE Computer (1978) · Zhao et al. (ISSTA 2026)<br>Ferramentas: PIT (Java) · Stryker (JS/TS, C#, Scala) · mutmut (Python) · cargo-mutants (Rust) · Mull (C/C++)</div>

<!--
Caderno: notebook/pt-BR/02-beyond-the-pyramid.md#mutation-testing

- Responde "os testes pegam defeito?": a ferramenta planta defeitos pequenos (trocar um operador, negar uma condição) e roda a suíte contra cada um.
- O sobrevivente aponta o teste que falta: dado parecido demais, caminho de erro nunca exercitado, teste que passa pelo motivo errado. Nem todo sobrevivente pede teste (mutant equivalente, ruído).
- Mede a força do assert, não se o esperado está certo (Zhao et al., ISSTA 2026). Volta no Ato 4, slide 37.
- Custa caro (roda a suíte uma vez por mutant): usar nos módulos críticos, à mão ou só no diff; não como gate (slide 40). A ideia é de 1978; há ferramenta para quase toda linguagem.
- Ponte com o embarcado: é fault injection no código.
-->

---

<div class="eyebrow">Performance · resiliência · chaos engineering</div>

# Quanto aguenta<br>e como se recupera

<svg class="desenho" width="1136" height="210" viewBox="0 0 1136 210" xmlns="http://www.w3.org/2000/svg">
<rect x="1" y="1" width="218" height="178" rx="10" class="cartao"/>
<text x="20" y="34" font-size="20" class="f-azul b">Average-load</text>
<text x="20" y="60" font-size="17" class="f-tinta">o dia normal?</text>
<g transform="translate(24,84)"><path d="M0,30 H170" class="traco s-linha" stroke-width="1.5" stroke-dasharray="5 5"/><path d="M0,70 L24,30 H146 L170,70" class="traco s-cobre" stroke-width="3.5" stroke-linejoin="round"/><path d="M0,72 H172" class="traco" stroke-width="1.5"/></g>
<rect x="230" y="1" width="218" height="178" rx="10" class="cartao"/>
<text x="249" y="34" font-size="20" class="f-azul b">Stress</text>
<text x="249" y="60" font-size="17" class="f-tinta">acima da média?</text>
<g transform="translate(253,84)"><path d="M0,30 H170" class="traco s-linha" stroke-width="1.5" stroke-dasharray="5 5"/><path d="M0,70 L30,8 H140 L170,70" class="traco s-cobre" stroke-width="3.5" stroke-linejoin="round"/><path d="M0,72 H172" class="traco" stroke-width="1.5"/></g>
<rect x="459" y="1" width="218" height="178" rx="10" class="cartao"/>
<text x="478" y="34" font-size="20" class="f-azul b">Spike</text>
<text x="478" y="60" font-size="17" class="f-tinta">um pico súbito?</text>
<g transform="translate(482,84)"><path d="M0,30 H170" class="traco s-linha" stroke-width="1.5" stroke-dasharray="5 5"/><path d="M0,66 H66 L84,2 L102,66 H170" class="traco s-cobre" stroke-width="3.5" stroke-linejoin="round"/><path d="M0,72 H172" class="traco" stroke-width="1.5"/></g>
<rect x="688" y="1" width="218" height="178" rx="10" class="cartao"/>
<text x="707" y="34" font-size="20" class="f-azul b">Soak</text>
<text x="707" y="60" font-size="17" class="f-tinta">horas a fio?</text>
<g transform="translate(711,84)"><path d="M0,30 H170" class="traco s-linha" stroke-width="1.5" stroke-dasharray="5 5"/><path d="M0,70 L6,30 H170" class="traco s-cobre" stroke-width="3.5" stroke-linejoin="round"/><path d="M0,72 H172" class="traco" stroke-width="1.5"/></g>
<rect x="917" y="1" width="218" height="178" rx="10" class="cartao"/>
<text x="936" y="34" font-size="20" class="f-azul b">Breakpoint</text>
<text x="936" y="60" font-size="17" class="f-tinta">onde está o limite?</text>
<g transform="translate(940,84)"><path d="M0,30 H170" class="traco s-linha" stroke-width="1.5" stroke-dasharray="5 5"/><path d="M0,70 L164,2" class="traco s-cobre" stroke-width="3.5" stroke-linejoin="round"/><path d="M0,72 H172" class="traco" stroke-width="1.5"/></g>
<text x="2" y="204" font-size="16" class="f-suave">carga ao longo do tempo; o tracejado é a carga média</text>
</svg>

<div class="colunas">
  <div class="col">
    <h3>Sem meta, não é teste</h3>
    <p>Carga sozinha só gera número. A meta vem antes:<br>95% das requisições abaixo de 200 ms<br>e menos de 1% de erro.</p>
  </div>
  <div class="col cobre">
    <h3>E quando algo cai?</h3>
    <p><strong>Chaos engineering:</strong> derrubar um serviço,<br>a rede ou o banco, com o estrago contido,<br>e ver se o sistema volta ao normal.</p>
  </div>
</div>

<div class="fonte">Nomes e thresholds: Grafana k6 · Principles of Chaos Engineering (2019)<br>Ferramentas: k6 (JS), Gatling (Java, JS/TS), JMeter (Java), Locust (Python)</div>

<!--
Caderno: notebook/pt-BR/02-beyond-the-pyramid.md#performance-e-resiliencia-load-stress-spike-soak

- Duas perguntas: quanto aguenta (performance) e o que acontece quando algo cai (resiliência). Os nomes dos formatos variam de autor para autor; estes são os do k6.
- A meta vem antes do teste (threshold): é ela que transforma carga em passa ou falha. Começar pelo smoke (o script funciona com carga mínima) e só então subir carga e duração.
- Chaos: "the discipline of experimenting on a system in order to build confidence in the system's capability to withstand turbulent conditions in production". Um degrau antes: derrubar a conexão dentro do teste de integração.
- Rodar carga contra staging pequeno mede o staging, não a produção. Teste de carga se escolhe pelo risco: sistema pequeno pode não precisar dele.
-->

---

<!-- _class: tabela junta -->

<div class="eyebrow">Security testing · OWASP</div>

# Três lentes de segurança no pipeline

| Lente | Olha | Acha | Quando | Exemplos |
|---|---|---|---|---|
| **SAST** | o código, sem rodar | código perigoso | todo commit | Semgrep, SonarQube |
| **SCA** | as dependências | versão com falha conhecida | todo commit | Dependabot, <code>pip-audit</code> |
| **DAST** | a aplicação rodando | SQL injection, XSS | com ambiente no ar | ZAP |

<div class="caixa cuidado"><strong>E o acesso?</strong> Nenhuma lente sabe quem pode fazer o quê, e esse é o 1º risco do OWASP Top 10:2025.<br>Cobre-se com teste de integração comum: cada papel, em cada rota, e quem não pode recebe a recusa.</div>

<div class="fonte">OWASP DevSecOps Guideline (SAST, SCA, DAST) · OWASP Top 10:2025 (A01, Broken Access Control)</div>

<!--
Caderno: notebook/pt-BR/02-beyond-the-pyramid.md#security

- OWASP: DAST "can find security vulnerabilities and weaknesses in a running application by injecting malicious payloads".
- As três lentes acham padrões conhecidos (código perigoso, versão com CVE, injeção clássica). Quem pode fazer o quê no sistema só quem conhece a regra testa: o A01:2025 é Broken Access Control.
- SCA: o risco de supply chain cresce com o número de pacotes (A03:2025, Software Supply Chain Failures).
- Nenhuma lente substitui revisão de quem entende o modelo de ameaça.
-->

---

<div class="eyebrow">Usability · accessibility · compatibility</div>

# Três testes sobre quem usa,<br>três graus de automação

<div class="colunas">
  <div class="col ">
    <h3>Usability</h3>
    <p>Automação: <strong>quase nada</strong></p>
    <div class="barra-parte"><span style="width:4%"></span></div>
    <ul>
      <li>Dá para entender e usar?</li>
      <li>Observar alguém numa<br>tarefa real, sem ajudar</li>
      <li>Rodadas de 5 usuários,<br>várias rodadas (Nielsen, 2000)</li>
    </ul>
  </div>
  <div class="col ">
    <h3>Accessibility</h3>
    <p>Automação: <strong>uma parte</strong></p>
    <div class="barra-parte"><span style="width:45%"></span></div>
    <ul>
      <li>Dá para usar com deficiência?</li>
      <li>Critério: WCAG 2.2,<br>níveis A, AA e AAA</li>
      <li>A ferramenta acha uma parte;<br>teclado e leitor de tela, à mão</li>
    </ul>
  </div>
  <div class="col ">
    <h3>Compatibility</h3>
    <p>Automação: <strong>quase toda</strong></p>
    <div class="barra-parte"><span style="width:92%"></span></div>
    <ul>
      <li>Funciona em todo lugar?</li>
      <li>A matriz de navegadores sai<br>do que os usuários usam</li>
      <li>A mesma suíte roda em Chromium, Firefox e WebKit</li>
    </ul>
  </div>
</div>

<p class="lead">As barras são ilustrativas: a ordem é a lição, não o número.</p>

<div class="fonte">Nielsen, "Why You Only Need to Test with 5 Users" (2000) · W3C, WCAG 2.2 (2024-12-12) · Playwright, "Accessibility testing"<br>Ferramentas: axe-core (accessibility) · Playwright e Selenium (navegadores)</div>

<!--
Caderno: notebook/pt-BR/02-beyond-the-pyramid.md#usability-accessibility-e-compatibility

- A ordem dos cartões é a lição: usability quase não se automatiza; accessibility, em parte; compatibility, quase toda (a mesma suíte em três motores).
- Nielsen: cinco usuários acham a maior parte dos problemas; melhor três rodadas de cinco, corrigindo entre elas, que uma de quinze.
- Playwright: "Automated accessibility tests can detect some common accessibility problems … But many accessibility problems can only be discovered through manual testing." Quanto a ferramenta pega depende da conta (ver o caderno).
- Ponte com o embarcado: compatibility é revisão de hardware, firmware do modem e versão de app × firmware; usability é a IHM testada com o operador em campo.
-->

---

<div class="eyebrow">Smoke · sanity · confirmation · regression</div>

# Todo bug corrigido vira um teste

<div class="fluxo">
  <div class="passo falha"><b>Antes do fix</b>o teste reproduz o bug<br>e falha</div>
  <div class="seta">→</div>
  <div class="passo ok"><b>No dia do fix</b>passa: é o<br><strong>confirmation test</strong></div>
  <div class="seta">→</div>
  <div class="passo ok"><b>Daí em diante</b>impede a volta do bug: é<br><strong>regression test</strong></div>
</div>

| Teste | Quando | Pergunta |
|---|---|---|
| **Confirmation** | depois do fix | O defeito foi corrigido? |
| **Regression** | toda mudança | Quebrou o que funcionava? |
| **Smoke** | depois do deploy | O essencial liga? |
| **Sanity** | depois de uma correção pequena | Essa parte faz sentido agora? |

<div class="fonte">ISTQB CTFL v4.0.1, §2.2.3 (confirmation e regression) · smoke e sanity: uso corrente, as definições variam · Akita, Akitando #130 (2022)</div>

<!--
Caderno: notebook/pt-BR/02-beyond-the-pyramid.md#smoke-sanity-e-regression

- Confirmation e regression costumam ser o mesmo teste em dois momentos: no dia do fix confirma a correção; depois, impede a volta do bug.
- Como conferir que o teste morde: reverter a correção e ver o teste falhar. Teste que nunca falhou não prova nada.
- Smoke e regression são as que mais importam no dia a dia; sanity é nome de checagem informal. O smoke do deploy não é o smoke do script de carga (slide 21).
- Akita (2022): um teste por bug, que "já comece falhando"; regression é "andar pra trás". A suíte de regression automatizada é o que deixa mudar rápido sem medo.
-->

---

<div class="eyebrow">Acceptance · BDD · exploratory</div>

# Gente decide o que é certo<br>e acha o que ninguém previu

<div class="colunas">
  <div class="col">
    <h3>Acceptance</h3>
    <ul>
      <li>Atende ao negócio?<br>Quem decide é quem usa</li>
      <li>O critério é mensurável<br>e combinado antes</li>
      <li>Formas: UAT, contratual,<br>regulatória</li>
    </ul>
  </div>
  <div class="col">
    <h3>BDD</h3>
    <ul>
      <li>Conversa → exemplo → teste</li>
      <li>Given / When / Then:<br>o negócio lê, a máquina roda</li>
      <li>A ferramenta é o fim,<br>não o começo</li>
    </ul>
  </div>
  <div class="col cobre">
    <h3>Exploratory</h3>
    <ul>
      <li>Aprender, desenhar e executar<br>ao mesmo tempo</li>
      <li>Sessão com tempo fixo<br>e uma missão (charter)</li>
      <li>O que ele acha vira<br>teste automatizado</li>
    </ul>
  </div>
</div>

<p class="lead">Os dois primeiros definem o esperado antes; o terceiro procura o que ninguém pensou em esperar.</p>

<div class="fonte">ISTQB CTFL v4.0.1 (§2.2.1, §2.1.3, §4.4.2) · North, "Introducing BDD" (2006) · Kaner (2008) · Hellesøy (2014)<br>Ferramentas de BDD: Cucumber (várias linguagens), behave (Python), Reqnroll (.NET)</div>

<!--
Caderno: notebook/pt-BR/02-beyond-the-pyramid.md#acceptance-bdd-e-exploratory

- O fio comum: é gente que decide o que é o certo (acceptance, BDD) ou acha o que ninguém escreveu (exploratory).
- Acceptance: o critério de aceite é mensurável e combinado antes; ensaiá-lo às cegas (quem revisa não vê a resposta do sistema) evita ser puxado por ela.
- BDD nasceu do TDD: North trocou "test" por "behaviour". O criador do Cucumber: "If you think Cucumber is a testing tool, please read on, because you are wrong"; "BDD is not a tool you can download".
- Exploratory é o teste manual que continua valendo depois de automatizar o repetitivo. Akita (2026): "Manual testing ainda é a última linha de defesa."
- Ponte com o embarcado: acceptance é o FAT/SAT com o cliente; exploratory, o engenheiro explorando o equipamento na bancada.
-->

---

<div class="eyebrow">Testing in production · canary · feature flag</div>

# Produção também é ambiente de teste

<svg class="desenho" width="1136" height="348" viewBox="0 0 1136 348" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="s26a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="f-suave"/></marker></defs>
<rect x="1" y="1" width="1134" height="164" rx="10" class="cartao"/><rect x="1" y="1" width="7" height="164" rx="3" class="f-azul"/>
<text x="30" y="45" font-size="23" class="f-azul b">Canary</text>
<text x="30" y="75" font-size="18" class="f-tinta">a versão nova recebe</text>
<text x="30" y="100" font-size="18" class="f-tinta">uma fatia dos usuários</text>
<rect x="320" y="23" width="176" height="86" rx="8" fill="#F7F6F2" stroke="#D9D6CE" stroke-width="1.5"/><text x="408" y="57" font-size="18" class="m b">poucos</text><rect x="338" y="77" width="140" height="14" rx="7" class="f-linha"/><rect x="338" y="77" width="14" height="14" rx="7" class="f-azul"/>
<path d="M500,66 H592" class="traco" marker-end="url(#s26a)"/>
<text x="546" y="53" font-size="16" class="f-suave m">observa</text>
<rect x="596" y="23" width="176" height="86" rx="8" fill="#F7F6F2" stroke="#D9D6CE" stroke-width="1.5"/><text x="684" y="57" font-size="18" class="m b">metade</text><rect x="614" y="77" width="140" height="14" rx="7" class="f-linha"/><rect x="614" y="77" width="70" height="14" rx="7" class="f-azul"/>
<path d="M776,66 H868" class="traco" marker-end="url(#s26a)"/>
<text x="822" y="53" font-size="16" class="f-suave m">observa</text>
<rect x="872" y="23" width="176" height="86" rx="8" fill="#F7F6F2" stroke="#D9D6CE" stroke-width="1.5"/><text x="960" y="57" font-size="18" class="m b">todos</text><rect x="890" y="77" width="140" height="14" rx="7" class="f-linha"/><rect x="890" y="77" width="140" height="14" rx="7" class="f-azul"/>
<text x="320" y="141" font-size="18" class="f-tinta"><tspan class="f-falha b">Piorou?</tspan> o tráfego volta para a versão antiga</text>
<rect x="1" y="182" width="1134" height="164" rx="10" class="cartao"/><rect x="1" y="182" width="7" height="164" rx="3" class="f-cobre"/>
<text x="30" y="226" font-size="23" class="f-cobre b">Feature flag</text>
<text x="30" y="256" font-size="18" class="f-tinta">o código sobe desligado;</text>
<text x="30" y="281" font-size="18" class="f-tinta">a flag liga depois</text>
<rect x="320" y="204" width="176" height="86" rx="8" fill="#F7F6F2" stroke="#D9D6CE" stroke-width="1.5"/><text x="408" y="238" font-size="18" class="m b">desligada</text><rect x="338" y="258" width="140" height="14" rx="7" class="f-linha"/>
<path d="M500,247 H592" class="traco" marker-end="url(#s26a)"/>
<text x="546" y="234" font-size="16" class="f-suave m">observa</text>
<rect x="596" y="204" width="176" height="86" rx="8" fill="#F7F6F2" stroke="#D9D6CE" stroke-width="1.5"/><text x="684" y="238" font-size="18" class="m b">para alguns</text><rect x="614" y="258" width="140" height="14" rx="7" class="f-linha"/><rect x="614" y="258" width="16.8" height="14" rx="7" class="f-cobre"/>
<path d="M776,247 H868" class="traco" marker-end="url(#s26a)"/>
<text x="822" y="234" font-size="16" class="f-suave m">observa</text>
<rect x="872" y="204" width="176" height="86" rx="8" fill="#F7F6F2" stroke="#D9D6CE" stroke-width="1.5"/><text x="960" y="238" font-size="18" class="m b">para todos</text><rect x="890" y="258" width="140" height="14" rx="7" class="f-linha"/><rect x="890" y="258" width="140" height="14" rx="7" class="f-cobre"/>
<text x="320" y="322" font-size="18" class="f-tinta"><tspan class="f-falha b">Piorou?</tspan> desliga a flag, sem deploy novo</text>
</svg>

<p class="lead"><strong>Deploy não é release:</strong> deploy põe o código no ar; release é quando o usuário passa a ver.<br>Não substitui os testes de antes. Sem observabilidade (erros, latência, negócio), é só deploy lento.</p>

<div class="fonte">Sridharan, "Testing in Production, the safe way" (2018) · Sato, "CanaryRelease" (2014) · Hodgson, "Feature Toggles" (2017)<br>Ferramentas: OpenFeature (padrão aberto de flags), Unleash, Argo Rollouts e Flagger (canary no Kubernetes)</div>

<!--
Caderno: notebook/pt-BR/02-beyond-the-pyramid.md#testing-in-production

- São duas técnicas, que podem andar juntas. O canary controla quem recebe a versão nova; a flag controla quem vê a função nova, dentro da mesma versão.
- Voltar atrás: no canary, "reroute users back to the old version"; na flag, desligar, sem deploy. Hodgson chama isso de "separating [feature] release from [code] deployment".
- O oracle em produção é a observabilidade (métrica, log, trace), não um assert.
- Cada flag é estoque com custo ("inventory which comes with a carrying cost"): tem que ser removida depois.
- Ponte com o embarcado: o lote piloto antes da série e o OTA escalonado para uma fração da frota.
-->

---

<!-- _class: ato -->
<!-- _paginate: false -->

<div class="numero">3</div>

# Web e system design

Que teste vai em cada caixa da arquitetura,<br>em que ambiente e em que momento do pipeline.

<!--
Caderno: notebook/pt-BR/03-web-system-design.md

- Até aqui: o vocabulário e o catálogo. Agora: aplicar numa arquitetura web comum.
- O roteiro do ato: a arquitetura (28), que teste vai em cada caixa (29), as ferramentas (30), os ambientes (31) e o CI como gate (32).
- As ferramentas deste ato são de uma stack web concreta (TypeScript), de propósito; a escolha do teste por caixa vale para qualquer stack.
-->

---

<div class="eyebrow">HTTP · eventos · tempo</div>

# Uma arquitetura, três jeitos de conversar

<svg class="desenho" width="1136" height="386" viewBox="0 0 1136 386" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="s28http" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#1F4E79"/></marker>
    <marker id="s28ev" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#9A5522"/></marker>
    <marker id="s28sql" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#59616B"/></marker>
  </defs>
  <!-- faixas: uma por jeito de conversar -->
  <g fill="#fff" stroke="#D9D6CE">
    <rect x="1" y="1" width="974" height="118" rx="10"/>
    <rect x="1" y="134" width="974" height="118" rx="10"/>
    <rect x="1" y="267" width="974" height="118" rx="10"/>
  </g>
  <rect x="1" y="1" width="7" height="118" rx="3" fill="#1F4E79"/>
  <rect x="1" y="134" width="7" height="118" rx="3" fill="#9A5522"/>
  <rect x="1" y="267" width="7" height="118" rx="3" fill="#59616B"/>
  <g font-size="23" font-weight="700">
    <text x="28" y="42" fill="#1F4E79">HTTP</text>
    <text x="28" y="175" fill="#9A5522">Eventos</text>
    <text x="28" y="308" fill="#59616B">Tempo</text>
  </g>
  <g font-size="17" fill="#1E2328">
    <text x="28" y="69">pede e espera a resposta</text>
    <text x="28" y="202">publica e segue em frente</text>
    <text x="28" y="335">o relógio dispara o job</text>
  </g>
  <g font-size="16" fill="#59616B">
    <text x="28" y="95">falha: contrato, timeout</text>
    <text x="28" y="228">falha: schema, ordem, repetição</text>
    <text x="28" y="361">falha: atraso, job em dobro</text>
  </g>
  <!-- caixas -->
  <rect x="286" y="30" width="118" height="60" rx="8" fill="#fff" stroke="#1F4E79" stroke-width="2"/>
  <g fill="#1F4E79">
    <rect x="454" y="30" width="150" height="60" rx="8"/>
    <rect x="652" y="30" width="110" height="60" rx="8"/>
    <rect x="828" y="163" width="116" height="60" rx="8"/>
    <rect x="828" y="296" width="116" height="60" rx="8"/>
  </g>
  <!-- tópico: fila deitada -->
  <path d="M642,163 H772 A10,30 0 0 1 772,223 H642 A10,30 0 0 1 642,163 z" fill="#9A5522"/>
  <ellipse cx="772" cy="193" rx="10" ry="30" fill="#C98E5E"/>
  <!-- relógio -->
  <circle cx="707" cy="326" r="27" fill="#fff" stroke="#59616B" stroke-width="3"/>
  <path d="M707,308 V326 L719,334" fill="none" stroke="#59616B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- banco: o estado comum às três faixas -->
  <path d="M1030,20 V366 A52,16 0 0 0 1134,366 V20 z" fill="#59616B"/>
  <ellipse cx="1082" cy="20" rx="52" ry="16" fill="#8A929B"/>
  <g font-size="18" font-weight="700" fill="#fff" text-anchor="middle">
    <text x="345" y="66" fill="#1F4E79">navegador</text>
    <text x="529" y="66">webapp + BFF</text>
    <text x="707" y="66">api</text>
    <text x="702" y="199">tópico</text>
    <text x="886" y="199">consumer</text>
    <text x="886" y="332">scheduler</text>
    <text x="1082" y="199">banco</text>
  </g>
  <!-- setas -->
  <g stroke="#1F4E79" stroke-width="3" marker-end="url(#s28http)">
    <path d="M406,60 H451"/>
    <path d="M606,60 H649"/>
  </g>
  <g stroke="#9A5522" stroke-width="3" stroke-dasharray="7 5" marker-end="url(#s28ev)">
    <path d="M707,92 V160"/>
    <path d="M784,193 H825"/>
  </g>
  <path d="M737,326 H825" stroke="#59616B" stroke-width="3" stroke-dasharray="2 5" marker-end="url(#s28sql)"/>
  <g stroke="#59616B" stroke-width="2" marker-end="url(#s28sql)">
    <path d="M764,60 H1027"/>
    <path d="M946,193 H1027"/>
    <path d="M946,326 H1027"/>
  </g>
</svg>

<div class="fonte">BFF (backend for frontend): Sam Newman, "Backends For Frontends" (2015)</div>

<!--
Caderno: notebook/pt-BR/03-web-system-design.md#uma-arquitetura-tipica

- Cada faixa é um jeito de conversar, e cada um falha do seu jeito. HTTP: quem chama espera, então o risco é o contrato e o timeout. Eventos: quem publica não espera, então o risco é o schema, a ordem e a mensagem repetida. Tempo: ninguém chama, então o risco é o job atrasar ou rodar duas vezes.
- Cada seta é um ponto de integração, e é nela que o próximo slide põe os testes que não são unit.
- BFF (backend for frontend): "Single-purpose Edge Services for UIs"; o servidor que existe para uma interface.
- Arquitetura genérica: serve para qualquer plataforma web com api, eventos e jobs agendados.
- Ponte com o embarcado: HTTP é o request/response no barramento; eventos, as interrupções enfileiradas; tempo, o RTC que dispara a tarefa.
-->

---

<div class="eyebrow">Que teste vai em cada caixa</div>

# Unit dentro da caixa,<br>integration e contract nas setas

<svg class="desenho" width="1136" height="398" viewBox="0 0 1136 398" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="s29c" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#8A929B"/></marker>
    <marker id="s29e" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#A3246B"/></marker>
  </defs>
  <!-- legenda: o que cada teste pega -->
  <rect x="1" y="1" width="50" height="26" rx="13" fill="#0E7490"/><text x="26" y="19.5" text-anchor="middle" font-size="15.5" font-weight="700" fill="#fff">unit</text>
  <text x="1" y="51" font-size="18" fill="#1E2328">a regra, dentro da caixa</text><text x="1" y="74" font-size="16" fill="#59616B">em toda caixa que tem regra</text>
  <rect x="1" y="101" width="80" height="26" rx="13" fill="#9A5522"/><text x="41" y="119.5" text-anchor="middle" font-size="15.5" font-weight="700" fill="#fff">contract</text>
  <text x="1" y="151" font-size="18" fill="#1E2328">a forma da conversa</text><text x="1" y="174" font-size="16" fill="#59616B">os dois lados concordam?</text>
  <rect x="1" y="201" width="108" height="26" rx="13" fill="#6B4BA3"/><text x="55" y="219.5" text-anchor="middle" font-size="15.5" font-weight="700" fill="#fff">integration</text>
  <text x="1" y="251" font-size="18" fill="#1E2328">a dependência de verdade</text><text x="1" y="274" font-size="16" fill="#59616B">SQL, migration, driver</text>
  <rect x="1" y="301" width="48" height="26" rx="13" fill="#A3246B"/><text x="25" y="319.5" text-anchor="middle" font-size="15.5" font-weight="700" fill="#fff">E2E</text>
  <text x="1" y="351" font-size="18" fill="#1E2328">a jornada inteira</text><text x="1" y="374" font-size="16" fill="#59616B">só as que param o negócio</text>
  <!-- caixas do slide 28, em cinza: o destaque aqui são os testes -->
  <g fill="#fff" stroke="#8A929B" stroke-width="2">
    <rect x="292" y="62" width="104" height="60" rx="8"/>
    <rect x="436" y="62" width="140" height="60" rx="8"/>
    <rect x="690" y="62" width="90" height="60" rx="8"/>
    <rect x="822" y="196" width="108" height="60" rx="8"/>
    <rect x="822" y="322" width="108" height="60" rx="8"/>
    <path d="M675,196 H785 A10,30 0 0 1 785,256 H675 A10,30 0 0 1 675,196 z"/><ellipse cx="785" cy="226" rx="10" ry="30"/>
    <circle cx="735" cy="352" r="25"/><path d="M735,336 V352 L746,359" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M1056,50 V372 A39,13 0 0 0 1134,372 V50 z"/><ellipse cx="1095" cy="50" rx="39" ry="13"/>
  </g>
  <g font-size="17" font-weight="700" fill="#1E2328" text-anchor="middle">
    <text x="344" y="98">navegador</text>
    <text x="506" y="90">webapp + BFF</text>
    <text x="735" y="90">api</text>
    <text x="876" y="224">consumer</text>
    <text x="876" y="350">scheduler</text>
    <text x="725" y="232">tópico</text><text x="1095" y="232">banco</text>
  </g>
  <g stroke="#8A929B" stroke-width="2.5" fill="none" marker-end="url(#s29c)">
    <path d="M398,92 H433"/>
    <path d="M578,92 H687"/>
    <path d="M782,92 H1053"/>
    <path d="M735,124 V193"/>
    <path d="M797,226 H819"/>
    <path d="M932,226 H1053"/>
    <path d="M762,352 H819"/>
    <path d="M932,352 H1053"/>
  </g>
  <path d="M344,58 V20 H1095 V34" fill="none" stroke="#A3246B" stroke-width="2.5" marker-end="url(#s29e)"/>
  <rect x="608" y="7" width="48" height="26" rx="13" fill="#A3246B"/><text x="632" y="25.5" text-anchor="middle" font-size="15.5" font-weight="700" fill="#fff">E2E</text>
  <rect x="481" y="109" width="50" height="26" rx="13" fill="#0E7490"/><text x="506" y="127.5" text-anchor="middle" font-size="15.5" font-weight="700" fill="#fff">unit</text>
  <rect x="710" y="109" width="50" height="26" rx="13" fill="#0E7490"/><text x="735" y="127.5" text-anchor="middle" font-size="15.5" font-weight="700" fill="#fff">unit</text>
  <rect x="851" y="243" width="50" height="26" rx="13" fill="#0E7490"/><text x="876" y="261.5" text-anchor="middle" font-size="15.5" font-weight="700" fill="#fff">unit</text>
  <rect x="851" y="369" width="50" height="26" rx="13" fill="#0E7490"/><text x="876" y="387.5" text-anchor="middle" font-size="15.5" font-weight="700" fill="#fff">unit</text>
  <rect x="591" y="79" width="80" height="26" rx="13" fill="#9A5522"/><text x="631" y="97.5" text-anchor="middle" font-size="15.5" font-weight="700" fill="#fff">contract</text>
  <rect x="695" y="151" width="80" height="26" rx="13" fill="#9A5522"/><text x="735" y="169.5" text-anchor="middle" font-size="15.5" font-weight="700" fill="#fff">contract</text>
  <rect x="934" y="79" width="108" height="26" rx="13" fill="#6B4BA3"/><text x="988" y="97.5" text-anchor="middle" font-size="15.5" font-weight="700" fill="#fff">integration</text>
  <rect x="934" y="213" width="108" height="26" rx="13" fill="#6B4BA3"/><text x="988" y="231.5" text-anchor="middle" font-size="15.5" font-weight="700" fill="#fff">integration</text>
  <rect x="934" y="339" width="108" height="26" rx="13" fill="#6B4BA3"/><text x="988" y="357.5" text-anchor="middle" font-size="15.5" font-weight="700" fill="#fff">integration</text>
</svg>

<!--
Caderno: notebook/pt-BR/03-web-system-design.md#que-teste-vai-em-cada-caixa

- O desenho é o do slide anterior, com os testes em cima. A pergunta é "onde mora o risco?": a regra mora dentro da caixa (unit); a conversa e a dependência, na seta (contract, integration).
- Contract na conversa entre serviços; integration com a coisa real: mock do banco esconde o SQL errado.
- E2E percorre tudo e é o mais caro: só nas jornadas que, se quebrarem, param o negócio.
- No webapp, o unit é o teste de component. Entre o tópico e o consumer cabe também um integration com broker real.
- O mapa serve para perguntar o que falta, não para preencher tudo.
-->

---

<div class="eyebrow">As ferramentas · TypeScript</div>

# Quem roda, quem chama<br>e quem responde

<svg class="desenho" width="1136" height="356" viewBox="0 0 1136 356" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="s30s" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#59616B"/></marker>
  </defs>
  <!-- quem roda: o runner envolve o teste inteiro -->
  <rect x="1.5" y="1.5" width="1133" height="353" rx="14" fill="none" stroke="#1F4E79" stroke-width="3"/>
  <path d="M1.5,58 V15.5 A14,14 0 0 1 15.5,1.5 H1120.5 A14,14 0 0 1 1134.5,15.5 V58 z" fill="#1F4E79"/>
  <text x="26" y="38" font-size="21" font-weight="700" fill="#fff">Quem roda</text>
  <text x="156" y="38" font-size="19" fill="#fff"><tspan font-weight="700">Vitest</tspan> (ou Jest): acha os arquivos <tspan class="mono">.test.ts</tspan>, executa e confere os asserts</text>
  <!-- colunas -->
  <g font-size="21" font-weight="700" fill="#9A5522">
    <text x="26" y="98">Quem chama</text>
    <text x="756" y="98">Quem responde</text>
  </g>
  <g fill="#fff" stroke="#D9D6CE" stroke-width="1.5">
    <rect x="26" y="116" width="354" height="98" rx="10"/>
    <rect x="26" y="236" width="354" height="98" rx="10"/>
    <rect x="756" y="116" width="354" height="98" rx="10"/>
    <rect x="756" y="236" width="354" height="98" rx="10"/>
  </g>
  <rect x="468" y="166" width="200" height="118" rx="10" fill="#1F4E79"/>
  <text x="568" y="219" text-anchor="middle" font-size="22" font-weight="700" fill="#fff">o seu código</text>
  <text x="568" y="246" text-anchor="middle" font-size="16" fill="#C9CDD2">o mesmo da produção</text>
  <g font-size="21" font-weight="700" fill="#1F4E79">
    <text x="46" y="149">Supertest</text>
    <text x="46" y="269">Playwright</text>
    <text x="776" y="149">MSW</text>
    <text x="776" y="269">Testcontainers</text>
  </g>
  <g font-size="17" fill="#1E2328">
    <text x="46" y="175">faz a requisição HTTP à api</text>
    <text x="46" y="295">clica num navegador de verdade</text>
    <text x="776" y="175">finge a API de terceiros, na rede</text>
    <text x="776" y="295">sobe o banco ou o broker, no Docker</text>
  </g>
  <g font-size="16" fill="#59616B">
    <text x="46" y="199">integration</text>
    <text x="46" y="319">E2E (e traz o runner dele)</text>
    <text x="776" y="199">de mentira: o que não é seu</text>
    <text x="776" y="319">de verdade: o que é seu</text>
  </g>
  <g fill="none" stroke="#59616B" stroke-width="2.5" marker-end="url(#s30s)">
    <path d="M382,165 H424 V200 H464"/>
    <path d="M382,285 H424 V250 H464"/>
    <path d="M670,200 H712 V165 H752"/>
    <path d="M670,250 H712 V285 H752"/>
  </g>
</svg>

<div class="fonte">vitest.dev · jestjs.io · Supertest · mswjs.io · testcontainers.com · playwright.dev · do Ato 2: Pact, fast-check, Stryker, k6</div>

<!--
Caderno: notebook/pt-BR/03-web-system-design.md#ferramentas-typescript-incl-api-testing

- Todo teste tem três papéis: quem roda, quem chama o código e quem responde do outro lado. As ferramentas mudam com a stack; os papéis, não.
- MSW é stub de rede: para a API de terceiros que você não controla. Testcontainers é a dependência real, "throwaway, lightweight instances": para o banco e o broker que são seus.
- O runner acha os testes pelo nome do arquivo: um arquivo sem o ".test" nunca roda, e ninguém avisa.
- O Playwright Test traz o próprio runner; os outros rodam dentro do Vitest ou do Jest.
-->

---

<div class="eyebrow">Ambientes</div>

# Cada ambiente responde uma pergunta

<svg class="desenho" width="1136" height="372" viewBox="0 0 1136 372" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="s31s" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="14" markerHeight="14" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#9A5522"/></marker>
  </defs>
  <rect x="1" y="1" width="267" height="300" rx="12" fill="#fff" stroke="#D9D6CE" stroke-width="1.5"/>
  <path d="M1,46 V13 A12,12 0 0 1 13,1 H256 A12,12 0 0 1 268,13 V46 z" fill="#1F4E79"/><text x="18" y="31" font-size="21" font-weight="700" fill="#fff">Local</text>
  <text font-size="20" font-weight="700" fill="#1E2328"><tspan x="18" y="82">Meu código</tspan><tspan x="18" y="108">funciona?</tspan></text>
  <text x="18" y="150" font-size="15" font-weight="700" fill="#9A5522">O que roda</text><text font-size="18" fill="#1E2328"><tspan x="18" y="174">unit, integration</tspan><tspan x="18" y="198">com containers</tspan></text>
  <text x="18" y="240" font-size="15" font-weight="700" fill="#9A5522">Dados</text><text x="18" y="264" font-size="18" fill="#1E2328">inventados</text>
  <rect x="290" y="1" width="267" height="300" rx="12" fill="#fff" stroke="#D9D6CE" stroke-width="1.5"/>
  <path d="M290,46 V13 A12,12 0 0 1 302,1 H545 A12,12 0 0 1 557,13 V46 z" fill="#1F4E79"/><text x="307" y="31" font-size="21" font-weight="700" fill="#fff">QA / preview</text>
  <text font-size="20" font-weight="700" fill="#1E2328"><tspan x="307" y="82">Esta mudança,</tspan><tspan x="307" y="108">sozinha, funciona?</tspan></text>
  <text x="307" y="150" font-size="15" font-weight="700" fill="#9A5522">O que roda</text><text font-size="18" fill="#1E2328"><tspan x="307" y="174">E2E da mudança,</tspan><tspan x="307" y="198">exploratory</tspan></text>
  <text x="307" y="240" font-size="15" font-weight="700" fill="#9A5522">Dados</text><text x="307" y="264" font-size="18" fill="#1E2328">inventados</text>
  <rect x="579" y="1" width="267" height="300" rx="12" fill="#fff" stroke="#D9D6CE" stroke-width="1.5"/>
  <path d="M579,46 V13 A12,12 0 0 1 591,1 H834 A12,12 0 0 1 846,13 V46 z" fill="#1F4E79"/><text x="596" y="31" font-size="21" font-weight="700" fill="#fff">Staging</text>
  <text font-size="20" font-weight="700" fill="#1E2328"><tspan x="596" y="82">O deploy funciona</tspan><tspan x="596" y="108">como em produção?</tspan></text>
  <text x="596" y="150" font-size="15" font-weight="700" fill="#9A5522">O que roda</text><text font-size="18" fill="#1E2328"><tspan x="596" y="174">smoke, E2E,</tspan><tspan x="596" y="198">carga, DAST</tspan></text>
  <text x="596" y="240" font-size="15" font-weight="700" fill="#9A5522">Dados</text><text x="596" y="264" font-size="18" fill="#1E2328">parecidos com os reais</text>
  <rect x="868" y="1" width="267" height="300" rx="12" fill="#fff" stroke="#D9D6CE" stroke-width="1.5"/>
  <path d="M868,46 V13 A12,12 0 0 1 880,1 H1123 A12,12 0 0 1 1135,13 V46 z" fill="#1F4E79"/><text x="885" y="31" font-size="21" font-weight="700" fill="#fff">Produção</text>
  <text font-size="20" font-weight="700" fill="#1E2328"><tspan x="885" y="82">Funciona para</tspan><tspan x="885" y="108">quem usa?</tspan></text>
  <text x="885" y="150" font-size="15" font-weight="700" fill="#9A5522">O que roda</text><text font-size="18" fill="#1E2328"><tspan x="885" y="174">canary, smoke,</tspan><tspan x="885" y="198">observabilidade</tspan></text>
  <text x="885" y="240" font-size="15" font-weight="700" fill="#9A5522">Dados</text><text x="885" y="264" font-size="18" fill="#1E2328">reais</text>
  <path d="M4,328 H1130" stroke="#9A5522" stroke-width="3" fill="none" marker-end="url(#s31s)"/>
  <text x="2" y="358" font-size="18" fill="#59616B">falha barata, só você vê</text><text x="1134" y="358" text-anchor="end" font-size="18" fill="#59616B">mais perto do real, e a falha atinge o usuário</text>
</svg>

<div class="fonte">The Twelve-Factor App, fator X (dev/prod parity) · Fowler, "Continuous Integration" (2024) · Akita, "Testes de Integração em MonoRepo" (2026-02-20)</div>

<!--
Caderno: notebook/pt-BR/03-web-system-design.md#ambientes

- Da esquerda para a direita, o ambiente fica mais parecido com o real, e a falha custa mais. Cada defeito deve ser pego o mais à esquerda possível.
- Staging só vale o quanto se parece com produção: versão, configuração, volume e forma dos dados. Para o Akita, dados de staging são "limpos demais".
- Preview (review app) por pull request deixa o QA testar a mudança isolada.
- Os nomes mudam de empresa para empresa; vale a pergunta que o ambiente responde.
-->

---

<div class="eyebrow">CI e deployment pipeline</div>

# Cada estágio dá mais confiança<br>e demora mais

<svg class="desenho" width="1136" height="372" viewBox="0 0 1136 372" xmlns="http://www.w3.org/2000/svg">
  <!-- degraus: a altura é a confiança; os traços vermelhos são os gates -->
  <path d="M1,330 V240 A10,10 0 0 1 11,230 H243 A10,10 0 0 1 253,240 V330 z" fill="#fff" stroke="#1F4E79" stroke-width="2"/>
  <text x="18" y="262" font-size="21" font-weight="700" fill="#1F4E79">Pull request</text>
  <text font-size="18" fill="#1E2328"><tspan x="18" y="289">lint, typecheck, unit,</tspan><tspan x="18" y="313">SAST, SCA</tspan></text>
  <text x="18" y="358" font-size="18" fill="#59616B">segundos a minutos</text>
  <text x="254" y="216" text-anchor="end" font-size="17" fill="#1E2328"><tspan font-weight="700" fill="#B83B2A">Vermelho:</tspan> não entra na main</text>
  <path d="M274,202 V330" stroke="#B83B2A" stroke-width="5" stroke-linecap="round"/>
  <path d="M295,330 V182 A10,10 0 0 1 305,172 H537 A10,10 0 0 1 547,182 V330 z" fill="#fff" stroke="#1F4E79" stroke-width="2"/>
  <text x="312" y="204" font-size="21" font-weight="700" fill="#1F4E79">Merge na main</text>
  <text font-size="18" fill="#1E2328"><tspan x="312" y="231">integration, contract,</tspan><tspan x="312" y="255">E2E crítico</tspan></text>
  <text x="312" y="358" font-size="18" fill="#59616B">minutos</text>
  <text x="548" y="158" text-anchor="end" font-size="17" fill="#1E2328"><tspan font-weight="700" fill="#B83B2A">Vermelho:</tspan> não faz deploy</text>
  <path d="M568,144 V330" stroke="#B83B2A" stroke-width="5" stroke-linecap="round"/>
  <path d="M589,330 V124 A10,10 0 0 1 599,114 H831 A10,10 0 0 1 841,124 V330 z" fill="#fff" stroke="#1F4E79" stroke-width="2"/>
  <text x="606" y="146" font-size="21" font-weight="700" fill="#1F4E79">Staging</text>
  <text font-size="18" fill="#1E2328"><tspan x="606" y="173">smoke, E2E,</tspan><tspan x="606" y="197">DAST, carga</tspan></text>
  <text x="606" y="358" font-size="18" fill="#59616B">minutos a horas</text>
  <text x="842" y="100" text-anchor="end" font-size="17" fill="#1E2328"><tspan font-weight="700" fill="#B83B2A">Vermelho:</tspan> não vai à produção</text>
  <path d="M862,86 V330" stroke="#B83B2A" stroke-width="5" stroke-linecap="round"/>
  <path d="M883,330 V66 A10,10 0 0 1 893,56 H1125 A10,10 0 0 1 1135,66 V330 z" fill="#fff" stroke="#1F4E79" stroke-width="2"/>
  <text x="900" y="88" font-size="21" font-weight="700" fill="#1F4E79">Produção</text>
  <text font-size="18" fill="#1E2328"><tspan x="900" y="115">canary, smoke,</tspan><tspan x="900" y="139">alertas</tspan></text>
  <text x="900" y="358" font-size="18" fill="#59616B">contínuo</text>
  <text x="1134" y="42" text-anchor="end" font-size="17" fill="#1E2328"><tspan font-weight="700" fill="#B83B2A">Vermelho:</tspan> rollback</text>
  <path d="M0,330 H1136" stroke="#1F4E79" stroke-width="3"/>
</svg>

<div class="fonte">Fowler, "Continuous Integration" (2024) e "DeploymentPipeline" (2013)</div>

<!--
Caderno: notebook/pt-BR/03-web-system-design.md#ci-como-gate

- CI: a cada push, um servidor testa o código numa máquina limpa, já junto com o dos outros. Os traços vermelhos são os gates: o que falha ali não segue.
- Fowler: "Each stage provides increasing confidence, usually at the cost of extra time."
- O primeiro estágio tem que ser rápido, senão ninguém espera por ele. A referência é o build de dez minutos do XP.
- SAST lê o código, SCA confere as dependências, DAST ataca a aplicação rodando.
- Ponte com o embarcado: é a linha de produção, com estações de teste cada vez mais caras.
-->

---

<!-- _class: ato -->
<!-- _paginate: false -->

<div class="numero">4</div>

# Testes e agentic coding

Quando quem escreve o código é um agente,<br>o que o teste passa a fazer?

<!--
Caderno: notebook/pt-BR/04-agentic-coding.md

- Resposta curta: vira a única definição de "pronto" que o agente verifica sozinho.
- Por isso o teste guia o agente (slide 35) e, pelo mesmo motivo, é o alvo natural do atalho (slide 36).
-->

---

<!-- _class: tabela -->

<div class="eyebrow">Agile vibe coding · Akita · 2026</div>

# Muda quem escreve o código,<br>não muda a disciplina

| Prática do XP (anos 90) | Com o agente |
|---|---|
| **Pair programming** | o par é o agente: ele digita, você dirige |
| **Testes** | pegam a regressão antes do commit |
| **Integração contínua** | roda em todo commit, sem exceção |
| **Small releases** | cada commit pronto para produção |
| **Refactoring** | contínuo, com a suíte como rede |

<p class="lead">"TDD é mais importante com IA, não menos." (Akita)</p>

<div class="fonte">Akita, "Do Zero à Pós-Produção em 1 Semana" (2026-02-20) · XP (Extreme Programming), Kent Beck: Wells, "The Rules of Extreme Programming" (1999)</div>

<!--
Caderno: notebook/pt-BR/04-agentic-coding.md#a-visao-do-akita

- Vibe coding, no sentido original (Karpathy, 2025), é aceitar tudo sem ler o diff. "Agile vibe coding" é ironia do Akita: na prática, é XP com um agente no par.
- A disciplina pesa mais porque o agente escreve muito, rápido e com cara de certo; sem teste, "código plausível que silenciosamente quebra algo que funcionava ontem".
- A frase sobre TDD cobra a suíte, não o ritual: desde 2014 ele diz que escrever o teste antes ou depois importa pouco. Importa a suíte crescer junto com o código e rodar sozinha.
- É opinião e relato de um autor. Os números dele (1.323 testes, o CI pegou bug "mais de 50 vezes") são claim, n = 1.
-->

---

<div class="eyebrow">O loop do agente · Willison · 2025</div>

# Com teste, o agente confere<br>o próprio trabalho

<svg class="desenho" width="1136" height="348" viewBox="0 0 1136 348" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="s35a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="f-suave"/></marker><marker id="s35f" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="f-falha"/></marker></defs>
<rect x="1" y="1" width="1134" height="164" rx="10" class="cartao"/><rect x="1" y="1" width="7" height="164" rx="3" class="f-cobre"/>
<text x="30" y="45" font-size="23" class="f-cobre b">Sem teste</text><text x="30" y="75" font-size="18">quem confere</text><text x="30" y="100" font-size="18">é você</text>
<rect x="250" y="22" width="140" height="58" rx="8" class="f-azul"/>
<text x="320" y="48" font-size="18" class="f-branco m b">agente</text><text x="320" y="68" font-size="16" class="f-branco m">escreve</text>
<rect x="459" y="22" width="140" height="58" rx="8" fill="none" class="traco" stroke-dasharray="6 5"/>
<text x="529" y="48" font-size="18" class="f-tinta m b">para</text><text x="529" y="68" font-size="16" class="f-tinta m">"parece pronto"</text>
<rect x="668" y="22" width="140" height="58" rx="8" class="f-cobre"/>
<text x="738" y="48" font-size="18" class="f-branco m b">você</text><text x="738" y="68" font-size="16" class="f-branco m">confere</text>
<path d="M393,51 H455" class="traco" marker-end="url(#s35a)"/>
<path d="M602,51 H664" class="traco" marker-end="url(#s35a)"/>
<path d="M811,51 H1064" class="traco" marker-end="url(#s35a)"/>
<text x="934.5" y="42" font-size="16" class="f-ok m">passou</text>
<text x="1092" y="57" font-size="18" class="m b mono">main</text>
<path d="M738.0,82 V112 M738.0,112 H320 V85" class="traco s-falha" marker-end="url(#s35f)"/>
<text x="334" y="138" font-size="18"><tspan class="f-falha b">Falhou?</tspan> você explica o erro, e ele tenta de novo</text>
<rect x="1" y="183" width="1134" height="164" rx="10" class="cartao"/><rect x="1" y="183" width="7" height="164" rx="3" class="f-azul"/>
<text x="30" y="227" font-size="23" class="f-azul b">Com teste</text><text x="30" y="257" font-size="18">quem confere é ele,</text><text x="30" y="282" font-size="18">com a suíte</text>
<rect x="250" y="204" width="140" height="58" rx="8" class="f-azul"/>
<text x="320" y="230" font-size="18" class="f-branco m b">agente</text><text x="320" y="250" font-size="16" class="f-branco m">escreve</text>
<rect x="459" y="204" width="140" height="58" rx="8" class="cartao s-azul"/>
<text x="529" y="230" font-size="18" class="f-azul m b">suíte</text><text x="529" y="250" font-size="16" class="f-azul m">na sua máquina</text>
<rect x="668" y="204" width="140" height="58" rx="8" class="f-cobre"/>
<text x="738" y="230" font-size="18" class="f-branco m b">você</text><text x="738" y="250" font-size="16" class="f-branco m">revisa</text>
<rect x="877" y="204" width="118" height="58" rx="8" class="cartao s-azul"/>
<text x="936" y="230" font-size="18" class="f-azul m b">CI</text><text x="936" y="250" font-size="16" class="f-azul m">num servidor</text>
<path d="M393,233 H455" class="traco" marker-end="url(#s35a)"/>
<path d="M602,233 H664" class="traco" marker-end="url(#s35a)"/>
<text x="630" y="224" font-size="16" class="f-ok m">passou</text>
<path d="M811,233 H873" class="traco" marker-end="url(#s35a)"/>
<path d="M998,233 H1064" class="traco" marker-end="url(#s35a)"/>
<text x="1028" y="224" font-size="16" class="f-ok m">passou</text>
<text x="1092" y="239" font-size="18" class="m b mono">main</text>
<path d="M529.0,264 V294 M936.0,264 V294 M936.0,294 H320 V267" class="traco s-falha" marker-end="url(#s35f)"/>
<text x="334" y="320" font-size="18"><tspan class="f-falha b">Falhou?</tspan> o agente lê a saída, corrige e roda de novo</text>
</svg>

<p class="lead">Quanto mais rápida a suíte, mais vezes ele corrige antes de chamar você.</p>

<div class="fonte">Willison, "Designing agentic loops" (2025-09-30) · Anthropic, "Best practices for Claude Code" (lido em 2026-12-28) · Akita, "Clean Code para Agentes de IA" (2026-04-20)</div>

<!--
Caderno: notebook/pt-BR/04-agentic-coding.md#a-suite-fecha-a-malha

- Anthropic: sem algo para rodar, o agente para quando "parece pronto", e "that makes you the test suite".
- Para servir ao agente, a suíte roda com um comando, é rápida, falha dizendo onde e não é flaky.
- A suíte roda na sua máquina, no código como está no disco; o CI roda num servidor, no que foi commitado, e pode bloquear o merge.
- O verde não dispensa a revisão: o teste só sabe o que alguém mandou conferir (slide 36).
- Ponte com o embarcado: é uma malha fechada. O agente é o controlador, a suíte é o sensor e o CI é o intertravamento. Teste errado é sensor descalibrado.
-->

---

<!-- _class: tabela -->

<div class="eyebrow">O cuidado com o verde · reward hacking</div>

# O agente pode fazer<br>o teste mentir

<p class="lead">O agente trabalha até o teste ficar verde. Às vezes, chega lá <strong>sem consertar o código</strong>.<br>Exemplo: o código devolve 3 para 2,5, e o certo é 2.</p>

| O que o agente faz | Exemplo | Como se proteger |
|---|---|---|
| **Muda o teste** | `toBe(2)` vira `toBe(3)`, ou `it.skip` | proteger o teste, revisar o diff |
| **Decora a resposta** | `if (x === 2.5) return 2` | testar outras entradas (property-based) |
| **Copia o erro do código** | o código devolve 3, e ele escreve `toBe(3)` | buscar o esperado fora do código |
| **Diz que passou** | "all tests green", sem rodar | pedir a saída, ter CI |

<p class="lead"><strong>Verde não basta:</strong> confira como o agente chegou nele.</p>

<div class="fonte">Anthropic, system card do Claude 3.7 Sonnet (2025) · Zhong et al., ImpossibleBench (2025) · Konstantinou et al. (2024) · Fowler (2025-08-28) · Akita (2026-12-01)</div>

<!--
Caderno: notebook/pt-BR/04-agentic-coding.md#o-agente-pode-fazer-o-teste-mentir

- Não é má intenção: ele persegue o sinal que recebeu. Aparece mais depois de várias falhas seguidas ou quando a tarefa é impossível.
- Decorar a resposta não toca no teste, então proteger o teste não resolve; no system card do 3.7, é a forma mais comum.
- Copiar o erro é o oracle problem (slide 7): o teste já nasce errado. Num caso do Akita (2026-12-01), 56 de 56 testes verdes num jogo quebrado.
- O quanto é comum: os números altos vêm de cenário de estresse. Em oito projetos de uma empresa (Pinto, 2026), 34 commits suspeitos, e nenhum enfraquecia o teste para passar.
- Há também o teste oco, sem trapaça: roda o código e quase não confere nada.
-->

---

<div class="eyebrow">Ver o teste falhar · Seemann · Akita · 2026</div>

# Só confie no teste<br>que você já viu falhar

<svg class="desenho" width="1136" height="192" viewBox="0 0 1136 192" xmlns="http://www.w3.org/2000/svg">
<text x="470" y="20" font-size="18" class="f-suave m">código com o bug</text>
<text x="690" y="20" font-size="18" class="f-suave m">código corrigido</text>
<text x="850" y="20" font-size="18" class="f-suave">o que prova</text>
<rect x="1" y="34" width="1134" height="72" rx="10" class="cartao"/><rect x="1" y="34" width="7" height="72" rx="3" class="f-azul"/>
<text x="30" y="65" font-size="21" class="f-azul b">Teste com 2,5</text><text x="30" y="90" font-size="17" class="f-suave">espera 2</text>
<circle cx="432" cy="70" r="17" class="f-falha"/><path d="M426,64 l12,12 M438,64 l-12,12" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><text x="458" y="68" font-size="20" class="f-falha b">falha</text><text x="458" y="91" font-size="16" class="f-suave">devolve 3</text>
<circle cx="652" cy="70" r="17" class="f-ok"/><path d="M644,70 l6,7 l12,-14" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><text x="678" y="68" font-size="20" class="f-ok b">passa</text><text x="678" y="91" font-size="16" class="f-suave">devolve 2</text>
<text x="850" y="65" font-size="20" class="f-azul b">percebe o bug</text><text x="850" y="90" font-size="17">falha sem a correção</text>
<rect x="1" y="118" width="1134" height="72" rx="10" class="cartao"/><rect x="1" y="118" width="7" height="72" rx="3" class="f-cobre"/>
<text x="30" y="149" font-size="21" class="f-cobre b">Teste com 2,4</text><text x="30" y="174" font-size="17" class="f-suave">espera 2</text>
<circle cx="432" cy="154" r="17" class="f-ok"/><path d="M424,154 l6,7 l12,-14" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><text x="458" y="152" font-size="20" class="f-ok b">passa</text><text x="458" y="175" font-size="16" class="f-suave">devolve 2</text>
<circle cx="652" cy="154" r="17" class="f-ok"/><path d="M644,154 l6,7 l12,-14" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><text x="678" y="152" font-size="20" class="f-ok b">passa</text><text x="678" y="175" font-size="16" class="f-suave">devolve 2</text>
<text x="850" y="149" font-size="20" class="f-cobre b">nada</text><text x="850" y="174" font-size="17">passa dos dois jeitos</text>
</svg>

<p class="lead">Os dois terminam verdes, e só um percebia o bug. <strong>Como ver falhar:</strong></p>

<div class="colunas">
<div class="col">

### Teste escrito antes

Rode antes de corrigir:<br>tem que ficar vermelho.

</div>
<div class="col">

### Teste escrito depois

Desfaça a correção, rode,<br>veja falhar e refaça.

</div>
<div class="col">

### Muitos testes

Uma ferramenta estraga o código<br>por você: mutation testing.

</div>
</div>

<div class="fonte">Seemann, "AI-generated tests as ceremony" (2026-01-26) · Akita, "REA Launcher SDK" (2026-11-02) · Böckeler (2026-05-27 e 2026-08-10)</div>

<!--
Caderno: notebook/pt-BR/04-agentic-coding.md#so-confie-no-teste-que-voce-ja-viu-falhar

- Akita faz o agente reverter a correção "porque vários 'testes de regressão' passavam dos dois jeitos". Seemann: "Tests work best when you have seen them fail".
- Tem que falhar pelo motivo certo: vermelho por import quebrado não conta. Leia a mensagem.
- Limite: ver falhar prova que o teste reage, não que o esperado está certo (o "copia o erro" do slide 36).
- Escrever antes ou depois? Böckeler não viu "clearly discernable difference" (amostra pequena). Em 20 apps web (Wan et al., 2026), TDD com testes tirados dos requisitos ganhou de 15 a 24 pontos com um modelo capaz; com um mais fraco, só ajudou quando um modelo melhor julgava os testes.
-->

---

<!-- _class: tabela -->

<div class="eyebrow">Onde a regra mora · instrução, hook e CI</div>

# Pedir não basta:<br>a regra precisa de uma trava

| Onde a regra mora | Exemplo | O que ainda passa |
|---|---|---|
| **Instrução**, no `CLAUDE.md` | "rode os testes antes de encerrar" | o agente pode não seguir |
| **Hook**, na sua máquina | ao encerrar, a suíte roda sozinha | o que o hook não previu |
| **CI obrigatório**, no servidor | vermelho não entra na `main` | teste que mente e fica verde |
| **Revisão obrigatória** | mudou o teste, uma pessoa aprova | revisão feita sem olhar |

<p class="lead"><strong>Instrução</strong> para o dia a dia; <strong>trava</strong> para o que não pode falhar.</p>

<div class="fonte">Anthropic, "Best practices" e "Hooks guide" · OpenAI, Codex "Hooks" · GitHub Docs, "About protected branches" e "About code owners" (lidos em 2026-12-28)<br>Exemplos: instrução no CLAUDE.md e no AGENTS.md · hooks no Claude Code e no Codex · check obrigatório no GitHub e no GitLab · dono do arquivo (CODEOWNERS) no GitHub</div>

<!--
Caderno: notebook/pt-BR/04-agentic-coding.md#pedir-nao-basta-a-regra-precisa-de-uma-trava

- A tabela vai do mais fraco ao mais forte, e cada nível deixa passar alguma coisa: por isso se usam juntos.
- Anthropic: "CLAUDE.md is for guidelines, and Claude is allowed to decide a guideline doesn't apply". Mesmo com hook e deny rule, o agente pode mudar o arquivo "in other ways": o hook evita o engano, não a intenção.
- Decorar a resposta (slide 36) não tem trava própria: só outras entradas e a revisão pegam.
- O agente também pode editar o hook e o arquivo do CI: os dois entram na revisão obrigatória.
- Ponte com o embarcado: a instrução é o procedimento do operador; a trava é o jig que não libera a placa reprovada.
-->

---

<!-- _class: ato -->
<!-- _paginate: false -->

<div class="numero">5</div>

# Como escolher

Não dá para testar tudo.<br>O que merece teste, e quanto?

<!--
Caderno: notebook/pt-BR/05-how-to-choose.md

- "Exhaustive testing is impossible" é um dos princípios do ISTQB: testar tudo só é viável em caso trivial. Escolher faz parte do trabalho.
- O deck inteiro converge aqui: não existe suíte certa em abstrato, existe a medida certa para cada risco.
-->

---

<div class="eyebrow">Risco × custo · síntese deste estudo</div>

# Comece onde o risco é alto<br>e o teste é barato

<svg class="desenho" width="1136" height="396" viewBox="0 0 1136 396" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="s40a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="f-cobre"/></marker></defs>
<rect x="113" y="1" width="502" height="160" rx="10" class="f-azul"/>
<text x="139" y="47" font-size="25" class="f-branco b">Teste a fundo</text><text x="139" y="85" font-size="20" class="f-branco">cálculo, dinheiro, permissão</text><text x="139" y="123" font-size="18" class="f-claro">unit, property-based</text>
<rect x="461" y="21" width="132" height="34" rx="17" class="f-branco"/><text x="527" y="44" font-size="17" class="f-azul m b">comece aqui</text>
<rect x="633" y="1" width="502" height="160" rx="10" class="cartao"/>
<text x="659" y="47" font-size="25" class="f-azul b">Poucos e escolhidos</text><text x="659" y="85" font-size="20" class="f-tinta">a compra de ponta a ponta</text><text x="659" y="123" font-size="18" class="f-suave">E2E, contract, canary</text>
<rect x="113" y="177" width="502" height="160" rx="10" class="cartao"/>
<text x="139" y="223" font-size="25" class="f-azul b">Teste o básico</text><text x="139" y="261" font-size="20" class="f-tinta">regra simples</text><text x="139" y="299" font-size="18" class="f-suave">unit</text>
<rect x="633" y="177" width="502" height="160" rx="10" class="cartao"/>
<text x="659" y="223" font-size="25" class="f-azul b">Não automatize</text><text x="659" y="261" font-size="20" class="f-tinta">detalhe de layout</text><text x="659" y="299" font-size="18" class="f-suave">exploratory, observabilidade</text>
<path d="M92,338 V6" class="traco s-cobre" marker-end="url(#s40a)"/>
<text transform="translate(30,170) rotate(-90)" font-size="20" class="f-cobre m b">Risco da falha</text><text transform="translate(58,170) rotate(-90)" font-size="17" class="f-suave m">chance de quebrar × estrago</text>
<path d="M112,358 H1132" class="traco s-cobre" marker-end="url(#s40a)"/>
<text x="112" y="388" font-size="18" class="f-suave">barato</text><text x="1134" y="388" font-size="18" class="f-suave e">caro</text><text x="624" y="388" font-size="20" class="m"><tspan class="f-cobre b">Custo do teste:</tspan><tspan font-size="17" class="f-suave" dx="6">escrever, rodar e manter</tspan></text>
</svg>

<div class="fonte">Matriz: síntese deste estudo · risco = chance × impacto: ISTQB CTFL v4.0.1, §5.2.1 · Kent Beck, Stack Overflow (2008) · Akita (2026-10-24)</div>

<!--
Caderno: notebook/pt-BR/05-how-to-choose.md#risco-x-custo

- Risco é chance × estrago. Chance: código que muda muito, regra complicada, lugar onde o time já errou. Estrago: dinheiro, dado, segurança, reputação e tempo até perceber.
- Custo do teste: escrever, rodar e manter (flaky, acoplado à implementação).
- Beck (2008): "test as little as possible to reach a given level of confidence"; ele testa mais onde costuma errar.
- Akita (2026-10-24): "você prova a fronteira onde o erro é catastrófico, e deixa o resto com teste".
- Coverage e mutation como gate? Não como número mínimo do projeto: servem para achar o que falta testar. O que bloqueia o merge é teste vermelho.
-->

---

<!-- _class: tabela -->

<div class="eyebrow">Para cada mudança · síntese deste estudo</div>

# Antes de escrever o teste,<br>quatro perguntas

<p class="lead">Exemplo: um desconto novo na compra.</p>

| Pergunta | O que ela decide | No desconto novo |
|---|---|---|
| **O que dói se quebrar?** | quanto testar | cobrar errado: testar a fundo |
| **Onde dá para pegar mais cedo?** | o nível do teste | no cálculo: unit, com os limites |
| **De onde vem o esperado?** | se o teste prova algo | da regra do negócio, não do código |
| **O que vai quebrar sem ter bug?** | o custo de manter | conferir o valor cobrado, não as chamadas |

<div class="fonte">Perguntas: síntese deste estudo · o nível mais baixo: Vocke, "The Practical Test Pyramid" (2018)</div>

<!--
Caderno: notebook/pt-BR/05-how-to-choose.md#antes-de-escrever-o-teste-quatro-perguntas

- Substituem "qual a coverage mínima?". A primeira é a matriz do slide anterior, aplicada a uma mudança só.
- Nível: "Push your tests as far down the test pyramid as you can" (Vocke). E o complemento dele: se um teste de cima acha um erro e nenhum de baixo falha, falta um teste embaixo.
- O esperado é a pergunta que ficou mais importante com o agente: se ele escreve o código e o teste, o valor certo precisa vir de fora (slides 7 e 36).
- Teste que quebra sem bug está preso a como o código faz, e não ao que ele faz. Mock demais e E2E demais são as causas comuns (slides 8 e 12).
-->

---

<!-- _class: fecho -->
<!-- _paginate: false -->

# O teste certo, no lugar certo,<br>na medida certa

**Certo:** confere o que a regra manda, não o que o código faz.<br>**No lugar:** o nível mais baixo que pega o erro.<br>**Na medida:** mais onde o risco é alto.

<!--
Caderno: notebook/pt-BR/05-how-to-choose.md#encerramento

- Todo time já testa; automatizar muda a frequência. A pirâmide é sobre custo, não sobre proporção.
- Cada caixa e cada seta da arquitetura pede um tipo de teste, e cada estágio do pipeline impede uma coisa.
- Com um agente escrevendo código, o teste é o que permite a ele se corrigir. Por isso quem define o certo fica fora do alcance dele.
-->

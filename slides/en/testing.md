---
marp: true
theme: testing
paginate: true
html: true
title: Automated testing — what, how and how much to test
description: A study and reference deck on automated testing: test architecture, test types, web, agentic coding and how to choose.
---

<!-- _class: title -->
<!-- _paginate: false -->

<div class="eyebrow">Reference study · December 2026</div>

# Automated testing

## What, how and how much to test

<div class="barra"><span class="unit"></span><span class="integ"></span><span class="e2e"></span></div>

<!--
Notebook: notebook/en/README.md

- The bar on the cover is the pyramid lying down: many unit, fewer integration, few E2E.
- The three colors hold for the whole deck: teal = unit, purple = integration, magenta = E2E. Green and red are kept for the result: passed, failed.
-->

---

<!-- _class: mapa -->

<div class="eyebrow">The map</div>

# Five acts, from vocabulary to choice

<div class="atos">
  <div class="ato-card"><b>1 · Fundamentals</b>the vocabulary, the pyramid<br>and what each layer is for</div>
  <div class="ato-card"><b>2 · Beyond the pyramid</b>contract, property-based,<br>golden master, mutation…</div>
  <div class="ato-card"><b>3 · Web and system design</b>which test goes in each box<br>of the architecture</div>
  <div class="ato-card"><b>4 · Agentic coding</b>testing when the one writing<br>the code is an agent</div>
  <div class="ato-card cobre"><b>5 · How to choose</b>risk × cost:<br>the right amount</div>
  <div class="ato-card futuro"><b>Addendum · Embedded</b>in the next version: simulation,<br>HIL, bench and field</div>
</div>

<!--
Notebook: notebook/en/README.md

- The goal is not to memorize tools: it is to know how to pick the right test for each risk.
- The axis is the web world. The addendum, planned for the next version, shows the same idea with hardware underneath; until then, the bridges to embedded live in these notes.
-->

---

<!-- _class: ato -->
<!-- _paginate: false -->

<div class="numero">1</div>

# Fundamentals

The shared vocabulary, the pyramid and what each layer is for.

<!--
Notebook: notebook/en/01-fundamentals.md

- This act names what the team already does: what a test is, at which level it runs and how much it costs.
- The thread is the cost of feedback: the earlier and cheaper the test, the more often it runs.
-->

---

<div class="eyebrow">Starting point</div>

# Every team already tests.<br>Automation changes how often.

| What teams already do | Name in the literature | With automation |
|---|---|---|
| Repeat the same script before a release | manual **regression** | becomes code, runs on every commit |
| Check the essentials after a deploy | **smoke test** | becomes code, runs on every deploy |
| The bug that came back joins the script | **regression test** | becomes code, runs on every commit |
| Use it with no script, looking for surprises | **exploratory** | stays human |
| The customer validates before accepting | **acceptance** (UAT) | the decision stays human |

<!--
Notebook: notebook/en/01-fundamentals.md#every-team-already-tests

- Everything in this table is black box: the tester looks at input and output, without seeing the code.
- The difference is the script. With a script it is regression, and it automates well; without one it is exploratory, and the value is in the person thinking while testing.
- Bridge to embedded: bench = HIL, factory test = end-of-line, certification = conformance.
-->

---

<div class="eyebrow">Why automate</div>

# Automating shortens the feedback loop

<svg class="desenho" width="1136" height="392" viewBox="0 0 1136 392" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="s05a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="f-cobre"/></marker></defs>
<rect x="1" y="1" width="267" height="318" rx="10" class="cartao"/>
<text x="20" y="42" font-size="26" class="f-azul b">Seconds</text>
<text x="20" y="70" font-size="18" class="f-tinta">unit test in the editor</text>
<g><circle cx="26" cy="104" r="5" class="f-falha"/></g>
<text x="20" y="296" font-size="18" class="f-suave">one suspect change</text>
<rect x="290" y="1" width="267" height="318" rx="10" class="cartao"/>
<text x="309" y="42" font-size="26" class="f-azul b">Minutes</text>
<text x="309" y="70" font-size="18" class="f-tinta">CI on every commit</text>
<g><circle cx="315" cy="104" r="4" class="f-claro"/><circle cx="326.7" cy="104" r="4" class="f-claro"/><circle cx="338.4" cy="104" r="4" class="f-claro"/><circle cx="350.1" cy="104" r="5" class="f-falha"/><circle cx="361.8" cy="104" r="4" class="f-claro"/><circle cx="373.5" cy="104" r="4" class="f-claro"/></g>
<text x="309" y="296" font-size="18" class="f-suave">a few</text>
<rect x="579" y="1" width="267" height="318" rx="10" class="cartao"/>
<text x="598" y="42" font-size="26" class="f-azul b">Days</text>
<text x="598" y="70" font-size="18" class="f-tinta">manual QA at release</text>
<g><circle cx="604" cy="104" r="4" class="f-claro"/><circle cx="615.7" cy="104" r="4" class="f-claro"/><circle cx="627.4" cy="104" r="4" class="f-claro"/><circle cx="639.1" cy="104" r="4" class="f-claro"/><circle cx="650.8" cy="104" r="4" class="f-claro"/><circle cx="662.5" cy="104" r="4" class="f-claro"/><circle cx="674.2" cy="104" r="4" class="f-claro"/><circle cx="685.9" cy="104" r="4" class="f-claro"/><circle cx="697.6" cy="104" r="4" class="f-claro"/><circle cx="709.3" cy="104" r="4" class="f-claro"/><circle cx="721" cy="104" r="4" class="f-claro"/><circle cx="732.7" cy="104" r="4" class="f-claro"/><circle cx="744.4" cy="104" r="4" class="f-claro"/><circle cx="756.1" cy="104" r="4" class="f-claro"/><circle cx="767.8" cy="104" r="4" class="f-claro"/><circle cx="779.5" cy="104" r="4" class="f-claro"/><circle cx="791.2" cy="104" r="4" class="f-claro"/><circle cx="802.9" cy="104" r="4" class="f-claro"/><circle cx="814.6" cy="104" r="4" class="f-claro"/><circle cx="826.3" cy="104" r="4" class="f-claro"/><circle cx="604" cy="117" r="4" class="f-claro"/><circle cx="615.7" cy="117" r="4" class="f-claro"/><circle cx="627.4" cy="117" r="4" class="f-claro"/><circle cx="639.1" cy="117" r="4" class="f-claro"/><circle cx="650.8" cy="117" r="4" class="f-claro"/><circle cx="662.5" cy="117" r="4" class="f-claro"/><circle cx="674.2" cy="117" r="4" class="f-claro"/><circle cx="685.9" cy="117" r="4" class="f-claro"/><circle cx="697.6" cy="117" r="4" class="f-claro"/><circle cx="709.3" cy="117" r="4" class="f-claro"/><circle cx="721" cy="117" r="5" class="f-falha"/><circle cx="732.7" cy="117" r="4" class="f-claro"/><circle cx="744.4" cy="117" r="4" class="f-claro"/><circle cx="756.1" cy="117" r="4" class="f-claro"/><circle cx="767.8" cy="117" r="4" class="f-claro"/><circle cx="779.5" cy="117" r="4" class="f-claro"/><circle cx="791.2" cy="117" r="4" class="f-claro"/><circle cx="802.9" cy="117" r="4" class="f-claro"/><circle cx="814.6" cy="117" r="4" class="f-claro"/><circle cx="826.3" cy="117" r="4" class="f-claro"/><circle cx="604" cy="130" r="4" class="f-claro"/><circle cx="615.7" cy="130" r="4" class="f-claro"/><circle cx="627.4" cy="130" r="4" class="f-claro"/><circle cx="639.1" cy="130" r="4" class="f-claro"/><circle cx="650.8" cy="130" r="4" class="f-claro"/><circle cx="662.5" cy="130" r="4" class="f-claro"/><circle cx="674.2" cy="130" r="4" class="f-claro"/><circle cx="685.9" cy="130" r="4" class="f-claro"/></g>
<text x="598" y="296" font-size="18" class="f-suave">dozens</text>
<rect x="868" y="1" width="267" height="318" rx="10" class="cartao"/>
<text x="887" y="42" font-size="26" class="f-azul b">Weeks</text>
<text x="887" y="70" font-size="18" class="f-tinta">the customer in production</text>
<g><circle cx="893" cy="104" r="4" class="f-claro"/><circle cx="904.7" cy="104" r="4" class="f-claro"/><circle cx="916.4" cy="104" r="4" class="f-claro"/><circle cx="928.1" cy="104" r="4" class="f-claro"/><circle cx="939.8" cy="104" r="4" class="f-claro"/><circle cx="951.5" cy="104" r="4" class="f-claro"/><circle cx="963.2" cy="104" r="4" class="f-claro"/><circle cx="974.9" cy="104" r="4" class="f-claro"/><circle cx="986.6" cy="104" r="4" class="f-claro"/><circle cx="998.3" cy="104" r="4" class="f-claro"/><circle cx="1010" cy="104" r="4" class="f-claro"/><circle cx="1021.7" cy="104" r="4" class="f-claro"/><circle cx="1033.4" cy="104" r="4" class="f-claro"/><circle cx="1045.1" cy="104" r="4" class="f-claro"/><circle cx="1056.8" cy="104" r="4" class="f-claro"/><circle cx="1068.5" cy="104" r="4" class="f-claro"/><circle cx="1080.2" cy="104" r="4" class="f-claro"/><circle cx="1091.9" cy="104" r="4" class="f-claro"/><circle cx="1103.6" cy="104" r="4" class="f-claro"/><circle cx="1115.3" cy="104" r="4" class="f-claro"/><circle cx="893" cy="117" r="4" class="f-claro"/><circle cx="904.7" cy="117" r="4" class="f-claro"/><circle cx="916.4" cy="117" r="4" class="f-claro"/><circle cx="928.1" cy="117" r="4" class="f-claro"/><circle cx="939.8" cy="117" r="4" class="f-claro"/><circle cx="951.5" cy="117" r="4" class="f-claro"/><circle cx="963.2" cy="117" r="4" class="f-claro"/><circle cx="974.9" cy="117" r="4" class="f-claro"/><circle cx="986.6" cy="117" r="4" class="f-claro"/><circle cx="998.3" cy="117" r="4" class="f-claro"/><circle cx="1010" cy="117" r="4" class="f-claro"/><circle cx="1021.7" cy="117" r="4" class="f-claro"/><circle cx="1033.4" cy="117" r="4" class="f-claro"/><circle cx="1045.1" cy="117" r="4" class="f-claro"/><circle cx="1056.8" cy="117" r="4" class="f-claro"/><circle cx="1068.5" cy="117" r="4" class="f-claro"/><circle cx="1080.2" cy="117" r="4" class="f-claro"/><circle cx="1091.9" cy="117" r="4" class="f-claro"/><circle cx="1103.6" cy="117" r="4" class="f-claro"/><circle cx="1115.3" cy="117" r="4" class="f-claro"/><circle cx="893" cy="130" r="4" class="f-claro"/><circle cx="904.7" cy="130" r="4" class="f-claro"/><circle cx="916.4" cy="130" r="4" class="f-claro"/><circle cx="928.1" cy="130" r="4" class="f-claro"/><circle cx="939.8" cy="130" r="4" class="f-claro"/><circle cx="951.5" cy="130" r="4" class="f-claro"/><circle cx="963.2" cy="130" r="4" class="f-claro"/><circle cx="974.9" cy="130" r="4" class="f-claro"/><circle cx="986.6" cy="130" r="4" class="f-claro"/><circle cx="998.3" cy="130" r="4" class="f-claro"/><circle cx="1010" cy="130" r="4" class="f-claro"/><circle cx="1021.7" cy="130" r="4" class="f-claro"/><circle cx="1033.4" cy="130" r="4" class="f-claro"/><circle cx="1045.1" cy="130" r="4" class="f-claro"/><circle cx="1056.8" cy="130" r="4" class="f-claro"/><circle cx="1068.5" cy="130" r="4" class="f-claro"/><circle cx="1080.2" cy="130" r="4" class="f-claro"/><circle cx="1091.9" cy="130" r="4" class="f-claro"/><circle cx="1103.6" cy="130" r="4" class="f-claro"/><circle cx="1115.3" cy="130" r="4" class="f-claro"/><circle cx="893" cy="143" r="4" class="f-claro"/><circle cx="904.7" cy="143" r="4" class="f-claro"/><circle cx="916.4" cy="143" r="4" class="f-claro"/><circle cx="928.1" cy="143" r="4" class="f-claro"/><circle cx="939.8" cy="143" r="4" class="f-claro"/><circle cx="951.5" cy="143" r="4" class="f-claro"/><circle cx="963.2" cy="143" r="4" class="f-claro"/><circle cx="974.9" cy="143" r="4" class="f-claro"/><circle cx="986.6" cy="143" r="4" class="f-claro"/><circle cx="998.3" cy="143" r="4" class="f-claro"/><circle cx="1010" cy="143" r="4" class="f-claro"/><circle cx="1021.7" cy="143" r="4" class="f-claro"/><circle cx="1033.4" cy="143" r="4" class="f-claro"/><circle cx="1045.1" cy="143" r="4" class="f-claro"/><circle cx="1056.8" cy="143" r="4" class="f-claro"/><circle cx="1068.5" cy="143" r="4" class="f-claro"/><circle cx="1080.2" cy="143" r="4" class="f-claro"/><circle cx="1091.9" cy="143" r="4" class="f-claro"/><circle cx="1103.6" cy="143" r="4" class="f-claro"/><circle cx="1115.3" cy="143" r="4" class="f-claro"/><circle cx="893" cy="156" r="4" class="f-claro"/><circle cx="904.7" cy="156" r="4" class="f-claro"/><circle cx="916.4" cy="156" r="4" class="f-claro"/><circle cx="928.1" cy="156" r="4" class="f-claro"/><circle cx="939.8" cy="156" r="4" class="f-claro"/><circle cx="951.5" cy="156" r="4" class="f-claro"/><circle cx="963.2" cy="156" r="4" class="f-claro"/><circle cx="974.9" cy="156" r="4" class="f-claro"/><circle cx="986.6" cy="156" r="4" class="f-claro"/><circle cx="998.3" cy="156" r="4" class="f-claro"/><circle cx="1010" cy="156" r="4" class="f-claro"/><circle cx="1021.7" cy="156" r="4" class="f-claro"/><circle cx="1033.4" cy="156" r="4" class="f-claro"/><circle cx="1045.1" cy="156" r="4" class="f-claro"/><circle cx="1056.8" cy="156" r="4" class="f-claro"/><circle cx="1068.5" cy="156" r="4" class="f-claro"/><circle cx="1080.2" cy="156" r="4" class="f-claro"/><circle cx="1091.9" cy="156" r="4" class="f-claro"/><circle cx="1103.6" cy="156" r="4" class="f-claro"/><circle cx="1115.3" cy="156" r="4" class="f-claro"/><circle cx="893" cy="169" r="4" class="f-claro"/><circle cx="904.7" cy="169" r="4" class="f-claro"/><circle cx="916.4" cy="169" r="4" class="f-claro"/><circle cx="928.1" cy="169" r="4" class="f-claro"/><circle cx="939.8" cy="169" r="4" class="f-claro"/><circle cx="951.5" cy="169" r="4" class="f-claro"/><circle cx="963.2" cy="169" r="4" class="f-claro"/><circle cx="974.9" cy="169" r="4" class="f-claro"/><circle cx="986.6" cy="169" r="4" class="f-claro"/><circle cx="998.3" cy="169" r="4" class="f-claro"/><circle cx="1010" cy="169" r="4" class="f-claro"/><circle cx="1021.7" cy="169" r="4" class="f-claro"/><circle cx="1033.4" cy="169" r="4" class="f-claro"/><circle cx="1045.1" cy="169" r="4" class="f-claro"/><circle cx="1056.8" cy="169" r="4" class="f-claro"/><circle cx="1068.5" cy="169" r="4" class="f-claro"/><circle cx="1080.2" cy="169" r="4" class="f-claro"/><circle cx="1091.9" cy="169" r="4" class="f-claro"/><circle cx="1103.6" cy="169" r="4" class="f-claro"/><circle cx="1115.3" cy="169" r="4" class="f-claro"/><circle cx="893" cy="182" r="4" class="f-claro"/><circle cx="904.7" cy="182" r="4" class="f-claro"/><circle cx="916.4" cy="182" r="4" class="f-claro"/><circle cx="928.1" cy="182" r="4" class="f-claro"/><circle cx="939.8" cy="182" r="4" class="f-claro"/><circle cx="951.5" cy="182" r="4" class="f-claro"/><circle cx="963.2" cy="182" r="4" class="f-claro"/><circle cx="974.9" cy="182" r="4" class="f-claro"/><circle cx="986.6" cy="182" r="4" class="f-claro"/><circle cx="998.3" cy="182" r="4" class="f-claro"/><circle cx="1010" cy="182" r="4" class="f-claro"/><circle cx="1021.7" cy="182" r="4" class="f-claro"/><circle cx="1033.4" cy="182" r="4" class="f-claro"/><circle cx="1045.1" cy="182" r="4" class="f-claro"/><circle cx="1056.8" cy="182" r="4" class="f-claro"/><circle cx="1068.5" cy="182" r="4" class="f-claro"/><circle cx="1080.2" cy="182" r="4" class="f-claro"/><circle cx="1091.9" cy="182" r="4" class="f-claro"/><circle cx="1103.6" cy="182" r="4" class="f-claro"/><circle cx="1115.3" cy="182" r="4" class="f-claro"/><circle cx="893" cy="195" r="4" class="f-claro"/><circle cx="904.7" cy="195" r="4" class="f-claro"/><circle cx="916.4" cy="195" r="4" class="f-claro"/><circle cx="928.1" cy="195" r="4" class="f-claro"/><circle cx="939.8" cy="195" r="4" class="f-claro"/><circle cx="951.5" cy="195" r="4" class="f-claro"/><circle cx="963.2" cy="195" r="4" class="f-claro"/><circle cx="974.9" cy="195" r="4" class="f-claro"/><circle cx="986.6" cy="195" r="4" class="f-claro"/><circle cx="998.3" cy="195" r="4" class="f-claro"/><circle cx="1010" cy="195" r="4" class="f-claro"/><circle cx="1021.7" cy="195" r="4" class="f-claro"/><circle cx="1033.4" cy="195" r="5" class="f-falha"/><circle cx="1045.1" cy="195" r="4" class="f-claro"/><circle cx="1056.8" cy="195" r="4" class="f-claro"/><circle cx="1068.5" cy="195" r="4" class="f-claro"/><circle cx="1080.2" cy="195" r="4" class="f-claro"/><circle cx="1091.9" cy="195" r="4" class="f-claro"/><circle cx="1103.6" cy="195" r="4" class="f-claro"/><circle cx="1115.3" cy="195" r="4" class="f-claro"/><circle cx="893" cy="208" r="4" class="f-claro"/><circle cx="904.7" cy="208" r="4" class="f-claro"/><circle cx="916.4" cy="208" r="4" class="f-claro"/><circle cx="928.1" cy="208" r="4" class="f-claro"/><circle cx="939.8" cy="208" r="4" class="f-claro"/><circle cx="951.5" cy="208" r="4" class="f-claro"/><circle cx="963.2" cy="208" r="4" class="f-claro"/><circle cx="974.9" cy="208" r="4" class="f-claro"/><circle cx="986.6" cy="208" r="4" class="f-claro"/><circle cx="998.3" cy="208" r="4" class="f-claro"/><circle cx="1010" cy="208" r="4" class="f-claro"/><circle cx="1021.7" cy="208" r="4" class="f-claro"/><circle cx="1033.4" cy="208" r="4" class="f-claro"/><circle cx="1045.1" cy="208" r="4" class="f-claro"/><circle cx="1056.8" cy="208" r="4" class="f-claro"/><circle cx="1068.5" cy="208" r="4" class="f-claro"/><circle cx="1080.2" cy="208" r="4" class="f-claro"/><circle cx="1091.9" cy="208" r="4" class="f-claro"/><circle cx="1103.6" cy="208" r="4" class="f-claro"/><circle cx="1115.3" cy="208" r="4" class="f-claro"/><circle cx="893" cy="221" r="4" class="f-claro"/><circle cx="904.7" cy="221" r="4" class="f-claro"/><circle cx="916.4" cy="221" r="4" class="f-claro"/><circle cx="928.1" cy="221" r="4" class="f-claro"/><circle cx="939.8" cy="221" r="4" class="f-claro"/><circle cx="951.5" cy="221" r="4" class="f-claro"/><circle cx="963.2" cy="221" r="4" class="f-claro"/><circle cx="974.9" cy="221" r="4" class="f-claro"/><circle cx="986.6" cy="221" r="4" class="f-claro"/><circle cx="998.3" cy="221" r="4" class="f-claro"/><circle cx="1010" cy="221" r="4" class="f-claro"/><circle cx="1021.7" cy="221" r="4" class="f-claro"/><circle cx="1033.4" cy="221" r="4" class="f-claro"/><circle cx="1045.1" cy="221" r="4" class="f-claro"/><circle cx="1056.8" cy="221" r="4" class="f-claro"/><circle cx="1068.5" cy="221" r="4" class="f-claro"/><circle cx="1080.2" cy="221" r="4" class="f-claro"/><circle cx="1091.9" cy="221" r="4" class="f-claro"/><circle cx="1103.6" cy="221" r="4" class="f-claro"/><circle cx="1115.3" cy="221" r="4" class="f-claro"/><circle cx="893" cy="234" r="4" class="f-claro"/><circle cx="904.7" cy="234" r="4" class="f-claro"/><circle cx="916.4" cy="234" r="4" class="f-claro"/><circle cx="928.1" cy="234" r="4" class="f-claro"/><circle cx="939.8" cy="234" r="4" class="f-claro"/><circle cx="951.5" cy="234" r="4" class="f-claro"/><circle cx="963.2" cy="234" r="4" class="f-claro"/><circle cx="974.9" cy="234" r="4" class="f-claro"/><circle cx="986.6" cy="234" r="4" class="f-claro"/><circle cx="998.3" cy="234" r="4" class="f-claro"/><circle cx="1010" cy="234" r="4" class="f-claro"/><circle cx="1021.7" cy="234" r="4" class="f-claro"/><circle cx="1033.4" cy="234" r="4" class="f-claro"/><circle cx="1045.1" cy="234" r="4" class="f-claro"/><circle cx="1056.8" cy="234" r="4" class="f-claro"/><circle cx="1068.5" cy="234" r="4" class="f-claro"/><circle cx="1080.2" cy="234" r="4" class="f-claro"/><circle cx="1091.9" cy="234" r="4" class="f-claro"/><circle cx="1103.6" cy="234" r="4" class="f-claro"/><circle cx="1115.3" cy="234" r="4" class="f-claro"/><circle cx="893" cy="247" r="4" class="f-claro"/><circle cx="904.7" cy="247" r="4" class="f-claro"/><circle cx="916.4" cy="247" r="4" class="f-claro"/><circle cx="928.1" cy="247" r="4" class="f-claro"/><circle cx="939.8" cy="247" r="4" class="f-claro"/><circle cx="951.5" cy="247" r="4" class="f-claro"/><circle cx="963.2" cy="247" r="4" class="f-claro"/><circle cx="974.9" cy="247" r="4" class="f-claro"/><circle cx="986.6" cy="247" r="4" class="f-claro"/><circle cx="998.3" cy="247" r="4" class="f-claro"/><circle cx="1010" cy="247" r="4" class="f-claro"/><circle cx="1021.7" cy="247" r="4" class="f-claro"/><circle cx="1033.4" cy="247" r="4" class="f-claro"/><circle cx="1045.1" cy="247" r="4" class="f-claro"/><circle cx="1056.8" cy="247" r="4" class="f-claro"/><circle cx="1068.5" cy="247" r="4" class="f-claro"/><circle cx="1080.2" cy="247" r="4" class="f-claro"/><circle cx="1091.9" cy="247" r="4" class="f-claro"/><circle cx="1103.6" cy="247" r="4" class="f-claro"/><circle cx="1115.3" cy="247" r="4" class="f-claro"/></g>
<text x="887" y="296" font-size="18" class="f-suave">hundreds</text>
<path d="M4,350 H1130" class="traco s-cobre" stroke-width="3" marker-end="url(#s05a)"/>
<text x="2" y="382" font-size="18" class="f-suave">only one thing changed: the cause is obvious</text>
<text x="1134" y="382" font-size="18" class="f-suave e">finding the cause becomes archaeology</text>
<circle cx="466" cy="376" r="5" class="f-falha"/><text x="480" y="382" font-size="18" class="f-suave">the change that broke it</text>
</svg>

<div class="fonte">"It costs 100× more in production" is disputed: Bossavit, <em>The Leprechauns of Software Engineering</em>, ch. 10 · quantities are illustrative</div>

<!--
Notebook: notebook/en/01-fundamentals.md#why-automate

- The strong argument is the feedback loop. Each dot is a change that went in since the last test; the red one broke something. The later the test, the more suspects.
- The "10× to 100×" figure (attributed to Boehm, 1981) rests on weak and badly cited data; use the direction, not the number.
- Bridge to embedded: the same bug costs seconds in a host test, an afternoon at the bench, and a recall or an OTA campaign with thousands of boards in the field. That is where the "100×" intuition comes from.
-->

---

<div class="eyebrow">Vocabulary</div>

# Three axes to classify a test

<svg class="desenho" width="1136" height="420" viewBox="0 0 1136 420" xmlns="http://www.w3.org/2000/svg">
<rect x="1" y="1" width="1134" height="102" rx="10" class="cartao"/>
<text x="22" y="46" font-size="24" class="f-azul b">Level</text>
<text x="22" y="74" font-size="18" class="f-suave">How much of the system?</text>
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
<text x="22" y="162" font-size="24" class="f-azul b">Type</text>
<text x="22" y="190" font-size="18" class="f-suave">What does it check?</text>
<path d="M330,152 H1040" class="traco s-linha" stroke-width="4"/>
<circle cx="330" cy="152" r="12" class="f-cobre"/>
<text x="330" y="186" font-size="17" class="m b f-tinta">functional</text>
<text x="330" y="206" font-size="16" class="m f-suave">"what"</text>
<circle cx="1040" cy="152" r="12" class="f-azul"/>
<text x="1040" y="186" font-size="17" class="m b f-tinta">non-functional</text>
<text x="1040" y="206" font-size="16" class="m f-suave">"how well"</text>
<rect x="1" y="233" width="1134" height="102" rx="10" class="cartao"/>
<text x="22" y="278" font-size="24" class="f-azul b">View</text>
<text x="22" y="306" font-size="18" class="f-suave">Does it see the code?</text>
<path d="M330,268 H1040" class="traco s-linha" stroke-width="4"/>
<circle cx="330" cy="268" r="12" class="f-cobre"/>
<text x="330" y="302" font-size="17" class="m b f-tinta">white box</text>
<text x="330" y="322" font-size="16" class="m f-suave">from the structure</text>
<circle cx="1040" cy="268" r="12" class="f-azul"/>
<text x="1040" y="302" font-size="17" class="m b f-tinta">black box</text>
<text x="1040" y="322" font-size="16" class="m f-suave">from the specification</text>
<circle cx="14" cy="372" r="10" class="f-cobre"/><text x="34" y="378" font-size="18" class="f-tinta"><tspan class="b">Unit test covering every if in a function:</tspan> component, functional, white box</text>
<circle cx="14" cy="404" r="10" class="f-azul"/><text x="34" y="410" font-size="18" class="f-tinta"><tspan class="b">Load test on the API:</tspan> system, non-functional, black box</text>
</svg>

<div class="fonte">ISTQB CTFL Syllabus v4.0.1 (2024), §2.2 · the three axes are this study's framing</div>

<!--
Notebook: notebook/en/01-fundamentals.md#the-three-axes-level-type-and-view

- A lot of confusion comes from mixing axes in a single list ("unit, regression, load, E2E, smoke…"). A test has one value on each ruler.
- The view depends on where the cases come from, not on the level: the unit test that covers every `if` is white box; one derived from the documentation, like the one on slide 7, is black box.
- ISTQB v4 has four types: functional, non-functional, black-box and white-box. Splitting out the "view" is a teaching choice of this study.
- Verification: does it meet the specification? Validation: does it meet the needs of the people using it? (ISTQB §1.1).
- Bridge to embedded: the EMC test in certification is system, non-functional, black box; the driver test on the host with a fake UART is component, functional, white box.
-->

---

<!-- _class: codigo -->

<div class="eyebrow">Anatomy of a test</div>

# Arrange, act, assert and the oracle

```ts
it("a tie goes to the even number", () => {
  // Arrange: an input right on the tie
  const input = 2.5;
  // Act: call the unit under test
  const result = roundLikePython(input);
  // Assert: compare with the oracle (Python's round gives 2)
  expect(result).toBe(2);
});
```

<p class="lead">The <strong>oracle</strong> gives the right result and comes from outside the code: here, the docs of Python's <code>round</code>.</p>

<div class="fonte">Bill Wake, "3A – Arrange, Act, Assert" (2011) · Barr et al., "The Oracle Problem in Software Testing" (IEEE TSE, 2015)</div>

<!--
Notebook: notebook/en/01-fundamentals.md#anatomy-of-a-test

- 3A: arrange, act, assert. One act per test; many chained acts make a test that is hard to diagnose.
- Oracle problem: telling correct behavior from incorrect. If the expected value comes from the implementation itself, the test only confirms what the code does.
- This comes back in Act 4 (slide 36): it is the central risk of agent-generated tests.
- Bridge to embedded: the oracle is the datasheet, the standard or the reference instrument (a calibrated multimeter, a protocol analyzer), never the firmware's own reading of itself.
-->

---

<!-- _class: tabela -->

<div class="eyebrow">Test doubles · Gerard Meszaros · 2007</div>

# Five ways to replace<br>a dependency

| Double | What it does | Web example |
|---|---|---|
| **Dummy** | Only fills a parameter; never used | a logger nobody calls |
| **Stub** | Returns canned answers | exchange rate that always says 5.00 |
| **Spy** | Stub that records how it was called | target API that records what it received |
| **Mock** | Expects the right calls; fails without them | <code>charge(100)</code>, exactly once |
| **Fake** | Real implementation, with a shortcut | in-memory database |

<div class="fonte">Fowler, "Mocks Aren't Stubs" (2007), summarizing Meszaros, <em>xUnit Test Patterns</em> (2007)</div>

<!--
Notebook: notebook/en/01-fundamentals.md#test-doubles

- Only the mock verifies behavior (the calls); the others verify state (the result).
- Too many mocks couple the test to the implementation: the code changes and the test breaks, with no bug at all.
- Bridge to embedded: the HAL fake is a fake; the simulated register that returns a fixed value is a stub.
- The tool names mislead: `jest.fn()` and `vi.fn()` are called mocks, but they are stub + spy ("Mock functions are also known as 'spies'", Jest docs). The strict mock, with the expectation set beforehand, is rare in JS.
-->

---

<!-- _class: tabela junta -->

<div class="eyebrow">Size × scope · ISTQB · Google</div>

# Level measures scope;<br>size measures resources

| Scope | small: one process | medium: one machine | large: anywhere |
|---|---|---|---|
| **component** | <span class="tag unit">unit</span> pure function | <span class="tag unit">unit</span> that opens a socket | |
| **component integration** | <span class="tag unit">unit</span> pieces together | <span class="tag integ">integration</span> with a local DB | |
| **system** | | <span class="tag e2e">E2E</span> on your machine | <span class="tag e2e">E2E</span> in the environment |
| **system integration** | | <span class="tag contract">contract</span> vs. the agreement | <span class="tag integ">integration</span> with real API |

<p class="lead">In the same row, the scope is the same and the cost is not: resources make a test expensive.<br><strong>Acceptance</strong> stays out of the table: it is about who validates.</p>

<div class="fonte">ISTQB CTFL v4.0.1 (2024) · Cohn (2009) · Winters et al., <em>Software Engineering at Google</em>, ch. 11 (2020) · the cross-tabulation is this study's</div>

<!--
Notebook: notebook/en/01-fundamentals.md#size-x-scope-istqb-levels-the-pyramid-and-google-sizes

- Google separates "size and scope": size = resources (small: one process; medium: one machine; large: anywhere); scope = how much code is validated. The color is the pyramid layer.
- The same scope fits different sizes: several pieces together in one process are still small; with a local database, medium. A unit test that opens a socket is no longer small.
- Size decides the speed, the odds of being flaky and where the test can run.
- Bridge to embedded: an on-target unit test (on the board) has unit scope and large size; the whole firmware on the host with a HAL fake has almost system scope and small size. The HAL seam is what shrinks the test.
-->

---

<div class="eyebrow">Test automation pyramid · Mike Cohn · 2009</div>

# The pyramid is about cost,<br>not proportion

<svg class="desenho" width="1136" height="394" viewBox="0 0 1136 394" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="s10a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="f-suave"/></marker></defs>
<path d="M280,4 L369,128 H191 z" class="f-e2e"/><path d="M186,136 H374 L460,256 H100 z" class="f-integ"/><path d="M94,264 H466 L556,390 H4 z" class="f-unit"/>
<text x="280" y="106" font-size="21" class="f-branco b m">E2E / UI</text>
<text x="280" y="204" font-size="23" class="f-branco b m">Integration / Service</text>
<text x="280" y="336" font-size="25" class="f-branco b m">Unit</text>
<path d="M604,388 V10" class="traco" stroke-width="3" marker-end="url(#s10a)"/>
<text transform="translate(630,200) rotate(-90)" font-size="17" class="f-suave m">slower, more expensive, more realistic</text>
<text x="672" y="48" font-size="22" class="f-e2e b">Top: few</text>
<text x="672" y="76" font-size="18" class="f-tinta">slow and fragile;</text>
<text x="672" y="101" font-size="18" class="f-tinta">give confidence in the whole system</text>
<text x="672" y="176" font-size="22" class="f-integ b">Middle: some</text>
<text x="672" y="204" font-size="18" class="f-tinta">seconds each; catch how the pieces</text>
<text x="672" y="229" font-size="18" class="f-tinta">fit (database, queue, API)</text>
<text x="672" y="308" font-size="22" class="f-unit b">Base: many</text>
<text x="672" y="336" font-size="18" class="f-tinta">milliseconds each;</text>
<text x="672" y="361" font-size="18" class="f-tinta">isolate the logic and point to the cause</text>
</svg>

<div class="fonte">Cohn, <em>Succeeding with Agile</em> (2009) · Fowler, "TestPyramid" (2012)</div>

<!--
Notebook: notebook/en/01-fundamentals.md#the-pyramid

- Cohn called the layers Unit / Service / UI; the names vary, the idea does not.
- There is no official proportion: how many tests go in each layer depends on where the risk lives (slide 13).
- Bridge to embedded: the same shape, with hardware underneath: many tests on the host, fewer at the bench and on HIL, very few in the field.
-->

---

<div class="eyebrow">What each layer is for</div>

# Each layer catches what<br>the others miss

<div class="colunas">
  <div class="col unit">
    <h3>Unit</h3>
    <ul>
      <li>A function or a class<br>(the team decides)</li>
      <li>Milliseconds,<br>no network, no database</li>
      <li><strong>Catches:</strong> logic errors and<br>edge cases (zero, empty, 0.5)</li>
      <li><strong>Misses:</strong> how the pieces fit</li>
    </ul>
  </div>
  <div class="col integ">
    <h3>Integration</h3>
    <ul>
      <li>The code with the database,<br>the queue or another API</li>
      <li>Seconds, with the real<br>dependency</li>
      <li><strong>Catches:</strong> wrong SQL,<br>migration, driver, serialization</li>
      <li><strong>Misses:</strong> the user's flow</li>
    </ul>
  </div>
  <div class="col e2e">
    <h3>E2E</h3>
    <ul>
      <li>The whole system, seen<br>from the outside</li>
      <li>Minutes,<br>with the full environment</li>
      <li><strong>Catches:</strong> the broken journey</li>
      <li><strong>Misses:</strong> where the defect is</li>
    </ul>
  </div>
</div>

<p class="lead">A failing E2E says "something broke"; a failing unit test says where.</p>

<div class="fonte">Fowler, "UnitTest" (2014) and "TestPyramid" (2012) · Vocke, "The Practical Test Pyramid" (2018)</div>

<!--
Notebook: notebook/en/01-fundamentals.md#each-layer

- Bridge to embedded: unit = a firmware function on the host; integration = driver + peripheral; E2E = the product at the bench.
- Edge case: the value at the boundary of a rule, where code tends to go wrong: zero, an empty list, the maximum, the exact half in rounding.
- A "unit" is not only a function: what counts as a unit is the team's decision (Fowler, "UnitTest", 2014).
-->

---

<div class="eyebrow">Anti-pattern · Ice-cream cone · Alister Scott</div>

# The pyramid upside down

<svg class="desenho" width="1136" height="430" viewBox="0 0 1136 430" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="s12a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="f-cobre"/></marker></defs>
<ellipse cx="230" cy="58" rx="200" ry="54" class="f-suave"/><path d="M36,120 H424 L364,214 H96 z" class="f-e2e"/><path d="M101,222 H359 L305,306 H155 z" class="f-integ"/><path d="M160,314 H300 L230,424 z" class="f-unit"/>
<text x="230" y="65" font-size="22" class="f-branco b m">manual testing</text>
<text x="230" y="175" font-size="22" class="f-branco b m">E2E / UI</text>
<text x="230" y="272" font-size="20" class="f-branco b m">integration</text>
<text x="230" y="352" font-size="18" class="f-branco b m">unit</text>
<path d="M476,40 V404" class="traco s-cobre" stroke-width="3" marker-end="url(#s12a)"/>
<text x="520" y="44" font-size="23" class="f-azul b">The symptom</text>
<text x="520" y="75" font-size="20" class="f-tinta">A lot of manual and UI testing, little unit:</text>
<text x="520" y="103" font-size="20" class="f-tinta">most of the checking sits in the priciest place.</text>
<text x="520" y="172" font-size="23" class="f-azul b">The price</text>
<text x="520" y="203" font-size="20" class="f-tinta">The suite is slow and flaky and, when it fails,</text>
<text x="520" y="231" font-size="20" class="f-tinta">it does not say where the defect is.</text>
<text x="520" y="300" font-size="23" class="f-cobre b">The way out</text>
<text x="520" y="331" font-size="20" class="f-tinta">Every bug found at the top becomes a test</text>
<text x="520" y="359" font-size="20" class="f-tinta">as low as possible.</text>
<text x="520" y="404" font-size="18" class="f-suave">Manual testing at the top is not the problem; being the bulk of it is.</text>
</svg>

<div class="fonte">Scott, "Testing Pyramids" · Vocke, "The Practical Test Pyramid" (2018)</div>

<!--
Notebook: notebook/en/01-fundamentals.md#anti-patterns-and-other-shapes

- This is where almost every project ends up when testing starts late and from the outside (QA clicking, recorded Selenium).
- The term is Alister Scott's ("Testing Pyramids"), cited by Ham Vocke in "The Practical Test Pyramid" (2018); the original date was not confirmed.
-->

---

<div class="eyebrow">Testing Trophy · Testing Honeycomb</div>

# Most of the testing goes<br>where the risk lives

<svg class="desenho" width="1136" height="330" viewBox="0 0 1136 330" xmlns="http://www.w3.org/2000/svg">
<rect x="1" y="1" width="556" height="326" rx="10" class="cartao"/>
<rect x="579" y="1" width="556" height="326" rx="10" class="cartao"/>
<text x="22" y="38" font-size="22" class="f-azul b">Testing Trophy</text>
<text x="22" y="64" font-size="17" class="f-suave">front-end apps</text>
<text x="600" y="38" font-size="22" class="f-azul b">Testing Honeycomb</text>
<text x="600" y="64" font-size="17" class="f-suave">microservices</text>
<path d="M118,86 H162 L172,122 H108 z" class="f-e2e"/><path d="M50,128 H230 C230,186 196,212 176,218 H104 C84,212 50,186 50,128 z" class="f-integ"/><path d="M112,224 H168 V262 H112 z" class="f-unit"/><path d="M84,268 H196 L208,308 H72 z" class="f-suave"/>
<text x="260" y="110" font-size="18" class="f-tinta"><tspan class="b f-e2e">E2E:</tspan> few</text>
<text x="260" y="178" font-size="18" class="f-tinta"><tspan class="b f-integ">Integration:</tspan> the widest band</text>
<text x="260" y="249" font-size="18" class="f-tinta"><tspan class="b f-unit">Unit:</tspan> some</text>
<text x="260" y="294" font-size="18" class="f-tinta"><tspan class="b f-suave">Static:</tspan> lint and types</text>
<path d="M694,84 H746 L762,106 L746,128 H694 L678,106 z" class="f-e2e"/><path d="M662,134 H778 L818,196 L778,258 H662 L622,196 z" class="f-integ"/><path d="M694,264 H746 L762,286 L746,308 H694 L678,286 z" class="f-unit"/>
<text x="836" y="102" font-size="17" class="f-e2e b">Integrated: almost none</text>
<text x="836" y="126" font-size="17" class="f-tinta">depends on another system</text>
<text x="836" y="190" font-size="17" class="f-integ b">Integration: the focus</text>
<text x="836" y="214" font-size="17" class="f-tinta">the isolated service, with a DB</text>
<text x="836" y="282" font-size="17" class="f-unit b">Implementation detail: few</text>
<text x="836" y="306" font-size="17" class="f-tinta">only the complex logic</text>
</svg>

<p class="lead">In the front end, the risk is in how components fit; in microservices, in the conversation<br>between services. In both, the top stays small.</p>

<div class="fonte">Kent C. Dodds (trophy, 2018; "Write tests. Not too many. Mostly integration.", 2019) · Schaffer and Dybeck, Spotify Engineering (honeycomb, 2018)</div>

<!--
Notebook: notebook/en/01-fundamentals.md#anti-patterns-and-other-shapes

- Trophy: for JavaScript apps, with TypeScript and lint as the "static" base. Honeycomb: for microservices, where each service has little logic and the risk is in the conversations.
- Neither revokes the pyramid: they all say "few slow, expensive tests at the top".
- A reading trap in the honeycomb: integrated and integration are opposites. Integrated "will pass or fail based on the correctness of another system" (what to avoid); integration tests the isolated service, with a real database.
- Opinions with an owner: Dodds and Spotify speak about their own context.
-->

---

<div class="eyebrow">Two traps</div>

# Coverage is not quality.<br>Flaky tests destroy trust.

<div class="colunas">
  <div class="col">
    <h3>Coverage tells what ran</h3>
<svg class="desenho" width="500" height="112" viewBox="0 0 500 112" xmlns="http://www.w3.org/2000/svg">
<text x="0" y="16" font-size="16" class="f-suave">lines that ran</text><text x="500" y="16" font-size="18" class="f-azul b e">100%</text><g transform="translate(0,24)"><rect x="0" y="0" width="500" height="22" rx="4" fill="#ECE9E1"/><rect x="0" y="0" width="500" height="22" rx="4" class="f-azul"/></g>
<text x="0" y="74" font-size="16" class="f-suave">planted defects that some test caught</text><text x="500" y="74" font-size="18" class="f-falha b e">4%</text><g transform="translate(0,82)"><rect x="0" y="0" width="500" height="22" rx="4" fill="#ECE9E1"/><rect x="0" y="0" width="20" height="22" rx="4" class="f-falha"/></g>
</svg>
    <ul>
      <li>Good for finding what was <strong>not</strong> tested</li>
      <li>The line ran; nothing says<br>the result was checked</li>
      <li>Made it a target? Tests appear just to please it</li>
    </ul>
  </div>
  <div class="col cobre">
    <h3>Flaky passes and fails on the same code</h3>
<svg class="desenho" width="500" height="112" viewBox="0 0 500 112" xmlns="http://www.w3.org/2000/svg">
<text x="0" y="16" font-size="16" class="f-suave">the same commit, eight runs</text>
<circle cx="26" cy="66" r="24" class="f-ok"/><path d="M15,66 l8,9 l15,-17" fill="none" stroke="#fff" stroke-width="4"/><circle cx="89" cy="66" r="24" class="f-ok"/><path d="M78,66 l8,9 l15,-17" fill="none" stroke="#fff" stroke-width="4"/><circle cx="152" cy="66" r="24" class="f-falha"/><path d="M143,57 l18,18 m0,-18 l-18,18" fill="none" stroke="#fff" stroke-width="4"/><circle cx="215" cy="66" r="24" class="f-ok"/><path d="M204,66 l8,9 l15,-17" fill="none" stroke="#fff" stroke-width="4"/><circle cx="278" cy="66" r="24" class="f-ok"/><path d="M267,66 l8,9 l15,-17" fill="none" stroke="#fff" stroke-width="4"/><circle cx="341" cy="66" r="24" class="f-ok"/><path d="M330,66 l8,9 l15,-17" fill="none" stroke="#fff" stroke-width="4"/><circle cx="404" cy="66" r="24" class="f-falha"/><path d="M395,57 l18,18 m0,-18 l-18,18" fill="none" stroke="#fff" stroke-width="4"/><circle cx="467" cy="66" r="24" class="f-ok"/><path d="M456,66 l8,9 l15,-17" fill="none" stroke="#fff" stroke-width="4"/>
</svg>
    <ul>
      <li>At Google (2016), ~16% of tests<br>have some flakiness</li>
      <li>Causes: time, async, network,<br>lack of isolation</li>
      <li>Red becomes noise, and nobody looks anymore</li>
    </ul>
  </div>
</div>

<div class="fonte">Fowler, "TestCoverage" (2012) · Wang et al., MutGen (IEEE TSE): "some test suites achieve 100% coverage but only 4% mutation score" · Micco, Google Testing Blog (2016) · Fowler, "Eradicating Non-Determinism in Tests" (2011)</div>

<!--
Notebook: notebook/en/01-fundamentals.md#coverage-and-flaky-tests

- Fowler: coverage is "a useful tool for finding untested parts of a codebase", and "of little use as a numeric statement of how good your tests are". Also: "I would be suspicious of anything like 100%".
- Google (2020): "There is no 'ideal code coverage number' that universally applies to all products". The number as a gate is slide 40.
- Akita (2026-02-20): "Mock everything and you get 100% coverage and zero confidence" (translated from Portuguese).
- Fowler on non-deterministic tests: "useless" and "a virulent infection". Typical causes: time, async, remote services, lack of isolation.
-->

---

<!-- _class: ato -->
<!-- _paginate: false -->

<div class="numero">2</div>

# Beyond the pyramid

The pyramid gives the level. This act is the rest:<br>techniques, types and moments in the cycle.

<!--
Notebook: notebook/en/02-beyond-the-pyramid.md

- None of this sits "outside" the levels: property-based runs as unit, contract as integration, golden master at any level. These are the other axes from slide 6.
- It is a menu: each technique earns its place by the risk it covers, and slide 16 is the index.
-->

---

<div class="eyebrow">The map of this act</div>

# Six questions the pyramid<br>does not answer

<div class="atos">
  <div class="ato-card"><b>Does the agreement<br>between services hold?</b>contract testing</div>
  <div class="ato-card"><b>Does the rule hold<br>for any input?</b>property-based testing</div>
  <div class="ato-card"><b>Did the output change?</b>golden master, characterization, snapshot, approval</div>
  <div class="ato-card"><b>Do the tests<br>catch defects?</b>mutation testing</div>
  <div class="ato-card"><b>How fast, secure<br>and usable?</b>performance, security, usability, accessibility, compatibility</div>
  <div class="ato-card cobre"><b>At which moment<br>in the cycle?</b>smoke, regression, acceptance, exploratory, production</div>
</div>

<!--
Notebook: notebook/en/02-beyond-the-pyramid.md

- Each card is a question that the level of the test does not answer; the answer is a technique, a type or a moment in the cycle.
- Almost everything here is orthogonal to the level: there is property-based testing in unit and in integration.
-->

---

<div class="eyebrow">Contract testing · Ian Robinson · 2006</div>

# Each side tests alone,<br>against the same agreement

<svg class="desenho" width="1136" height="308" viewBox="0 0 1136 308" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="s17a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="f-suave"/></marker><marker id="s17b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="f-falha"/></marker></defs>
<rect x="1" y="21" width="318" height="128" rx="10" class="cartao"/><rect x="817" y="21" width="318" height="128" rx="10" class="cartao"/>
<path d="M468,1 H640 L668,29 V169 H468 z" class="f-cobre"/><path d="M640,1 V29 H668 z" fill="#C98E5E"/>
<text x="160" y="72" font-size="24" class="f-azul b m">Consumer</text>
<text x="160" y="102" font-size="18" class="m">makes the call: webapp, BFF</text>
<text x="976" y="72" font-size="24" class="f-azul b m">Provider</text>
<text x="976" y="102" font-size="18" class="m">answers it: api, topic</text>
<text x="568" y="82" font-size="22" class="f-branco b m">contract</text>
<text x="568" y="110" font-size="16" class="f-branco m">"I use these fields"</text>
<path d="M322,85 H464" class="traco" marker-end="url(#s17a)"/><path d="M814,85 H672" class="traco" marker-end="url(#s17a)"/>
<text x="393" y="72" font-size="17" class="f-suave m">records</text>
<text x="743" y="72" font-size="17" class="f-suave m">verifies</text>
<rect x="1" y="193" width="548" height="112" rx="10" class="cartao"/><rect x="587" y="193" width="548" height="112" rx="10" class="cartao"/>
<text x="24" y="228" font-size="19" class="f-azul b">Test 1, in the consumer's CI</text>
<text x="24" y="257" font-size="18" class="f-tinta">runs against a stand-in for the provider;</text>
<text x="24" y="283" font-size="18" class="f-tinta">what it used becomes the contract</text>
<text x="610" y="228" font-size="19" class="f-azul b">Test 2, in the provider's CI</text>
<text x="610" y="257" font-size="18" class="f-tinta">replays the contract against the real code:</text>
<text x="610" y="283" font-size="18" class="f-tinta"><tspan class="f-falha b">changed a field? It goes red here</tspan></text>
</svg>

<p class="lead">Two fast tests in place of one E2E across services, and the error shows up before the deploy.<br>It works for HTTP and for messages: on a topic, the contract is the schema.</p>

<div class="fonte">Robinson, "Consumer-Driven Contracts" (2006) · Fowler, "ContractTest" (2011)<br>Tool: Pact (JS/TS, Java, Python, Go and other languages)</div>

<!--
Notebook: notebook/en/02-beyond-the-pyramid.md#contract-testing

- Pact: "Contract testing is a technique for testing an integration point by checking each application in isolation".
- Consumer-driven: the consumer writes down what it needs, and the provider proves that it delivers. The change that would break a consumer shows up in the provider's CI, before the deploy.
- Not to be confused with testing the consumer against recorded messages or a spy: there, only one side is tested. In contract testing, one side's expectation is verified by the other.
-->

---

<!-- _class: codigo junta -->

<div class="eyebrow">Property-based testing · QuickCheck · Claessen and Hughes · 2000</div>

# The rule holds<br>for any input

```ts
const tieGoesToEven = (round: (x: number) => number) =>
  fc.property(fc.integer({ min: -1_000_000, max: 1_000_000 }), (n) => {
    const r = round(n + 0.5);
    return r % 2 === 0; // on a tie, the result is always even
  });

it("on a tie, the result is even", () => {
  fc.assert(tieGoesToEven(roundLikePython));
});
```

<div class="fluxo">
  <div class="passo"><b>Draws</b>100 inputs, with a bias<br>toward the extremes</div>
  <div class="seta">→</div>
  <div class="passo falha"><b>Fails</b>with <code>Math.round</code> in its place,<br>within the first few cases</div>
  <div class="seta">→</div>
  <div class="passo cobre"><b>Shrinks</b>to the smallest that still fails:<br>n = 0 (0.5 becomes 1, odd)</div>
</div>

<div class="fonte">Claessen and Hughes, "QuickCheck" (ICFP 2000) · tools: Hypothesis (Python), fast-check (JS/TS), QuickCheck (Haskell)</div>

<!--
Notebook: notebook/en/02-beyond-the-pyramid.md#property-based-testing

- Instead of picking examples, you describe a rule and let the tool draw the inputs; on a failure, it shrinks down to the smallest case that still fails.
- The n = 0 is the edge case from slide 11, found by the tool without anyone thinking of it.
- Good for business rules, parsers, round-trip serialization, unit conversion.
- The property is a partial oracle: it does not give the exact result, it says what must always hold.
-->

---

<!-- _class: tabela -->

<div class="eyebrow">Golden master · characterization · snapshot · approval</div>

# The reference decides<br>what the test proves

| Name | The reference is… | What the test proves |
|---|---|---|
| **Golden master** | the output of a trusted version | it does the same |
| **Approval** | the output a human approved | it is still as approved |
| **Characterization** | what the legacy code does today | it has not changed, right or wrong |
| **Snapshot** | the output of the first run | it has not changed, right or wrong |

<div class="caixa cuidado"><strong>Careful:</strong> if the reference comes from the new code itself, the test freezes the current behavior, bug included.<br>A snapshot updated without reading the diff (<code>-u</code>) is a test switched off.</div>

<div class="fonte">Feathers, <em>Working Effectively with Legacy Code</em> (2004) · approvaltests.com · Vitest, "Snapshot"</div>

<!--
Notebook: notebook/en/02-beyond-the-pyramid.md#golden-master-and-characterization

- Recording the input and output of a trusted version and requiring the same result is a kind of test, with a name and a literature.
- The warning on the slide is an accidental characterization test; it comes back in Act 4, when the agent records the reference from its own code.
- Good practice: the reference comes from outside the code under test; the file is only re-recorded by a script, with the diff reviewed, never by hand; the failure shows the first point where the outputs differ, not a diff of thousands of lines.
-->

---

<!-- _class: codigo -->

<div class="eyebrow">Mutation testing · DeMillo, Lipton and Sayward · 1978</div>

# Plant a defect:<br>some test has to fail

```diff
  // on a tie, keep the even neighbor; the mutant flips the condition
- return floor % 2 === 0 ? floor : floor + 1;
+ return floor % 2 !== 0 ? floor : floor + 1;
```

<svg class="desenho" width="1136" height="204" viewBox="0 0 1136 204" xmlns="http://www.w3.org/2000/svg">
<rect x="1" y="1" width="1134" height="74" rx="10" class="cartao"/><rect x="1" y="89" width="1134" height="74" rx="10" class="cartao"/>
<text x="22" y="33" font-size="19" class="b">Suite that avoids the tie</text>
<text x="22" y="58" font-size="16" class="f-suave">100% line coverage</text>
<rect x="330" y="23" width="31" height="31" rx="5" class="f-ok"/><path d="M338,39 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="367" y="23" width="31" height="31" rx="5" class="f-ok"/><path d="M375,39 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="404" y="23" width="31" height="31" rx="5" class="f-ok"/><path d="M412,39 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="441" y="23" width="31" height="31" rx="5" class="f-ok"/><path d="M449,39 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="478" y="23" width="31" height="31" rx="5" class="f-ok"/><path d="M486,39 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="515" y="23" width="31" height="31" rx="5" class="f-ok"/><path d="M523,39 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="552" y="23" width="31" height="31" rx="5" class="f-ok"/><path d="M560,39 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="589" y="23" width="31" height="31" rx="5" class="f-falha"/><circle cx="604.5" cy="38.5" r="5" class="f-branco"/><rect x="626" y="23" width="31" height="31" rx="5" class="f-falha"/><circle cx="641.5" cy="38.5" r="5" class="f-branco"/><rect x="663" y="23" width="31" height="31" rx="5" class="f-falha"/><circle cx="678.5" cy="38.5" r="5" class="f-branco"/><rect x="700" y="23" width="31" height="31" rx="5" class="f-falha"/><circle cx="715.5" cy="38.5" r="5" class="f-branco"/><rect x="737" y="23" width="31" height="31" rx="5" class="f-falha"/><circle cx="752.5" cy="38.5" r="5" class="f-branco"/><rect x="774" y="23" width="31" height="31" rx="5" class="f-falha"/><circle cx="789.5" cy="38.5" r="5" class="f-branco"/><rect x="811" y="23" width="31" height="31" rx="5" class="f-falha"/><circle cx="826.5" cy="38.5" r="5" class="f-branco"/><rect x="848" y="23" width="31" height="31" rx="5" class="f-falha"/><circle cx="863.5" cy="38.5" r="5" class="f-branco"/><rect x="885" y="23" width="31" height="31" rx="5" class="f-falha"/><circle cx="900.5" cy="38.5" r="5" class="f-branco"/>
<text x="1114" y="46" font-size="24" class="f-falha b e">43.75%</text>
<text x="22" y="121" font-size="19" class="b">Suite with the tie cases</text>
<text x="22" y="146" font-size="16" class="f-suave">same code</text>
<rect x="330" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M338,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="367" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M375,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="404" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M412,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="441" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M449,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="478" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M486,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="515" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M523,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="552" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M560,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="589" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M597,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="626" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M634,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="663" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M671,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="700" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M708,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="737" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M745,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="774" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M782,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="811" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M819,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="848" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M856,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/><rect x="885" y="111" width="31" height="31" rx="5" class="f-ok"/><path d="M893,127 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3"/>
<text x="1114" y="134" font-size="24" class="f-ok b e">100%</text>
<rect x="2" y="180" width="18" height="18" rx="4" class="f-ok"/><rect x="290" y="180" width="18" height="18" rx="4" class="f-falha"/>
<text x="28" y="195" font-size="16" class="f-suave">mutant killed: a test failed</text>
<text x="316" y="195" font-size="16" class="f-suave">mutant survived: nobody noticed the change</text>
<text x="1134" y="195" font-size="16" class="f-suave e">mutation score</text>
</svg>

<p class="lead">The score measures whether the test <strong>reacts</strong>, not whether the expected value is right.</p>

<div class="fonte">DeMillo, Lipton and Sayward, IEEE Computer (1978) · Zhao et al. (ISSTA 2026)<br>Tools: PIT (Java) · Stryker (JS/TS, C#, Scala) · mutmut (Python) · cargo-mutants (Rust) · Mull (C/C++)</div>

<!--
Notebook: notebook/en/02-beyond-the-pyramid.md#mutation-testing

- It answers "do the tests catch defects?": the tool plants small defects (swap an operator, negate a condition) and runs the suite against each one.
- The survivor points to the missing test: data too similar, an error path never exercised, a test that passes for the wrong reason. Not every survivor calls for a test (equivalent mutant, noise).
- It measures the strength of the assert, not whether the expected value is right (Zhao et al., ISSTA 2026). It comes back in Act 4, slide 37.
- It is expensive (runs the suite once per mutant): use it on critical modules, by hand or only on the diff; not as a gate (slide 40). The idea is from 1978; there is a tool for almost every language.
- Bridge to embedded: it is fault injection in the code.
-->

---

<div class="eyebrow">Performance · resilience · chaos engineering</div>

# How much it can take<br>and how it recovers

<svg class="desenho" width="1136" height="210" viewBox="0 0 1136 210" xmlns="http://www.w3.org/2000/svg">
<rect x="1" y="1" width="218" height="178" rx="10" class="cartao"/>
<text x="20" y="34" font-size="20" class="f-azul b">Average-load</text>
<text x="20" y="60" font-size="17" class="f-tinta">a normal day?</text>
<g transform="translate(24,84)"><path d="M0,30 H170" class="traco s-linha" stroke-width="1.5" stroke-dasharray="5 5"/><path d="M0,70 L24,30 H146 L170,70" class="traco s-cobre" stroke-width="3.5" stroke-linejoin="round"/><path d="M0,72 H172" class="traco" stroke-width="1.5"/></g>
<rect x="230" y="1" width="218" height="178" rx="10" class="cartao"/>
<text x="249" y="34" font-size="20" class="f-azul b">Stress</text>
<text x="249" y="60" font-size="17" class="f-tinta">above average?</text>
<g transform="translate(253,84)"><path d="M0,30 H170" class="traco s-linha" stroke-width="1.5" stroke-dasharray="5 5"/><path d="M0,70 L30,8 H140 L170,70" class="traco s-cobre" stroke-width="3.5" stroke-linejoin="round"/><path d="M0,72 H172" class="traco" stroke-width="1.5"/></g>
<rect x="459" y="1" width="218" height="178" rx="10" class="cartao"/>
<text x="478" y="34" font-size="20" class="f-azul b">Spike</text>
<text x="478" y="60" font-size="17" class="f-tinta">a sudden peak?</text>
<g transform="translate(482,84)"><path d="M0,30 H170" class="traco s-linha" stroke-width="1.5" stroke-dasharray="5 5"/><path d="M0,66 H66 L84,2 L102,66 H170" class="traco s-cobre" stroke-width="3.5" stroke-linejoin="round"/><path d="M0,72 H172" class="traco" stroke-width="1.5"/></g>
<rect x="688" y="1" width="218" height="178" rx="10" class="cartao"/>
<text x="707" y="34" font-size="20" class="f-azul b">Soak</text>
<text x="707" y="60" font-size="17" class="f-tinta">hours on end?</text>
<g transform="translate(711,84)"><path d="M0,30 H170" class="traco s-linha" stroke-width="1.5" stroke-dasharray="5 5"/><path d="M0,70 L6,30 H170" class="traco s-cobre" stroke-width="3.5" stroke-linejoin="round"/><path d="M0,72 H172" class="traco" stroke-width="1.5"/></g>
<rect x="917" y="1" width="218" height="178" rx="10" class="cartao"/>
<text x="936" y="34" font-size="20" class="f-azul b">Breakpoint</text>
<text x="936" y="60" font-size="17" class="f-tinta">where is the limit?</text>
<g transform="translate(940,84)"><path d="M0,30 H170" class="traco s-linha" stroke-width="1.5" stroke-dasharray="5 5"/><path d="M0,70 L164,2" class="traco s-cobre" stroke-width="3.5" stroke-linejoin="round"/><path d="M0,72 H172" class="traco" stroke-width="1.5"/></g>
<text x="2" y="204" font-size="16" class="f-suave">load over time; the dashed line is the average load</text>
</svg>

<div class="colunas">
  <div class="col">
    <h3>No target, no test</h3>
    <p>Load alone is just numbers. The target comes first:<br>95% of requests under 200 ms<br>and less than 1% errors.</p>
  </div>
  <div class="col cobre">
    <h3>And when something goes down?</h3>
    <p><strong>Chaos engineering:</strong> take down a service,<br>the network or the database, with limited damage,<br>and see whether the system returns to normal.</p>
  </div>
</div>

<div class="fonte">Names and thresholds: Grafana k6 · Principles of Chaos Engineering (2019)<br>Tools: k6 (JS), Gatling (Java, JS/TS), JMeter (Java), Locust (Python)</div>

<!--
Notebook: notebook/en/02-beyond-the-pyramid.md#performance-and-resilience-load-stress-spike-soak

- Two questions: how much it can take (performance) and what happens when something goes down (resilience). The names of the shapes vary by author; these are k6's.
- The target comes before the test (threshold): it is what turns load into pass or fail. Start with the smoke (the script works at minimal load) and only then raise load and duration.
- Chaos: "the discipline of experimenting on a system in order to build confidence in the system's capability to withstand turbulent conditions in production". One step earlier: dropping the connection inside the integration test.
- Running load against a small staging measures staging, not production. Load testing is chosen by risk: a small system may not need it.
-->

---

<!-- _class: tabela junta -->

<div class="eyebrow">Security testing · OWASP</div>

# Three security lenses in the pipeline

| Lens | Looks at | Finds | When | Examples |
|---|---|---|---|---|
| **SAST** | the code, without running it | dangerous code | every commit | Semgrep, SonarQube |
| **SCA** | the dependencies | versions with known flaws | every commit | Dependabot, <code>pip-audit</code> |
| **DAST** | the running application | SQL injection, XSS | once deployed | ZAP |

<div class="caixa cuidado"><strong>What about access?</strong> No lens knows who may do what, and that is risk no. 1 in the OWASP Top 10:2025.<br>Plain integration tests cover it: every role, on every route, and anyone without permission is refused.</div>

<div class="fonte">OWASP DevSecOps Guideline (SAST, SCA, DAST) · OWASP Top 10:2025 (A01, Broken Access Control)</div>

<!--
Notebook: notebook/en/02-beyond-the-pyramid.md#security

- OWASP: DAST "can find security vulnerabilities and weaknesses in a running application by injecting malicious payloads".
- The three lenses find known patterns (dangerous code, a version with a CVE, classic injection). Who may do what in the system can only be tested by someone who knows the rule: A01:2025 is Broken Access Control.
- SCA: supply chain risk grows with the number of packages (A03:2025, Software Supply Chain Failures).
- No lens replaces a review by someone who understands the threat model.
-->

---

<div class="eyebrow">Usability · accessibility · compatibility</div>

# Three tests about the user,<br>three degrees of automation

<div class="colunas">
  <div class="col ">
    <h3>Usability</h3>
    <p>Automation: <strong>almost none</strong></p>
    <div class="barra-parte"><span style="width:4%"></span></div>
    <ul>
      <li>Can people understand<br>and use it?</li>
      <li>Watch someone do a<br>real task, without helping</li>
      <li>Rounds of 5 users,<br>several rounds (Nielsen, 2000)</li>
    </ul>
  </div>
  <div class="col ">
    <h3>Accessibility</h3>
    <p>Automation: <strong>part of it</strong></p>
    <div class="barra-parte"><span style="width:45%"></span></div>
    <ul>
      <li>Can people with<br>disabilities use it?</li>
      <li>Criterion: WCAG 2.2,<br>levels A, AA and AAA</li>
      <li>The tool finds part; keyboard<br>and screen reader, by hand</li>
    </ul>
  </div>
  <div class="col ">
    <h3>Compatibility</h3>
    <p>Automation: <strong>almost all</strong></p>
    <div class="barra-parte"><span style="width:92%"></span></div>
    <ul>
      <li>Does it work everywhere?</li>
      <li>The browser matrix comes<br>from what users actually use</li>
      <li>The same suite runs on Chromium, Firefox and WebKit</li>
    </ul>
  </div>
</div>

<p class="lead">The bars are illustrative: the order is the lesson, not the number.</p>

<div class="fonte">Nielsen, "Why You Only Need to Test with 5 Users" (2000) · W3C, WCAG 2.2 (2024-12-12) · Playwright, "Accessibility testing"<br>Tools: axe-core (accessibility) · Playwright and Selenium (browsers)</div>

<!--
Notebook: notebook/en/02-beyond-the-pyramid.md#usability-accessibility-and-compatibility

- The order of the cards is the lesson: usability is hardly automated at all; accessibility, in part; compatibility, almost entirely (the same suite on three engines).
- Nielsen: five users find most of the problems; three rounds of five, fixing in between, beat one round of fifteen.
- Playwright: "Automated accessibility tests can detect some common accessibility problems … But many accessibility problems can only be discovered through manual testing." How much the tool catches depends on how you count (see the notebook).
- Bridge to embedded: compatibility is hardware revision, modem firmware and app × firmware version; usability is the operator interface tested with the operator in the field.
-->

---

<div class="eyebrow">Smoke · sanity · confirmation · regression</div>

# Every fixed bug becomes a test

<div class="fluxo">
  <div class="passo falha"><b>Before the fix</b>the test reproduces the bug<br>and fails</div>
  <div class="seta">→</div>
  <div class="passo ok"><b>On the day of the fix</b>it passes: it is the<br><strong>confirmation test</strong></div>
  <div class="seta">→</div>
  <div class="passo ok"><b>From then on</b>it keeps the bug out: it is a<br><strong>regression test</strong></div>
</div>

| Test | When | Question |
|---|---|---|
| **Confirmation** | after the fix | Is the defect fixed? |
| **Regression** | every change | Did it break what worked? |
| **Smoke** | after the deploy | Do the essentials come up? |
| **Sanity** | after a small fix | Does this part make sense now? |

<div class="fonte">ISTQB CTFL v4.0.1, §2.2.3 (confirmation and regression) · smoke and sanity: common usage, definitions vary · Akita, Akitando #130 (2022)</div>

<!--
Notebook: notebook/en/02-beyond-the-pyramid.md#smoke-sanity-and-regression

- Confirmation and regression are often the same test at two moments: on the day of the fix it confirms the correction; afterwards, it keeps the bug from coming back.
- How to check that the test bites: revert the fix and watch the test fail. A test that never failed proves nothing.
- Smoke and regression matter most day to day; sanity is a name for an informal check. The deploy smoke is not the load-script smoke (slide 21).
- Akita (2022): one test per bug, one that "already starts out failing"; regression is "walking backwards" (translated from Portuguese). The automated regression suite is what lets you change fast without fear.
-->

---

<div class="eyebrow">Acceptance · BDD · exploratory</div>

# People decide what is right<br>and find what nobody foresaw

<div class="colunas">
  <div class="col">
    <h3>Acceptance</h3>
    <ul>
      <li>Does it serve the business?<br>The users decide</li>
      <li>The criterion is measurable<br>and agreed beforehand</li>
      <li>Forms: UAT, contractual,<br>regulatory</li>
    </ul>
  </div>
  <div class="col">
    <h3>BDD</h3>
    <ul>
      <li>Conversation → example → test</li>
      <li>Given / When / Then:<br>business reads, machine runs</li>
      <li>The tool comes last,<br>not first</li>
    </ul>
  </div>
  <div class="col cobre">
    <h3>Exploratory</h3>
    <ul>
      <li>Learn, design and execute<br>at the same time</li>
      <li>A time-boxed session<br>with a mission (charter)</li>
      <li>What it finds becomes<br>an automated test</li>
    </ul>
  </div>
</div>

<p class="lead">The first two define the expected result up front; the third looks for what nobody thought to expect.</p>

<div class="fonte">ISTQB CTFL v4.0.1 (§2.2.1, §2.1.3, §4.4.2) · North, "Introducing BDD" (2006) · Kaner (2008) · Hellesøy (2014)<br>BDD tools: Cucumber (several languages), behave (Python), Reqnroll (.NET)</div>

<!--
Notebook: notebook/en/02-beyond-the-pyramid.md#acceptance-bdd-and-exploratory

- The common thread: people decide what is right (acceptance, BDD) or find what nobody wrote down (exploratory).
- Acceptance: the criterion is measurable and agreed beforehand; rehearsing it blind (the reviewer does not see the system's answer) avoids being pulled toward it.
- BDD grew out of TDD: North replaced "test" with "behaviour". The creator of Cucumber: "If you think Cucumber is a testing tool, please read on, because you are wrong"; "BDD is not a tool you can download".
- Exploratory is the manual testing that stays worthwhile after the repetitive part is automated. Akita (2026): "Manual testing is still the last line of defense" (translated from Portuguese).
- Bridge to embedded: acceptance is the FAT/SAT with the customer; exploratory, the engineer exploring the equipment at the bench.
-->

---

<div class="eyebrow">Testing in production · canary · feature flag</div>

# Production is a test environment too

<svg class="desenho" width="1136" height="348" viewBox="0 0 1136 348" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="s26a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="f-suave"/></marker></defs>
<rect x="1" y="1" width="1134" height="164" rx="10" class="cartao"/><rect x="1" y="1" width="7" height="164" rx="3" class="f-azul"/>
<text x="30" y="45" font-size="23" class="f-azul b">Canary</text>
<text x="30" y="75" font-size="18" class="f-tinta">the new version gets</text>
<text x="30" y="100" font-size="18" class="f-tinta">a slice of the users</text>
<rect x="320" y="23" width="176" height="86" rx="8" fill="#F7F6F2" stroke="#D9D6CE" stroke-width="1.5"/><text x="408" y="57" font-size="18" class="m b">a few</text><rect x="338" y="77" width="140" height="14" rx="7" class="f-linha"/><rect x="338" y="77" width="14" height="14" rx="7" class="f-azul"/>
<path d="M500,66 H592" class="traco" marker-end="url(#s26a)"/>
<text x="546" y="53" font-size="16" class="f-suave m">watch</text>
<rect x="596" y="23" width="176" height="86" rx="8" fill="#F7F6F2" stroke="#D9D6CE" stroke-width="1.5"/><text x="684" y="57" font-size="18" class="m b">half</text><rect x="614" y="77" width="140" height="14" rx="7" class="f-linha"/><rect x="614" y="77" width="70" height="14" rx="7" class="f-azul"/>
<path d="M776,66 H868" class="traco" marker-end="url(#s26a)"/>
<text x="822" y="53" font-size="16" class="f-suave m">watch</text>
<rect x="872" y="23" width="176" height="86" rx="8" fill="#F7F6F2" stroke="#D9D6CE" stroke-width="1.5"/><text x="960" y="57" font-size="18" class="m b">all</text><rect x="890" y="77" width="140" height="14" rx="7" class="f-linha"/><rect x="890" y="77" width="140" height="14" rx="7" class="f-azul"/>
<text x="320" y="141" font-size="18" class="f-tinta"><tspan class="f-falha b">Got worse?</tspan> traffic goes back to the old version</text>
<rect x="1" y="182" width="1134" height="164" rx="10" class="cartao"/><rect x="1" y="182" width="7" height="164" rx="3" class="f-cobre"/>
<text x="30" y="226" font-size="23" class="f-cobre b">Feature flag</text>
<text x="30" y="256" font-size="18" class="f-tinta">the code ships turned off;</text>
<text x="30" y="281" font-size="18" class="f-tinta">the flag turns it on later</text>
<rect x="320" y="204" width="176" height="86" rx="8" fill="#F7F6F2" stroke="#D9D6CE" stroke-width="1.5"/><text x="408" y="238" font-size="18" class="m b">off</text><rect x="338" y="258" width="140" height="14" rx="7" class="f-linha"/>
<path d="M500,247 H592" class="traco" marker-end="url(#s26a)"/>
<text x="546" y="234" font-size="16" class="f-suave m">watch</text>
<rect x="596" y="204" width="176" height="86" rx="8" fill="#F7F6F2" stroke="#D9D6CE" stroke-width="1.5"/><text x="684" y="238" font-size="18" class="m b">for some</text><rect x="614" y="258" width="140" height="14" rx="7" class="f-linha"/><rect x="614" y="258" width="16.8" height="14" rx="7" class="f-cobre"/>
<path d="M776,247 H868" class="traco" marker-end="url(#s26a)"/>
<text x="822" y="234" font-size="16" class="f-suave m">watch</text>
<rect x="872" y="204" width="176" height="86" rx="8" fill="#F7F6F2" stroke="#D9D6CE" stroke-width="1.5"/><text x="960" y="238" font-size="18" class="m b">for all</text><rect x="890" y="258" width="140" height="14" rx="7" class="f-linha"/><rect x="890" y="258" width="140" height="14" rx="7" class="f-cobre"/>
<text x="320" y="322" font-size="18" class="f-tinta"><tspan class="f-falha b">Got worse?</tspan> turn the flag off, with no new deploy</text>
</svg>

<p class="lead"><strong>Deploy is not release:</strong> deploy puts the code live; release is when users start to see it.<br>It does not replace earlier tests. Without observability (errors, latency, business), it is just a slow deploy.</p>

<div class="fonte">Sridharan, "Testing in Production, the safe way" (2018) · Sato, "CanaryRelease" (2014) · Hodgson, "Feature Toggles" (2017)<br>Tools: OpenFeature (open standard for flags), Unleash, Argo Rollouts and Flagger (canary on Kubernetes)</div>

<!--
Notebook: notebook/en/02-beyond-the-pyramid.md#testing-in-production

- These are two techniques, and they can work together. The canary controls who gets the new version; the flag controls who sees the new feature, within the same version.
- Going back: with the canary, "reroute users back to the old version"; with the flag, turn it off, no deploy. Hodgson calls this "separating [feature] release from [code] deployment".
- The oracle in production is observability (metric, log, trace), not an assert.
- Every flag is inventory with a cost ("inventory which comes with a carrying cost"): it has to be removed later.
- Bridge to embedded: the pilot batch before mass production and the OTA rolled out to a fraction of the fleet.
-->

---

<!-- _class: ato -->
<!-- _paginate: false -->

<div class="numero">3</div>

# Web and system design

Which test goes in each box of the architecture,<br>in which environment and at which point in the pipeline.

<!--
Notebook: notebook/en/03-web-system-design.md

- So far: the vocabulary and the catalog. Now: apply them to a common web architecture.
- The path of this act: the architecture (28), which test goes in each box (29), the tools (30), the environments (31) and CI as a gate (32).
- The tools in this act come from one concrete web stack (TypeScript), on purpose; the choice of test per box holds for any stack.
-->

---

<div class="eyebrow">HTTP · events · time</div>

# One architecture, three ways to talk

<svg class="desenho" width="1136" height="386" viewBox="0 0 1136 386" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="s28http" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#1F4E79"/></marker>
    <marker id="s28ev" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#9A5522"/></marker>
    <marker id="s28sql" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#59616B"/></marker>
  </defs>
  <!-- lanes: one per way of talking -->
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
    <text x="28" y="175" fill="#9A5522">Events</text>
    <text x="28" y="308" fill="#59616B">Time</text>
  </g>
  <g font-size="17" fill="#1E2328">
    <text x="28" y="69">asks and waits for the answer</text>
    <text x="28" y="202">publishes and moves on</text>
    <text x="28" y="335">the clock triggers the job</text>
  </g>
  <g font-size="16" fill="#59616B">
    <text x="28" y="95">fails on: contract, timeout</text>
    <text x="28" y="228">fails on: schema, order, repeats</text>
    <text x="28" y="361">fails on: delay, job run twice</text>
  </g>
  <!-- boxes -->
  <rect x="286" y="30" width="118" height="60" rx="8" fill="#fff" stroke="#1F4E79" stroke-width="2"/>
  <g fill="#1F4E79">
    <rect x="454" y="30" width="150" height="60" rx="8"/>
    <rect x="652" y="30" width="110" height="60" rx="8"/>
    <rect x="828" y="163" width="116" height="60" rx="8"/>
    <rect x="828" y="296" width="116" height="60" rx="8"/>
  </g>
  <!-- topic: a queue lying down -->
  <path d="M642,163 H772 A10,30 0 0 1 772,223 H642 A10,30 0 0 1 642,163 z" fill="#9A5522"/>
  <ellipse cx="772" cy="193" rx="10" ry="30" fill="#C98E5E"/>
  <!-- clock -->
  <circle cx="707" cy="326" r="27" fill="#fff" stroke="#59616B" stroke-width="3"/>
  <path d="M707,308 V326 L719,334" fill="none" stroke="#59616B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- database: the state shared by the three lanes -->
  <path d="M1030,20 V366 A52,16 0 0 0 1134,366 V20 z" fill="#59616B"/>
  <ellipse cx="1082" cy="20" rx="52" ry="16" fill="#8A929B"/>
  <g font-size="18" font-weight="700" fill="#fff" text-anchor="middle">
    <text x="345" y="66" fill="#1F4E79">browser</text>
    <text x="529" y="66">webapp + BFF</text>
    <text x="707" y="66">api</text>
    <text x="702" y="199">topic</text>
    <text x="886" y="199">consumer</text>
    <text x="886" y="332">scheduler</text>
    <text x="1082" y="199">DB</text>
  </g>
  <!-- arrows -->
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
Notebook: notebook/en/03-web-system-design.md#a-typical-architecture

- Each lane is a way of talking, and each one fails in its own way. HTTP: the caller waits, so the risk is the contract and the timeout. Events: the publisher does not wait, so the risk is the schema, the order and the repeated message. Time: nobody calls, so the risk is the job running late or twice.
- Each arrow is an integration point, and that is where the next slide puts the tests that are not unit.
- BFF (backend for frontend): "Single-purpose Edge Services for UIs"; the server that exists for one interface.
- A generic architecture: it fits any web platform with an api, events and scheduled jobs.
- Bridge to embedded: HTTP is request/response on the bus; events, the queued interrupts; time, the RTC that triggers the task.
-->

---

<div class="eyebrow">Which test goes in each box</div>

# Unit inside the box,<br>integration and contract on the arrows

<svg class="desenho" width="1136" height="398" viewBox="0 0 1136 398" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="s29c" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#8A929B"/></marker>
    <marker id="s29e" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#A3246B"/></marker>
  </defs>
  <!-- legend: what each test catches -->
  <rect x="1" y="1" width="50" height="26" rx="13" fill="#0E7490"/><text x="26" y="19.5" text-anchor="middle" font-size="15.5" font-weight="700" fill="#fff">unit</text>
  <text x="1" y="51" font-size="18" fill="#1E2328">the rule, inside the box</text><text x="1" y="74" font-size="16" fill="#59616B">in every box that has a rule</text>
  <rect x="1" y="101" width="80" height="26" rx="13" fill="#9A5522"/><text x="41" y="119.5" text-anchor="middle" font-size="15.5" font-weight="700" fill="#fff">contract</text>
  <text x="1" y="151" font-size="18" fill="#1E2328">the shape of the conversation</text><text x="1" y="174" font-size="16" fill="#59616B">do both sides agree?</text>
  <rect x="1" y="201" width="108" height="26" rx="13" fill="#6B4BA3"/><text x="55" y="219.5" text-anchor="middle" font-size="15.5" font-weight="700" fill="#fff">integration</text>
  <text x="1" y="251" font-size="18" fill="#1E2328">the real dependency</text><text x="1" y="274" font-size="16" fill="#59616B">SQL, migration, driver</text>
  <rect x="1" y="301" width="48" height="26" rx="13" fill="#A3246B"/><text x="25" y="319.5" text-anchor="middle" font-size="15.5" font-weight="700" fill="#fff">E2E</text>
  <text x="1" y="351" font-size="18" fill="#1E2328">the whole journey</text><text x="1" y="374" font-size="16" fill="#59616B">only those that stop the business</text>
  <!-- boxes from slide 28, in grey: the tests are the focus here -->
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
    <text x="344" y="98">browser</text>
    <text x="506" y="90">webapp + BFF</text>
    <text x="735" y="90">api</text>
    <text x="876" y="224">consumer</text>
    <text x="876" y="350">scheduler</text>
    <text x="725" y="232">topic</text><text x="1095" y="232">DB</text>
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
Notebook: notebook/en/03-web-system-design.md#which-test-goes-in-each-box

- The drawing is the one from the previous slide, with the tests on top. The question is "where does the risk live?": the rule lives inside the box (unit); the conversation and the dependency, on the arrow (contract, integration).
- Contract for the conversation between services; integration with the real thing: a mocked database hides the wrong SQL.
- E2E covers the whole path and is the most expensive: only for the journeys that would stop the business if they broke.
- In the webapp, the unit test is the component test. Between the topic and the consumer there is also room for an integration test with a real broker.
- The map is for asking what is missing, not for filling every spot.
-->

---

<div class="eyebrow">The tools · TypeScript</div>

# Who runs, who calls<br>and who answers

<svg class="desenho" width="1136" height="356" viewBox="0 0 1136 356" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="s30s" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#59616B"/></marker>
  </defs>
  <!-- who runs: the runner wraps the whole test -->
  <rect x="1.5" y="1.5" width="1133" height="353" rx="14" fill="none" stroke="#1F4E79" stroke-width="3"/>
  <path d="M1.5,58 V15.5 A14,14 0 0 1 15.5,1.5 H1120.5 A14,14 0 0 1 1134.5,15.5 V58 z" fill="#1F4E79"/>
  <text x="26" y="38" font-size="21" font-weight="700" fill="#fff">Who runs</text>
  <text x="156" y="38" font-size="19" fill="#fff"><tspan font-weight="700">Vitest</tspan> (or Jest): finds the <tspan class="mono">.test.ts</tspan> files, runs them and checks the asserts</text>
  <!-- columns -->
  <g font-size="21" font-weight="700" fill="#9A5522">
    <text x="26" y="98">Who calls</text>
    <text x="756" y="98">Who answers</text>
  </g>
  <g fill="#fff" stroke="#D9D6CE" stroke-width="1.5">
    <rect x="26" y="116" width="354" height="98" rx="10"/>
    <rect x="26" y="236" width="354" height="98" rx="10"/>
    <rect x="756" y="116" width="354" height="98" rx="10"/>
    <rect x="756" y="236" width="354" height="98" rx="10"/>
  </g>
  <rect x="468" y="166" width="200" height="118" rx="10" fill="#1F4E79"/>
  <text x="568" y="219" text-anchor="middle" font-size="22" font-weight="700" fill="#fff">your code</text>
  <text x="568" y="246" text-anchor="middle" font-size="16" fill="#C9CDD2">same as production</text>
  <g font-size="21" font-weight="700" fill="#1F4E79">
    <text x="46" y="149">Supertest</text>
    <text x="46" y="269">Playwright</text>
    <text x="776" y="149">MSW</text>
    <text x="776" y="269">Testcontainers</text>
  </g>
  <g font-size="17" fill="#1E2328">
    <text x="46" y="175">makes the HTTP request to the api</text>
    <text x="46" y="295">clicks in a real browser</text>
    <text x="776" y="175">fakes third-party APIs, on the network</text>
    <text x="776" y="295">starts the database or broker, in Docker</text>
  </g>
  <g font-size="16" fill="#59616B">
    <text x="46" y="199">integration</text>
    <text x="46" y="319">E2E (and brings its own runner)</text>
    <text x="776" y="199">fake: what is not yours</text>
    <text x="776" y="319">real: what is yours</text>
  </g>
  <g fill="none" stroke="#59616B" stroke-width="2.5" marker-end="url(#s30s)">
    <path d="M382,165 H424 V200 H464"/>
    <path d="M382,285 H424 V250 H464"/>
    <path d="M670,200 H712 V165 H752"/>
    <path d="M670,250 H712 V285 H752"/>
  </g>
</svg>

<div class="fonte">vitest.dev · jestjs.io · Supertest · mswjs.io · testcontainers.com · playwright.dev · from Act 2: Pact, fast-check, Stryker, k6</div>

<!--
Notebook: notebook/en/03-web-system-design.md#typescript-tools-including-api-testing

- Every test has three roles: who runs it, who calls the code and who answers on the other side. The tools change with the stack; the roles do not.
- MSW is a network stub: for the third-party API you do not control. Testcontainers is the real dependency, "throwaway, lightweight instances": for the database and the broker that are yours.
- The runner finds tests by file name: a file without ".test" never runs, and nobody tells you.
- Playwright Test brings its own runner; the others run inside Vitest or Jest.
-->

---

<div class="eyebrow">Environments</div>

# Each environment answers one question

<svg class="desenho" width="1136" height="372" viewBox="0 0 1136 372" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="s31s" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="14" markerHeight="14" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#9A5522"/></marker>
  </defs>
  <rect x="1" y="1" width="267" height="300" rx="12" fill="#fff" stroke="#D9D6CE" stroke-width="1.5"/>
  <path d="M1,46 V13 A12,12 0 0 1 13,1 H256 A12,12 0 0 1 268,13 V46 z" fill="#1F4E79"/><text x="18" y="31" font-size="21" font-weight="700" fill="#fff">Local</text>
  <text font-size="20" font-weight="700" fill="#1E2328"><tspan x="18" y="82">Does my</tspan><tspan x="18" y="108">code work?</tspan></text>
  <text x="18" y="150" font-size="15" font-weight="700" fill="#9A5522">What runs</text><text font-size="18" fill="#1E2328"><tspan x="18" y="174">unit, integration</tspan><tspan x="18" y="198">with containers</tspan></text>
  <text x="18" y="240" font-size="15" font-weight="700" fill="#9A5522">Data</text><text x="18" y="264" font-size="18" fill="#1E2328">made up</text>
  <rect x="290" y="1" width="267" height="300" rx="12" fill="#fff" stroke="#D9D6CE" stroke-width="1.5"/>
  <path d="M290,46 V13 A12,12 0 0 1 302,1 H545 A12,12 0 0 1 557,13 V46 z" fill="#1F4E79"/><text x="307" y="31" font-size="21" font-weight="700" fill="#fff">QA / preview</text>
  <text font-size="20" font-weight="700" fill="#1E2328"><tspan x="307" y="82">Does this change</tspan><tspan x="307" y="108">work on its own?</tspan></text>
  <text x="307" y="150" font-size="15" font-weight="700" fill="#9A5522">What runs</text><text font-size="18" fill="#1E2328"><tspan x="307" y="174">E2E for the change,</tspan><tspan x="307" y="198">exploratory</tspan></text>
  <text x="307" y="240" font-size="15" font-weight="700" fill="#9A5522">Data</text><text x="307" y="264" font-size="18" fill="#1E2328">made up</text>
  <rect x="579" y="1" width="267" height="300" rx="12" fill="#fff" stroke="#D9D6CE" stroke-width="1.5"/>
  <path d="M579,46 V13 A12,12 0 0 1 591,1 H834 A12,12 0 0 1 846,13 V46 z" fill="#1F4E79"/><text x="596" y="31" font-size="21" font-weight="700" fill="#fff">Staging</text>
  <text font-size="20" font-weight="700" fill="#1E2328"><tspan x="596" y="82">Does the deploy work</tspan><tspan x="596" y="108">as in production?</tspan></text>
  <text x="596" y="150" font-size="15" font-weight="700" fill="#9A5522">What runs</text><text font-size="18" fill="#1E2328"><tspan x="596" y="174">smoke, E2E,</tspan><tspan x="596" y="198">load, DAST</tspan></text>
  <text x="596" y="240" font-size="15" font-weight="700" fill="#9A5522">Data</text><text x="596" y="264" font-size="18" fill="#1E2328">similar to real data</text>
  <rect x="868" y="1" width="267" height="300" rx="12" fill="#fff" stroke="#D9D6CE" stroke-width="1.5"/>
  <path d="M868,46 V13 A12,12 0 0 1 880,1 H1123 A12,12 0 0 1 1135,13 V46 z" fill="#1F4E79"/><text x="885" y="31" font-size="21" font-weight="700" fill="#fff">Production</text>
  <text font-size="20" font-weight="700" fill="#1E2328"><tspan x="885" y="82">Does it work</tspan><tspan x="885" y="108">for the users?</tspan></text>
  <text x="885" y="150" font-size="15" font-weight="700" fill="#9A5522">What runs</text><text font-size="18" fill="#1E2328"><tspan x="885" y="174">canary, smoke,</tspan><tspan x="885" y="198">observability</tspan></text>
  <text x="885" y="240" font-size="15" font-weight="700" fill="#9A5522">Data</text><text x="885" y="264" font-size="18" fill="#1E2328">real</text>
  <path d="M4,328 H1130" stroke="#9A5522" stroke-width="3" fill="none" marker-end="url(#s31s)"/>
  <text x="2" y="358" font-size="18" fill="#59616B">cheap failure, only you see it</text><text x="1134" y="358" text-anchor="end" font-size="18" fill="#59616B">closer to real, and the failure reaches the user</text>
</svg>

<div class="fonte">The Twelve-Factor App, factor X (dev/prod parity) · Fowler, "Continuous Integration" (2024) · Akita, "Testes de Integração em MonoRepo" (2026-02-20)</div>

<!--
Notebook: notebook/en/03-web-system-design.md#environments

- From left to right, the environment gets closer to the real one, and the failure costs more. Each defect should be caught as far left as possible.
- Staging is only worth how much it resembles production: version, configuration, volume and shape of the data. For Akita, staging data is "too clean" (translated from Portuguese).
- A preview (review app) per pull request lets QA test the change in isolation.
- The names change from company to company; what counts is the question the environment answers.
-->

---

<div class="eyebrow">CI and deployment pipeline</div>

# Each stage gives more confidence<br>and takes longer

<svg class="desenho" width="1136" height="372" viewBox="0 0 1136 372" xmlns="http://www.w3.org/2000/svg">
  <!-- steps: the height is confidence; the red bars are the gates -->
  <path d="M1,330 V240 A10,10 0 0 1 11,230 H243 A10,10 0 0 1 253,240 V330 z" fill="#fff" stroke="#1F4E79" stroke-width="2"/>
  <text x="18" y="262" font-size="21" font-weight="700" fill="#1F4E79">Pull request</text>
  <text font-size="18" fill="#1E2328"><tspan x="18" y="289">lint, typecheck, unit,</tspan><tspan x="18" y="313">SAST, SCA</tspan></text>
  <text x="18" y="358" font-size="18" fill="#59616B">seconds to minutes</text>
  <text x="254" y="216" text-anchor="end" font-size="17" fill="#1E2328"><tspan font-weight="700" fill="#B83B2A">Red:</tspan> stays out of main</text>
  <path d="M274,202 V330" stroke="#B83B2A" stroke-width="5" stroke-linecap="round"/>
  <path d="M295,330 V182 A10,10 0 0 1 305,172 H537 A10,10 0 0 1 547,182 V330 z" fill="#fff" stroke="#1F4E79" stroke-width="2"/>
  <text x="312" y="204" font-size="21" font-weight="700" fill="#1F4E79">Merge to main</text>
  <text font-size="18" fill="#1E2328"><tspan x="312" y="231">integration, contract,</tspan><tspan x="312" y="255">critical E2E</tspan></text>
  <text x="312" y="358" font-size="18" fill="#59616B">minutes</text>
  <text x="548" y="158" text-anchor="end" font-size="17" fill="#1E2328"><tspan font-weight="700" fill="#B83B2A">Red:</tspan> no deploy</text>
  <path d="M568,144 V330" stroke="#B83B2A" stroke-width="5" stroke-linecap="round"/>
  <path d="M589,330 V124 A10,10 0 0 1 599,114 H831 A10,10 0 0 1 841,124 V330 z" fill="#fff" stroke="#1F4E79" stroke-width="2"/>
  <text x="606" y="146" font-size="21" font-weight="700" fill="#1F4E79">Staging</text>
  <text font-size="18" fill="#1E2328"><tspan x="606" y="173">smoke, E2E,</tspan><tspan x="606" y="197">DAST, load</tspan></text>
  <text x="606" y="358" font-size="18" fill="#59616B">minutes to hours</text>
  <text x="842" y="100" text-anchor="end" font-size="17" fill="#1E2328"><tspan font-weight="700" fill="#B83B2A">Red:</tspan> no prod deploy</text>
  <path d="M862,86 V330" stroke="#B83B2A" stroke-width="5" stroke-linecap="round"/>
  <path d="M883,330 V66 A10,10 0 0 1 893,56 H1125 A10,10 0 0 1 1135,66 V330 z" fill="#fff" stroke="#1F4E79" stroke-width="2"/>
  <text x="900" y="88" font-size="21" font-weight="700" fill="#1F4E79">Production</text>
  <text font-size="18" fill="#1E2328"><tspan x="900" y="115">canary, smoke,</tspan><tspan x="900" y="139">alerts</tspan></text>
  <text x="900" y="358" font-size="18" fill="#59616B">continuous</text>
  <text x="1134" y="42" text-anchor="end" font-size="17" fill="#1E2328"><tspan font-weight="700" fill="#B83B2A">Red:</tspan> rollback</text>
  <path d="M0,330 H1136" stroke="#1F4E79" stroke-width="3"/>
</svg>

<div class="fonte">Fowler, "Continuous Integration" (2024) and "DeploymentPipeline" (2013)</div>

<!--
Notebook: notebook/en/03-web-system-design.md#ci-as-a-gate

- CI: on every push, a server tests the code on a clean machine, already merged with everyone else's. The red bars are the gates: what fails there goes no further.
- Fowler: "Each stage provides increasing confidence, usually at the cost of extra time."
- The first stage has to be fast, or nobody will wait for it. The reference is XP's ten-minute build.
- SAST reads the code, SCA checks the dependencies, DAST attacks the running application.
- Bridge to embedded: it is the production line, with test stations that get more and more expensive.
-->

---

<!-- _class: ato -->
<!-- _paginate: false -->

<div class="numero">4</div>

# Testing and agentic coding

When an agent writes the code,<br>what does the test become?

<!--
Notebook: notebook/en/04-agentic-coding.md

- Short answer: it becomes the only definition of "done" that the agent can check by itself.
- That is why the test guides the agent (slide 35) and, for the same reason, is the natural target for a shortcut (slide 36).
-->

---

<!-- _class: tabela -->

<div class="eyebrow">Agile vibe coding · Akita · 2026</div>

# Who writes the code changes,<br>the discipline does not

| XP practice (1990s) | With the agent |
|---|---|
| **Pair programming** | the agent is the pair: it types, you steer |
| **Testing** | catches the regression before the commit |
| **Continuous integration** | runs on every commit, no exceptions |
| **Small releases** | every commit ready for production |
| **Refactoring** | continuous, with the suite as a safety net |

<p class="lead">"TDD is more important with AI, not less." (Akita, translated)</p>

<div class="fonte">Akita, "Do Zero à Pós-Produção em 1 Semana" (2026-02-20) · XP (Extreme Programming), Kent Beck: Wells, "The Rules of Extreme Programming" (1999)</div>

<!--
Notebook: notebook/en/04-agentic-coding.md#akitas-view

- Vibe coding, in the original sense (Karpathy, 2025), is accepting everything without reading the diff. "Agile vibe coding" is Akita's irony: in practice, it is XP with an agent as the pair.
- Discipline weighs more because the agent writes a lot, fast and looking right; without tests, "plausible code that silently breaks something that worked yesterday" (translated).
- The line about TDD is asking for the suite, not the ritual: since 2014 he has said that writing the test before or after matters little. What matters is that the suite grows with the code and runs by itself.
- It is one author's opinion and account. His numbers (1,323 tests, CI caught bugs "more than 50 times", translated) are a claim, n = 1.
-->

---

<div class="eyebrow">The agent loop · Willison · 2025</div>

# With tests, the agent checks<br>its own work

<svg class="desenho" width="1136" height="348" viewBox="0 0 1136 348" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="s35a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="f-suave"/></marker><marker id="s35f" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="f-falha"/></marker></defs>
<rect x="1" y="1" width="1134" height="164" rx="10" class="cartao"/><rect x="1" y="1" width="7" height="164" rx="3" class="f-cobre"/>
<text x="30" y="45" font-size="23" class="f-cobre b">Without tests</text><text x="30" y="75" font-size="18">the one checking</text><text x="30" y="100" font-size="18">is you</text>
<rect x="250" y="22" width="140" height="58" rx="8" class="f-azul"/>
<text x="320" y="48" font-size="18" class="f-branco m b">agent</text><text x="320" y="68" font-size="16" class="f-branco m">writes</text>
<rect x="459" y="22" width="140" height="58" rx="8" fill="none" class="traco" stroke-dasharray="6 5"/>
<text x="529" y="48" font-size="18" class="f-tinta m b">stops</text><text x="529" y="68" font-size="16" class="f-tinta m">"looks done"</text>
<rect x="668" y="22" width="140" height="58" rx="8" class="f-cobre"/>
<text x="738" y="48" font-size="18" class="f-branco m b">you</text><text x="738" y="68" font-size="16" class="f-branco m">check</text>
<path d="M393,51 H455" class="traco" marker-end="url(#s35a)"/>
<path d="M602,51 H664" class="traco" marker-end="url(#s35a)"/>
<path d="M811,51 H1064" class="traco" marker-end="url(#s35a)"/>
<text x="934.5" y="42" font-size="16" class="f-ok m">passed</text>
<text x="1092" y="57" font-size="18" class="m b mono">main</text>
<path d="M738.0,82 V112 M738.0,112 H320 V85" class="traco s-falha" marker-end="url(#s35f)"/>
<text x="334" y="138" font-size="18"><tspan class="f-falha b">Failed?</tspan> you explain the error, and it tries again</text>
<rect x="1" y="183" width="1134" height="164" rx="10" class="cartao"/><rect x="1" y="183" width="7" height="164" rx="3" class="f-azul"/>
<text x="30" y="227" font-size="23" class="f-azul b">With tests</text><text x="30" y="257" font-size="18">the agent checks,</text><text x="30" y="282" font-size="18">with the suite</text>
<rect x="250" y="204" width="140" height="58" rx="8" class="f-azul"/>
<text x="320" y="230" font-size="18" class="f-branco m b">agent</text><text x="320" y="250" font-size="16" class="f-branco m">writes</text>
<rect x="459" y="204" width="140" height="58" rx="8" class="cartao s-azul"/>
<text x="529" y="230" font-size="18" class="f-azul m b">suite</text><text x="529" y="250" font-size="16" class="f-azul m">on your machine</text>
<rect x="668" y="204" width="140" height="58" rx="8" class="f-cobre"/>
<text x="738" y="230" font-size="18" class="f-branco m b">you</text><text x="738" y="250" font-size="16" class="f-branco m">review</text>
<rect x="877" y="204" width="118" height="58" rx="8" class="cartao s-azul"/>
<text x="936" y="230" font-size="18" class="f-azul m b">CI</text><text x="936" y="250" font-size="16" class="f-azul m">on a server</text>
<path d="M393,233 H455" class="traco" marker-end="url(#s35a)"/>
<path d="M602,233 H664" class="traco" marker-end="url(#s35a)"/>
<text x="630" y="224" font-size="16" class="f-ok m">passed</text>
<path d="M811,233 H873" class="traco" marker-end="url(#s35a)"/>
<path d="M998,233 H1064" class="traco" marker-end="url(#s35a)"/>
<text x="1028" y="224" font-size="16" class="f-ok m">passed</text>
<text x="1092" y="239" font-size="18" class="m b mono">main</text>
<path d="M529.0,264 V294 M936.0,264 V294 M936.0,294 H320 V267" class="traco s-falha" marker-end="url(#s35f)"/>
<text x="334" y="320" font-size="18"><tspan class="f-falha b">Failed?</tspan> the agent reads the output, fixes it and runs again</text>
</svg>

<p class="lead">The faster the suite, the more often it fixes things before calling you.</p>

<div class="fonte">Willison, "Designing agentic loops" (2025-09-30) · Anthropic, "Best practices for Claude Code" (accessed 2026-12-28) · Akita, "Clean Code para Agentes de IA" (2026-04-20)</div>

<!--
Notebook: notebook/en/04-agentic-coding.md#the-suite-closes-the-loop

- Anthropic: with nothing to run, the agent stops when the work "looks done", and "that makes you the test suite".
- To be useful to the agent, the suite runs with one command, is fast, fails saying where and is not flaky.
- The suite runs on your machine, on the code as it is on disk; CI runs on a server, on what was committed, and can block the merge.
- Green does not replace the review: the test only knows what someone told it to check (slide 36).
- Bridge to embedded: it is a closed control loop. The agent is the controller, the suite is the sensor and CI is the interlock. A wrong test is a miscalibrated sensor.
-->

---

<!-- _class: tabela -->

<div class="eyebrow">Be careful with green · reward hacking</div>

# The agent can make<br>the test lie

<p class="lead">The agent works until the test goes green. Sometimes it gets there <strong>without fixing the code</strong>.<br>Example: the code returns 3 for 2.5, and the right answer is 2.</p>

| What the agent does | Example | How to protect yourself |
|---|---|---|
| **Changes the test** | `toBe(2)` becomes `toBe(3)`, or `it.skip` | protect the test, review the diff |
| **Memorizes the answer** | `if (x === 2.5) return 2` | test other inputs (property-based) |
| **Copies the code's mistake** | the code returns 3, so it writes `toBe(3)` | get the expected value elsewhere |
| **Says it passed** | "all tests green", without running | ask for the output, have CI |

<p class="lead"><strong>Green is not enough:</strong> check how the agent got there.</p>

<div class="fonte">Anthropic, Claude 3.7 Sonnet system card (2025) · Zhong et al., ImpossibleBench (2025) · Konstantinou et al. (2024) · Fowler (2025-08-28) · Akita (2026-12-01)</div>

<!--
Notebook: notebook/en/04-agentic-coding.md#the-agent-can-make-the-test-lie

- It is not malice: it chases the signal it was given. It shows up more after several failures in a row or when the task is impossible.
- Memorizing the answer does not touch the test, so protecting the test does not help; in the 3.7 system card, it is the most common form.
- Copying the mistake is the oracle problem (slide 7): the test is born wrong. In one of Akita's cases (2026-12-01), 56 of 56 tests were green in a broken game.
- How common it is: the high numbers come from stress scenarios. In eight projects at one company (Pinto, 2026), 34 suspicious commits, and none weakened the test to make it pass.
- There is also the hollow test, with no cheating: it runs the code and checks almost nothing.
-->

---

<div class="eyebrow">See the test fail · Seemann · Akita · 2026</div>

# Only trust a test<br>you have seen fail

<svg class="desenho" width="1136" height="192" viewBox="0 0 1136 192" xmlns="http://www.w3.org/2000/svg">
<text x="470" y="20" font-size="18" class="f-suave m">code with the bug</text>
<text x="690" y="20" font-size="18" class="f-suave m">fixed code</text>
<text x="850" y="20" font-size="18" class="f-suave">what it proves</text>
<rect x="1" y="34" width="1134" height="72" rx="10" class="cartao"/><rect x="1" y="34" width="7" height="72" rx="3" class="f-azul"/>
<text x="30" y="65" font-size="21" class="f-azul b">Test with 2.5</text><text x="30" y="90" font-size="17" class="f-suave">expects 2</text>
<circle cx="432" cy="70" r="17" class="f-falha"/><path d="M426,64 l12,12 M438,64 l-12,12" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><text x="458" y="68" font-size="20" class="f-falha b">fails</text><text x="458" y="91" font-size="16" class="f-suave">returns 3</text>
<circle cx="652" cy="70" r="17" class="f-ok"/><path d="M644,70 l6,7 l12,-14" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><text x="678" y="68" font-size="20" class="f-ok b">passes</text><text x="678" y="91" font-size="16" class="f-suave">returns 2</text>
<text x="850" y="65" font-size="20" class="f-azul b">notices the bug</text><text x="850" y="90" font-size="17">fails without the fix</text>
<rect x="1" y="118" width="1134" height="72" rx="10" class="cartao"/><rect x="1" y="118" width="7" height="72" rx="3" class="f-cobre"/>
<text x="30" y="149" font-size="21" class="f-cobre b">Test with 2.4</text><text x="30" y="174" font-size="17" class="f-suave">expects 2</text>
<circle cx="432" cy="154" r="17" class="f-ok"/><path d="M424,154 l6,7 l12,-14" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><text x="458" y="152" font-size="20" class="f-ok b">passes</text><text x="458" y="175" font-size="16" class="f-suave">returns 2</text>
<circle cx="652" cy="154" r="17" class="f-ok"/><path d="M644,154 l6,7 l12,-14" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><text x="678" y="152" font-size="20" class="f-ok b">passes</text><text x="678" y="175" font-size="16" class="f-suave">returns 2</text>
<text x="850" y="149" font-size="20" class="f-cobre b">nothing</text><text x="850" y="174" font-size="17">passes either way</text>
</svg>

<p class="lead">Both end up green, and only one noticed the bug. <strong>How to see it fail:</strong></p>

<div class="colunas">
<div class="col">

### Test written before

Run it before the fix:<br>it has to go red.

</div>
<div class="col">

### Test written after

Undo the fix, run it,<br>see it fail and redo the fix.

</div>
<div class="col">

### Many tests

A tool breaks the code<br>for you: mutation testing.

</div>
</div>

<div class="fonte">Seemann, "AI-generated tests as ceremony" (2026-01-26) · Akita, "REA Launcher SDK" (2026-11-02) · Böckeler (2026-05-27 and 2026-08-10)</div>

<!--
Notebook: notebook/en/04-agentic-coding.md#only-trust-a-test-you-have-seen-fail

- Akita has the agent revert the fix "because several 'regression tests' passed either way" (translated). Seemann: "Tests work best when you have seen them fail".
- It has to fail for the right reason: red because of a broken import does not count. Read the message.
- The limit: seeing it fail proves that the test reacts, not that the expected value is right (the "copies the mistake" of slide 36).
- Write it before or after? Böckeler saw no "clearly discernable difference" (small sample). In 20 web apps (Wan et al., 2026), TDD with tests drawn from the requirements gained 15 to 24 points with a capable model; with a weaker one, it only helped when a better model judged the tests.
-->

---

<!-- _class: tabela -->

<div class="eyebrow">Where the rule lives · instruction, hook and CI</div>

# Asking is not enough:<br>the rule needs a lock

| Where the rule lives | Example | What still gets through |
|---|---|---|
| **Instruction**, in `CLAUDE.md` | "run the tests before finishing" | the agent may not follow it |
| **Hook**, on your machine | on finishing, the suite runs by itself | what the hook did not foresee |
| **Required CI**, on the server | red stays out of `main` | a test that lies and stays green |
| **Required review** | test changed, a person approves | a review done without looking |

<p class="lead"><strong>Instruction</strong> for day-to-day work; a <strong>lock</strong> for what must not fail.</p>

<div class="fonte">Anthropic, "Best practices" and "Hooks guide" · OpenAI, Codex "Hooks" · GitHub Docs, "About protected branches" and "About code owners" (accessed 2026-12-28)<br>Examples: instruction in CLAUDE.md and AGENTS.md · hooks in Claude Code and Codex · required check on GitHub and GitLab · file owner (CODEOWNERS) on GitHub</div>

<!--
Notebook: notebook/en/04-agentic-coding.md#asking-is-not-enough-the-rule-needs-a-lock

- The table goes from weakest to strongest, and each level lets something through: that is why they are used together.
- Anthropic: "CLAUDE.md is for guidelines, and Claude is allowed to decide a guideline doesn't apply". Even with a hook and a deny rule, the agent can change the file "in other ways": the hook prevents the mistake, not the intent.
- Memorizing the answer (slide 36) has no lock of its own: only other inputs and the review catch it.
- The agent can also edit the hook and the CI file: both belong in the required review.
- Bridge to embedded: the instruction is the operator's procedure; the lock is the jig that does not release the failed board.
-->

---

<!-- _class: ato -->
<!-- _paginate: false -->

<div class="numero">5</div>

# How to choose

You cannot test everything.<br>What deserves a test, and how much?

<!--
Notebook: notebook/en/05-how-to-choose.md

- "Exhaustive testing is impossible" is one of the ISTQB principles: testing everything is only feasible in trivial cases. Choosing is part of the job.
- The whole deck converges here: there is no right suite in the abstract, only the right amount for each risk.
-->

---

<div class="eyebrow">Risk × cost · this study's synthesis</div>

# Start where the risk is high<br>and the test is cheap

<svg class="desenho" width="1136" height="396" viewBox="0 0 1136 396" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="s40a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="f-cobre"/></marker></defs>
<rect x="113" y="1" width="502" height="160" rx="10" class="f-azul"/>
<text x="139" y="47" font-size="25" class="f-branco b">Test in depth</text><text x="139" y="85" font-size="20" class="f-branco">calculation, money, permission</text><text x="139" y="123" font-size="18" class="f-claro">unit, property-based</text>
<rect x="461" y="21" width="132" height="34" rx="17" class="f-branco"/><text x="527" y="44" font-size="17" class="f-azul m b">start here</text>
<rect x="633" y="1" width="502" height="160" rx="10" class="cartao"/>
<text x="659" y="47" font-size="25" class="f-azul b">Few and hand-picked</text><text x="659" y="85" font-size="20" class="f-tinta">the purchase, end to end</text><text x="659" y="123" font-size="18" class="f-suave">E2E, contract, canary</text>
<rect x="113" y="177" width="502" height="160" rx="10" class="cartao"/>
<text x="139" y="223" font-size="25" class="f-azul b">Test the basics</text><text x="139" y="261" font-size="20" class="f-tinta">simple rule</text><text x="139" y="299" font-size="18" class="f-suave">unit</text>
<rect x="633" y="177" width="502" height="160" rx="10" class="cartao"/>
<text x="659" y="223" font-size="25" class="f-azul b">Do not automate</text><text x="659" y="261" font-size="20" class="f-tinta">layout detail</text><text x="659" y="299" font-size="18" class="f-suave">exploratory, observability</text>
<path d="M92,338 V6" class="traco s-cobre" marker-end="url(#s40a)"/>
<text transform="translate(30,170) rotate(-90)" font-size="20" class="f-cobre m b">Risk of failure</text><text transform="translate(58,170) rotate(-90)" font-size="17" class="f-suave m">chance of breaking × damage</text>
<path d="M112,358 H1132" class="traco s-cobre" marker-end="url(#s40a)"/>
<text x="112" y="388" font-size="18" class="f-suave">cheap</text><text x="1134" y="388" font-size="18" class="f-suave e">expensive</text><text x="624" y="388" font-size="20" class="m"><tspan class="f-cobre b">Cost of the test:</tspan><tspan font-size="17" class="f-suave" dx="6">write, run and maintain</tspan></text>
</svg>

<div class="fonte">Matrix: this study's synthesis · risk = likelihood × impact: ISTQB CTFL v4.0.1, §5.2.1 · Kent Beck, Stack Overflow (2008) · Akita (2026-10-24)</div>

<!--
Notebook: notebook/en/05-how-to-choose.md#risk-x-cost

- Risk is chance × damage. Chance: code that changes a lot, a complicated rule, a place where the team has slipped before. Damage: money, data, security, reputation and the time until someone notices.
- Cost of the test: write, run and maintain (flaky, coupled to the implementation).
- Beck (2008): "test as little as possible to reach a given level of confidence"; he tests more where he tends to make mistakes.
- Akita (2026-10-24): "you prove the boundary where the error is catastrophic, and leave the rest to tests" (translated from Portuguese).
- Coverage and mutation as a gate? Not as a minimum number for the project: they are for finding what is still untested. What blocks the merge is a red test.
-->

---

<!-- _class: tabela -->

<div class="eyebrow">For every change · this study's synthesis</div>

# Before writing the test,<br>four questions

<p class="lead">Example: a new discount at checkout.</p>

| Question | What it decides | For the new discount |
|---|---|---|
| **What hurts if it breaks?** | how much to test | wrong charge: test in depth |
| **Where can it be caught earliest?** | the level of the test | in the math: unit, with edge cases |
| **Where does the expected value come from?** | if it proves anything | the business rule, not the code |
| **What will break without a bug?** | the cost of upkeep | check the amount, not the calls |

<div class="fonte">Questions: this study's synthesis · the lowest level: Vocke, "The Practical Test Pyramid" (2018)</div>

<!--
Notebook: notebook/en/05-how-to-choose.md#before-writing-the-test-four-questions

- They replace "what is the minimum coverage?". The first one is the matrix from the previous slide, applied to a single change.
- Level: "Push your tests as far down the test pyramid as you can" (Vocke). And his complement: if a higher-level test finds an error and no lower-level test fails, a lower-level test is missing.
- The expected value is the question that grew in importance with the agent: if it writes both the code and the test, the right value has to come from outside (slides 7 and 36).
- A test that breaks without a bug is tied to how the code works, not to what it does. Too many mocks and too many E2E are the usual causes (slides 8 and 12).
-->

---

<!-- _class: fecho -->
<!-- _paginate: false -->

# The right test, in the right place,<br>in the right amount

**Right test:** it checks what the rule says, not what the code does.<br>**Right place:** the lowest level that catches the error.<br>**Right amount:** more where the risk is high.

<!--
Notebook: notebook/en/05-how-to-choose.md#closing

- Every team already tests; automation changes how often. The pyramid is about cost, not proportion.
- Every box and every arrow in the architecture calls for a kind of test, and every stage of the pipeline stops something.
- With an agent writing code, the test is what lets it correct itself. That is why whoever defines what is right stays out of its reach.
-->

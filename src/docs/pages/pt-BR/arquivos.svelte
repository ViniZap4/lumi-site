<h1 id="doc-title" tabindex="-1">Arquivos Kanban e Canvas</h1>
<p class="lede">Quadros e canvas não têm formato próprio do lumi: são os formatos que o Obsidian já usa, então os mesmos arquivos abrem nos dois.</p>

<h2>Quadro Kanban</h2>
<pre>---
kanban-plugin: board
---

## A fazer

- [ ] Gravar o vídeo da demo @&#123;2026-12-12&#125;
- [ ] Escrever o anúncio 📅 2026-12-10 (@2026-12-10 09:00)

## Fazendo

- [ ] Revisar as docs
	Linhas aninhadas pertencem ao cartão.

## **Complete**

- [x] Fechar a lista de mudanças</pre>
<ul>
  <li><code>kanban-plugin: board</code> (ou <code>basic</code>) faz a nota abrir como quadro.</li>
  <li>Cada <code>## Título</code> é uma coluna; cada item de tarefa é um cartão.</li>
  <li>Concluído é a coluna: mover para <code>**Complete**</code> marca o <code>[x]</code>, tirar de lá desmarca. As caixas ficam escondidas, a não ser que você ligue “Mostrar caixa de concluir” (grava <code>"show-checkboxes": true</code>, que o Obsidian também respeita).</li>
  <li>O bloco <code>%% kanban:settings … %%</code> do plugin, no fim do arquivo, é preservado.</li>
  <li>Cartões mostram prazo, agendado, início, lembrete, repetição e prioridade lidos dos <a href="/docs/datas">tokens de data</a>. <code>lumi-wip</code> no frontmatter dá limites por coluna (avisam, não bloqueiam).</li>
</ul>

<h2>Canvas</h2>
<pre>&#123;
  "nodes": [
    &#123;"id": "a1", "type": "text", "text": "Ideia 📅 2026-12-10",
     "x": 0, "y": 0, "width": 240, "height": 120&#125;,
    &#123;"id": "b2", "type": "file", "file": "Notas/Plano.md", "subpath": "#Objetivos",
     "x": 320, "y": 0, "width": 300, "height": 200, "color": "4"&#125;
  ],
  "edges": [
    &#123;"id": "e1", "fromNode": "a1", "fromSide": "right",
     "toNode": "b2", "toSide": "left", "label": "detalha"&#125;
  ]
&#125;</pre>
<ul>
  <li>JSON Canvas 1.0 (<a href="https://jsoncanvas.org" target="_blank" rel="noopener">jsoncanvas.org</a>), arquivos <code>.canvas</code>, sem frontmatter.</li>
  <li>Nós <code>text</code>, <code>file</code>, <code>link</code> e <code>group</code>, com posição, tamanho e cor. Arestas com origem, destino, lados, rótulo e cor.</li>
  <li>Um nó de arquivo com <code>subpath</code> (<code>#Título</code> ou <code>#^id</code>) mostra só aquele trecho.</li>
  <li>O canvas sincroniza como texto JSON com diffs mínimos, então duas pessoas podem mexer ao mesmo tempo. Uma vírgula faltando entre objetos de um array é tolerada.</li>
</ul>

<h2>Tabela sobre uma pasta</h2>
<pre>---
lumi-view: table
columns: [title, status, assignee, due]
---</pre>
<p>Uma nota assim mostra uma tabela, só de leitura, com o frontmatter das notas da pasta. Sem <code>columns</code>, mostra <code>title, status, tags, updated_at</code>.</p>

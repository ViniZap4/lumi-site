<h1 id="doc-title" tabindex="-1">Markdown (LFM)</h1>
<p class="lede">O lumi fixa um dialeto, o <strong>LFM 1.4</strong>: CommonMark 0.31.2, mais as extensões do GFM (tabelas, tarefas, tachado, autolinks), mais as convenções do Obsidian. Todo renderizador (web, Mac, terminal) mapeia para a mesma árvore e passa nos mesmos vetores de teste.</p>

<h2>Frontmatter</h2>
<pre>---
id: lancamento-da-v1
title: Lançamento da v1
created_at: 2026-12-01T10:00:00-03:00
updated_at: 2026-12-04T19:32:00-03:00
tags:
  - lançamento
---</pre>
<ul>
  <li>O arquivo começa exatamente com <code>---</code> e o bloco fecha no próximo <code>---</code>. Sem frontmatter também vale: o lumi preserva o formato do arquivo ao salvar.</li>
  <li><code>id</code> e <code>created_at</code> nunca mudam.</li>
  <li>Chaves com significado: <code>kanban-plugin</code> (quadro), <code>lumi</code> (papel no projeto), <code>lumi-view: table</code> (tabela sobre a pasta), datas (<code>due</code>, <code>scheduled</code>, <code>start</code>, <code>end</code>, <code>remind</code>, <code>recurrence</code>), <code>publish</code>.</li>
</ul>

<h2>Quebras de linha</h2>
<p>Uma quebra simples dentro de um parágrafo vira quebra de linha, como no Obsidian (no GitHub, não).</p>

<h2>Sintaxe</h2>
<div class="tablewrap"><table>
  <thead><tr><th>O quê</th><th>Escreva</th></tr></thead>
  <tbody>
    <tr><td>Link para nota</td><td class="wrap"><code>[[nota]]</code>, <code>[[nota|apelido]]</code>, <code>[[nota#Título]]</code>, <code>[[#Título]]</code>, <code>[[nota#^id]]</code></td></tr>
    <tr><td>Link que o lumi escreve</td><td class="wrap"><code>[Texto](&lt;pasta/nota.md#Título&gt;)</code> (padrão) ou wikilink, no ajuste “Formato dos links”</td></tr>
    <tr><td>Imagem, vídeo, áudio, PDF</td><td class="wrap"><code>![[foto.png]]</code>, <code>![[aula.mp4]]</code>, <code>![[som.mp3]]</code>, <code>![[manual.pdf#page=3]]</code></td></tr>
    <tr><td>Tamanho e alinhamento</td><td class="wrap"><code>![[foto.png|400|center]]</code>, <code>![[aula.mp4|640x360|left]]</code>; o alinhamento é extensão do lumi</td></tr>
    <tr><td>YouTube, Vimeo</td><td class="wrap"><code>![](https://youtu.be/…)</code> sozinho na linha</td></tr>
    <tr><td>Transclusão</td><td class="wrap"><code>![[nota]]</code>, <code>![[nota#Título]]</code>, <code>![[nota#^id]]</code>: até 3 níveis, 20 por nota, só no mesmo livro</td></tr>
    <tr><td>Id de bloco</td><td class="wrap"><code>Parágrafo importante ^resumo</code></td></tr>
    <tr><td>Callout</td><td class="wrap"><code>&gt; [!tip]+ Título</code>; <code>+</code> abre, <code>-</code> fecha</td></tr>
    <tr><td>Tarefa</td><td class="wrap"><code>- [ ]</code>, <code>- [x]</code>, <code>- [/]</code>, <code>- [x!]</code> (<a href="/docs/projetos">status</a>)</td></tr>
    <tr><td>Marca-texto</td><td class="wrap"><code>==destaque==</code></td></tr>
    <tr><td>Nota de rodapé</td><td class="wrap"><code>texto[^1]</code> e <code>[^1]: a nota</code></td></tr>
    <tr><td>Tag</td><td class="wrap"><code>#projeto/lumi</code>; <code>#123</code> não é tag</td></tr>
    <tr><td>Matemática</td><td class="wrap"><code>$x^2$</code>, <code>$$…$$</code> ou um bloco <code>```math</code></td></tr>
    <tr><td>Diagrama</td><td class="wrap">bloco <code>```mermaid</code></td></tr>
    <tr><td>HTML</td><td class="wrap"><code>&lt;kbd&gt;</code>, <code>&lt;br&gt;</code>; outras tags são desembrulhadas, <code>&lt;script&gt;</code> e <code>&lt;style&gt;</code> somem</td></tr>
  </tbody>
</table></div>

<h3>Callouts</h3>
<p>Doze tipos: <code>note abstract info todo tip success question warning danger example quote comment</code>, com apelidos do Obsidian (<code>tldr</code>, <code>hint</code>, <code>check</code>, <code>faq</code>, <code>caution</code>, <code>bug</code>, <code>cite</code>…). Qualquer outro tipo vira <code>note</code>. Callouts podem se aninhar e ficar dentro de listas.</p>

<h2>Reservado para depois</h2>
<p>Estas formas estão reservadas e hoje aparecem como texto ou código:</p>
<ul>
  <li><code>chave:: valor</code> numa linha e <code>[chave:: valor]</code> dentro dela (campos no estilo Dataview).</li>
  <li>Blocos <code>```lumi</code> (consultas e visões) e expressões <code>`= expr`</code>.</li>
  <li><code>@&#123;AAAA-MM-DD&#125;</code> e <code>@pessoa</code> na prosa. (Em tarefas e cartões, <code>@&#123;…&#125;</code> e <code>[due:: …]</code> já são datas.)</li>
</ul>
<p>Fora do LFM: listas de definição, comentários <code>%%…%%</code> do Obsidian e atributos HTML.</p>

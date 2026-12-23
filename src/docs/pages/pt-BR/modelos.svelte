<h1 id="doc-title" tabindex="-1">Modelos e pastas</h1>
<p class="lede">Modelos são notas comuns numa pasta do livro, por padrão <code>Modelos/</code>. Os placeholders são compatíveis com o Obsidian e um único renderizador serve a web, o Mac, o terminal e o servidor.</p>

<h2>Usar</h2>
<ul>
  <li><kbd>Space</kbd> <kbd>n</kbd> <kbd>t</kbd>: nova nota a partir de um modelo.</li>
  <li><kbd>Space</kbd> <kbd>i</kbd> <kbd>t</kbd>: inserir um modelo no cursor.</li>
  <li><kbd>Space</kbd> <kbd>t</kbd> <kbd>n</kbd>: transformar a tarefa sob o cursor numa nota.</li>
  <li>Terminal: <code>lumi note create … --template M</code>, <code>lumi template list|insert</code>, <code>lumi task promote</code>.</li>
</ul>
<p>Um modelo pode ser uma nota <code>.md</code>, um quadro ou um <code>.canvas</code>. O frontmatter do modelo se funde com o da nota nova: <code>id</code> e datas do modelo saem, <code>tags</code> se somam.</p>

<h2>Placeholders</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Placeholder</th><th>Vira</th></tr></thead>
  <tbody>
    <tr><td><code>{'{{title}}'}</code></td><td class="wrap">o título digitado</td></tr>
    <tr><td><code>{'{{date}}'}</code> · <code>{'{{date:FORMATO}}'}</code></td><td class="wrap">hoje, em <code>YYYY-MM-DD</code> ou no formato dado</td></tr>
    <tr><td><code>{'{{time}}'}</code> · <code>{'{{time:FORMATO}}'}</code></td><td class="wrap">a hora, por padrão <code>HH:mm</code></td></tr>
    <tr><td><code>{'{{book}}'}</code> · <code>{'{{folder}}'}</code></td><td class="wrap">o nome do livro · a pasta da nota nova</td></tr>
    <tr><td><code>{'{{source}}'}</code> · <code>{'{{task}}'}</code></td><td class="wrap">link de volta para a tarefa de origem · o texto dela (ao promover)</td></tr>
    <tr><td><code>{'{{key}}'}</code> · <code>{'{{project}}'}</code></td><td class="wrap">a chave <code>KEY-n</code> da issue · o título do projeto</td></tr>
    <tr><td><code>{'{{cursor}}'}</code></td><td class="wrap">onde o cursor fica depois</td></tr>
  </tbody>
</table></div>
<p>Formatos: <code>YYYY YY MMMM MMM MM M DD D dddd ddd HH H mm ss [literal]</code>, com nomes de mês e dia em português (<code>janeiro</code>, <code>segunda-feira</code>). Placeholders desconhecidos ficam como estão.</p>
<pre>---
tags: [reunião]
---
# Reunião de {'{{date:dddd, D [de] MMMM}}'}

## Pauta
- {'{{cursor}}'}</pre>

<h2>Regras por pasta</h2>
<p>Em Configurações do livro → Pastas, cada pasta pode ter um modelo, um nome de arquivo e um tipo. Vale a regra da pasta mais específica; a pasta de modelos fica de fora.</p>
<pre>"rules": [
  &#123;"folder": "Projetos", "template": "Modelos/Projeto.md", "name": "{'{{date:YYYY-MM-DD}} {{title}}'}"&#125;,
  &#123;"folder": "Quadros", "kind": "board"&#125;,
  &#123;"folder": "Mapas", "kind": "canvas", "template": "Modelos/Mapa.canvas"&#125;,
  &#123;"folder": "Inbox", "promote_target": true, "template": "Modelos/Tarefa.md"&#125;
]</pre>
<p>Até 50 regras e um único <code>promote_target</code>, a pasta padrão para onde tarefas promovidas vão.</p>

<h2>Tarefa → nota</h2>
<p><code>task.promote</code> cria uma nota a partir de uma tarefa: as datas e tags vão para o frontmatter, as linhas aninhadas viram o corpo, e a tarefa vira <code>- [ ] [nota](nota.md) … ^id</code>, mantendo todos os tokens para continuar na agenda.</p>

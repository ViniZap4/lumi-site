<h1 id="doc-title" tabindex="-1">Templates and folders</h1>
<p class="lede">Templates are ordinary notes in a folder of the book, <code>Modelos/</code> by default. Placeholders are Obsidian-compatible, and a single renderer serves the web, the Mac, the terminal and the server.</p>

<h2>Use them</h2>
<ul>
  <li><kbd>Space</kbd> <kbd>n</kbd> <kbd>t</kbd>: new note from a template.</li>
  <li><kbd>Space</kbd> <kbd>i</kbd> <kbd>t</kbd>: insert a template at the cursor.</li>
  <li><kbd>Space</kbd> <kbd>t</kbd> <kbd>n</kbd>: turn the task under the cursor into a note.</li>
  <li>Terminal: <code>lumi note create … --template M</code>, <code>lumi template list|insert</code>, <code>lumi task promote</code>.</li>
</ul>
<p>A template can be a <code>.md</code> note, a board or a <code>.canvas</code>. The template's frontmatter merges into the new note's: the template's <code>id</code> and dates are dropped, <code>tags</code> are combined.</p>

<h2>Placeholders</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Placeholder</th><th>Becomes</th></tr></thead>
  <tbody>
    <tr><td><code>{'{{title}}'}</code></td><td class="wrap">the title you typed</td></tr>
    <tr><td><code>{'{{date}}'}</code> · <code>{'{{date:FORMAT}}'}</code></td><td class="wrap">today, as <code>YYYY-MM-DD</code> or in the given format</td></tr>
    <tr><td><code>{'{{time}}'}</code> · <code>{'{{time:FORMAT}}'}</code></td><td class="wrap">the time, <code>HH:mm</code> by default</td></tr>
    <tr><td><code>{'{{book}}'}</code> · <code>{'{{folder}}'}</code></td><td class="wrap">the book's name · the new note's folder</td></tr>
    <tr><td><code>{'{{source}}'}</code> · <code>{'{{task}}'}</code></td><td class="wrap">a link back to the source task · its text (when promoting)</td></tr>
    <tr><td><code>{'{{key}}'}</code> · <code>{'{{project}}'}</code></td><td class="wrap">the issue's <code>KEY-n</code> key · the project's title</td></tr>
    <tr><td><code>{'{{cursor}}'}</code></td><td class="wrap">where the cursor ends up</td></tr>
  </tbody>
</table></div>
<p>Formats: <code>YYYY YY MMMM MMM MM M DD D dddd ddd HH H mm ss [literal]</code>, with month and day names in Portuguese (<code>janeiro</code>, <code>segunda-feira</code>). Unknown placeholders stay as they are.</p>
<pre>---
tags: [meeting]
---
# Meeting, {'{{date:YYYY-MM-DD}}'}

## Agenda
- {'{{cursor}}'}</pre>

<h2>Folder rules</h2>
<p>In Book settings → Folders, each folder can have a template, a file name and a kind. The most specific folder's rule wins; the templates folder is left out.</p>
<pre>"rules": [
  &#123;"folder": "Projects", "template": "Modelos/Project.md", "name": "{'{{date:YYYY-MM-DD}} {{title}}'}"&#125;,
  &#123;"folder": "Boards", "kind": "board"&#125;,
  &#123;"folder": "Maps", "kind": "canvas", "template": "Modelos/Map.canvas"&#125;,
  &#123;"folder": "Inbox", "promote_target": true, "template": "Modelos/Task.md"&#125;
]</pre>
<p>Up to 50 rules and a single <code>promote_target</code>, the default folder promoted tasks go to.</p>

<h2>Task → note</h2>
<p><code>task.promote</code> creates a note from a task: the dates and tags go into the frontmatter, the nested lines become the body, and the task becomes <code>- [ ] [note](note.md) … ^id</code>, keeping every token so it stays on the agenda.</p>

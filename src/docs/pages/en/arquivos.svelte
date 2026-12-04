<h1 id="doc-title" tabindex="-1">Kanban and Canvas files</h1>
<p class="lede">Boards and canvases have no lumi-specific format: they are the formats Obsidian already uses, so the same files open in both.</p>

<h2>Kanban board</h2>
<pre>---
kanban-plugin: board
---

## To do

- [ ] Record the demo video @&#123;2026-12-12&#125;
- [ ] Write the announcement 📅 2026-12-10 (@2026-12-10 09:00)

## Doing

- [ ] Review the docs
	Nested lines belong to the card.

## **Complete**

- [x] Close the changelog</pre>
<ul>
  <li><code>kanban-plugin: board</code> (or <code>basic</code>) makes the note open as a board.</li>
  <li>Each <code>## Heading</code> is a lane; each task item is a card.</li>
  <li>Done is the lane: moving a card to <code>**Complete**</code> checks the <code>[x]</code>, moving it out unchecks it. The checkboxes stay hidden unless you turn on “Show complete checkbox” (writes <code>"show-checkboxes": true</code>, which Obsidian also honors).</li>
  <li>The plugin's <code>%% kanban:settings … %%</code> block at the end of the file is preserved.</li>
  <li>Cards show due, scheduled, start, reminder, recurrence and priority read from the <a href="/en/docs/datas">date tokens</a>. <code>lumi-wip</code> in the frontmatter sets per-lane limits (they warn, they don't block).</li>
</ul>

<h2>Canvas</h2>
<pre>&#123;
  "nodes": [
    &#123;"id": "a1", "type": "text", "text": "Idea 📅 2026-12-10",
     "x": 0, "y": 0, "width": 240, "height": 120&#125;,
    &#123;"id": "b2", "type": "file", "file": "Notes/Plan.md", "subpath": "#Goals",
     "x": 320, "y": 0, "width": 300, "height": 200, "color": "4"&#125;
  ],
  "edges": [
    &#123;"id": "e1", "fromNode": "a1", "fromSide": "right",
     "toNode": "b2", "toSide": "left", "label": "details"&#125;
  ]
&#125;</pre>
<ul>
  <li>JSON Canvas 1.0 (<a href="https://jsoncanvas.org" target="_blank" rel="noopener">jsoncanvas.org</a>), <code>.canvas</code> files, no frontmatter.</li>
  <li><code>text</code>, <code>file</code>, <code>link</code> and <code>group</code> nodes, with position, size and color. Edges with source, target, sides, label and color.</li>
  <li>A file node with a <code>subpath</code> (<code>#Heading</code> or <code>#^id</code>) shows only that section.</li>
  <li>The canvas syncs as JSON text with minimal diffs, so two people can edit it at once. One missing comma between objects in an array is tolerated.</li>
</ul>

<h2>Table over a folder</h2>
<pre>---
lumi-view: table
columns: [title, status, assignee, due]
---</pre>
<p>A note like this shows a read-only table with the frontmatter of the notes in its folder. Without <code>columns</code>, it shows <code>title, status, tags, updated_at</code>.</p>

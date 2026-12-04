<script lang="ts">
  import KeyTable from '../../KeyTable.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Views: Kanban, Canvas, tables</h1>
<p class="lede">Every note opens in <strong>Reading</strong>, <strong>Live</strong> (editing with inline preview) or <strong>Source</strong>, with the side-by-side preview (<kbd>Space</kbd> <kbd>p</kbd>). Boards and canvases are registered views over the same file, always with a way back to Source.</p>

<div class="callout tip"><span class="t">One rule for every view</span>Every change becomes a minimal edit to the text, never “replace everything”, and each gesture is one undo step. That is why two people can work on the same board at the same time.</div>

<h2>Kanban</h2>
<p>A note with <code>kanban-plugin: board</code> in its frontmatter opens as a board: each <code>## Heading</code> is a lane, each <code>- [ ]</code> is a card. It is the Obsidian Kanban plugin's format (<a href="/en/docs/arquivos">example</a>). Done is a lane: moving the card to <code>**Complete**</code> checks the <code>[x]</code>.</p>
<p>Modes: Reading (default; moving and completing still work), Edit and Source. <strong>Due soon</strong> and <strong>Overdue</strong> filters and a <strong>Calendar</strong> view, where dropping a card on a day changes its date.</p>
<KeyTable caption="Board in reading mode" rows={[
  ['j / k / Tab', 'move from card to card'],
  ['H / L / J', 'move the card', 'up is Shift-↑, because K is the preview'],
  ['x / g t', 'complete'],
  ['o', 'open beside'],
  ['g S', 'pick the task status'],
  ['i / e', 'edit'],
]} />
<KeyTable caption="Board in edit mode" rows={[
  ['h / l · j / k', 'lane · card'],
  ['H J K L', 'move the card', 'the preview here is g h'],
  ['a / o / O', 'new card at the end / below / above'],
  ['A', 'new lane'],
  ['Enter / i', 'edit the card'],
  ['d d', 'delete the card (confirms on the row)'],
  ['r · < >', 'rename · move the lane'],
  ['/', 'filter the board'],
  ['u / Ctrl-r', 'undo / redo'],
  ['Esc', 'back to reading'],
]} />

<h2>Canvas</h2>
<p><code>.canvas</code> files are JSON Canvas 1.0, the same format as Obsidian: text, file, link and group nodes, and edges between them. A file node can show just one part (<code>#Heading</code> or <code>#^id</code>). Web and Mac edit; the terminal draws the canvas read-only.</p>
<KeyTable rows={[
  ['Tab / Shift-Tab', 'next / previous node'],
  ['h j k l', 'go to the node in that direction (with no selection, pans the view)'],
  ['+ / _', 'zoom in / out', 'also z i and z o; - never zooms: it is the explorer'],
  ['0', 'fit everything', 'also z f'],
  ['g f', 'open the node\'s file'],
  ['a t / a f / a l / a g', 'new text / file / link / group node', 'edit mode, web and Mac'],
  ['H J K L', 'nudge the node', '20-unit grid; Alt frees it'],
  ['c 1 … c 6 / c 0', 'node color'],
  ['d d', 'delete the node'],
]} />
<p>New nodes appear with a light spring; edges draw out from their source. A canvas can be arranged as a <strong>Timeline</strong> by its nodes' dates.</p>

<h2>Tables</h2>
<p>GFM tables realign themselves on <kbd>Tab</kbd> and <kbd>Enter</kbd> and become an editable grid in Live and Reading (web and Mac, books you can write to). In normal mode, inside a table, <kbd>Space</kbd> <kbd>|</kbd> opens the command group:</p>
<KeyTable rows={[
  ['o / O', 'row below / above'],
  ['d / y', 'delete / duplicate the row'],
  ['j / k', 'move the row'],
  ['a / i', 'column to the right / left'],
  ['D', 'delete the column'],
  ['h / l', 'move the column'],
  ['< = >', 'align left / center / right'],
  ['s / S', 'sort ascending / descending', 'numbers and accents follow pt-BR rules'],
  ['f', 'format the table'],
]} />

<h2>Zen</h2>
<p><kbd>Space</kbd> <kbd>z</kbd> (or <code>:zen</code>, or ⌃⌘Z on the Mac) hides everything that is not the page. Exceptions (offline, pending, conflict, error) stay visible in a corner. On the Mac, the top-left corner reveals the window buttons. It is saved per device.</p>

<script lang="ts">
  import KeyTable from '../../KeyTable.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Explorer and panes</h1>
<p class="lede">There is no sidebar and no file screen. Navigation is the floating explorer <strong>and only that</strong>: yazi-style columns (parent folder, current folder, preview) in a panel that appears over the note and goes away when you open something.</p>

<h2>Open it</h2>
<p><kbd>-</kbd>, <kbd>Space</kbd> <kbd>e</kbd>, <code>:explore</code>, the corner button or the palette. On narrow screens it becomes a full-height sheet; in the terminal, a bordered box.</p>
<p>When you open a book, lumi follows the “When opening a book” setting (per device): the explorer at the root (default), at the last note's folder, or the last note in the same state, with the splits, each pane's mode and the scroll position.</p>

<h2>Explorer keys</h2>
<KeyTable rows={[
  ['j / k', 'down / up (takes a count: 5j)'],
  ['g g / G', 'top / bottom'],
  ['l / Enter', 'open the folder or note'],
  ['h / -', 'parent folder'],
  ['H / L', 'previous / next folder'],
  ['~', 'book root', 'also g h and z h'],
  ['Ctrl-v / Ctrl-s', 'open in a vertical / horizontal split'],
  ['/', 'filter; n / N next and previous'],
  ['a', 'new note', 'folder/name creates folders; name.canvas creates a canvas'],
  ['r', 'rename or move', 'updates the links that point to the note, in a single changeset'],
  ['d', 'delete, with a confirm on the row itself'],
  ['y / p', 'duplicate / paste files (as in yazi)'],
  ['.', 'show hidden files'],
  ['q / Esc', 'back / close'],
]} />

<h2>Splits</h2>
<KeyTable rows={[
  ['Ctrl-w v / Ctrl-w s', 'split vertically / horizontally', ':vsplit [note] and :split [note]'],
  ['Ctrl-h Ctrl-j Ctrl-k Ctrl-l', 'go to the pane in that direction'],
  ['Ctrl-w w / Ctrl-w p', 'next pane / previous pane'],
  ['Ctrl-w q', 'close the pane'],
  ['Ctrl-w o', 'only this pane'],
  ['Ctrl-w =', 'equalize sizes'],
  ['Ctrl-w z', 'zoom the pane; returns to the exact layout'],
]} />
<p>The layout is remembered per book and per device. With the mouse: drag an explorer row to a pane's edge to split there.</p>

<h3>Panes from other books</h3>
<p>From Home (Today, Recent) or from the calendar with “All books”, <kbd>o</kbd>, <kbd>Ctrl-v</kbd> or ⌘/Ctrl-click open another book's note in a split, without switching the open book. The pane shows the book in its title, and everything in it (session, links, tasks, read-only) uses the pane's book. Not available in the terminal, which has no panes.</p>

<h2>Links and preview</h2>
<KeyTable rows={[
  ['g f / Enter', 'follow the link here'],
  ['Ctrl-w f', 'open in a vertical split', '⌘/Ctrl-click does the same'],
  ['Ctrl-w F', 'open in a horizontal split'],
  ['K', 'link preview card', 'also appears after 350 ms with the mouse over the link'],
]} />
<p>The card shows the rendered note (the first ~40 lines, scrollable), its folder and when it changed. Links to a heading or block show only that part. External links show the URL, without fetching anything from the site.</p>

<h2>Home</h2>
<p>Opening lumi takes you to <strong>Home</strong>: Today, Recent, Books and Actions (<kbd>Tab</kbd> moves between sections). <kbd>Space</kbd> <kbd>g</kbd> <kbd>h</kbd> or <code>:inicio</code> bring you back.</p>

<h2>Deep links</h2>
<ul>
  <li>Web: <code>/#/b/&lt;book&gt;/n/&lt;note&gt;</code>.</li>
  <li>Mac: <code>lumi://open?…</code>, strictly validated; it never adds accounts or servers on its own.</li>
  <li>Terminal: <code>lumi open [book[/note]]</code> opens the Mac app, or the web on other systems (<code>--web</code> forces the web).</li>
</ul>

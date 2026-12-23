<script lang="ts">
  import KeyTable from '../../KeyTable.svelte';
  import Figure from '../../../diagrams/Figure.svelte';
  import KeymapMap from '../../../diagrams/KeymapMap.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Keyboard</h1>
<p class="lede">Web, Mac and terminal use <strong>one</strong> keymap. It lives in the spec (<code>spec/vectors/keymap/bindings.json</code>) and generates the help, the legend and the palette's key column. Changing a key in one client means changing it in all three.</p>

<Figure caption="One file, three clients. The Space panel only shows up if you hesitate.">
  <KeymapMap />
</Figure>

<h2>The leader: Space</h2>
<ul>
  <li><kbd>Space</kbd> is the leader everywhere, including the editor's normal mode (a <code>let mapleader</code> in your <code>.vimrc</code> still wins).</li>
  <li><kbd>Space</kbd> <kbd>Space</kbd> opens the palette. On the web and the Mac, <kbd>⌘K</kbd> does too.</li>
  <li><kbd>Space</kbd> <kbd>;</kbd> opens lumi's command line. <kbd>:</kbd> belongs to vim only; inside the editor it keeps <code>:explore</code>, <code>:zen</code>, <code>:vsplit</code>, <code>:settings</code>.</li>
  <li>After a prefix (<kbd>Space</kbd>, <kbd>g</kbd>, <kbd>z</kbd>, <kbd>Ctrl-w</kbd>, <kbd>[</kbd>, <kbd>]</kbd>…), if the next key doesn't come within <strong>400 ms</strong>, a panel appears with up to 4 groups of 8 items, all clickable. Fast typists never see it. <kbd>Esc</kbd> closes it and drops the prefix.</li>
  <li>Counts work in boards and canvases too: <kbd>5</kbd><kbd>j</kbd>, <kbd>2</kbd><kbd>L</kbd>.</li>
</ul>

<h2>Hints: f</h2>
<p><kbd>f</kbd> (and <kbd>F</kbd>) label everything clickable on screen; type the label to click. It works in the explorer, reading, the preview, boards, canvases, Home, the calendar and projects. In the terminal, for now, on Home, the calendar and the project view.</p>

<h2>Global</h2>
<KeyTable rows={[
  ['Space Space', 'command palette', '⌘K on the web and the Mac'],
  ['Space ;', 'lumi\'s command line'],
  ['?', 'help; Space ? searches the keymap (:keys)'],
  [',', 'settings'],
  ['- / Space e', 'explorer'],
  ['g b', 'books'],
  ['[ / ]', 'previous / next book'],
  ['g 1 … g 9', 'go to book n', '⌃⌘1… on the web and the Mac'],
  ['g s', 'sync and activity'],
  ['Space g h', 'Home'],
  ['Space u', 'switch account', 'web only'],
  ['Space b', 'book settings', 'web only'],
  ['Space z', 'zen mode'],
  ['Space f f / f g / f b / f t', 'find note / text / book / tag'],
  ['Space n n / n c / n k', 'new note / canvas / board'],
  ['Space n d / n t', 'today\'s note / from a template'],
  ['Space d a / d c', 'agenda / calendar'],
  ['Space P …', 'projects (see Projects)'],
  ['Space a …', 'AI', 'hidden when AI is off'],
]} />

<h2>Editor</h2>
<p>The editor is vim (CodeMirror on the web, a native engine on the Mac with registers, macros, <kbd>.</kbd> repeat, text objects and a safe subset of <code>.vimrc</code>). The terminal has a vim editor of its own too, and can use your <code>$EDITOR</code>. lumi keys inside the editor:</p>
<KeyTable rows={[
  ['K', 'link preview'],
  ['g f', 'follow the link'],
  ['g t / Space t t', 'check the task'],
  ['g S', 'pick the task status'],
  ['Space t n', 'turn the task into a note'],
  ['Space i t', 'insert a template'],
  ['Space p', 'side-by-side preview'],
  ['Space y h / y b', 'copy a link to the heading / block', 'web and Mac'],
  ['] ] / [ [', 'next / previous heading; ]1 … ]6 by level'],
  ['] t / [ t', 'open tasks; ]x the next done one'],
  ['] l · ] c', 'links · callouts'],
  ['g > / g <', 'demote / promote a heading, indent a list'],
]} />
<p>Markdown text objects: <code>ih ah</code> (section), <code>il al</code> (link), <code>ic ac</code> (code), <code>ik ak</code>, <code>iq aq</code> (quote), <code>i| a|</code> (cell), <code>if af</code>.</p>

<h2>Reading and preview</h2>
<KeyTable rows={[
  ['j / k', 'scroll one line'],
  ['d / u · Ctrl-d / Ctrl-u', 'half a page'],
  ['Ctrl-f / Ctrl-b', 'a page'],
  ['g g / G', 'top / bottom'],
  ['i / e', 'edit'],
  ['H / L', 'previous / next note', 'web and Mac'],
  ['q', 'close the pane'],
]} />

<h3>Reading with focus</h3>
<p>On the web, <kbd>Space</kbd> <kbd>v</kbd> <kbd>r</kbd> reads the note at your pace, with one stretch lit at a time. <kbd>Space</kbd> pauses, <kbd>j</kbd>/<kbd>k</kbd> move by sentence, <kbd>+</kbd>/<kbd>-</kbd> change the speed and <kbd>Esc</kbd> leaves.</p>

<h2>Deliberate exceptions</h2>
<ul>
  <li>In boards and canvases in edit mode, <kbd>H</kbd> <kbd>J</kbd> <kbd>K</kbd> <kbd>L</kbd> move things; the preview becomes <kbd>g</kbd> <kbd>h</kbd>.</li>
  <li><kbd>x</kbd> completes on a board and cuts on a canvas; <kbd>g</kbd> <kbd>t</kbd> checks everywhere.</li>
  <li><kbd>d</kbd>/<kbd>u</kbd> scroll half a page in reading and are operator/undo everywhere else.</li>
  <li><kbd>[</kbd>/<kbd>]</kbd> switch books in the explorer and in reading, but are motions in the editor and the preview.</li>
  <li>⌘ shortcuts exist only on the web and the Mac.</li>
  <li>In the terminal, the reader and the preview are read-only vim buffers; the canvas has no edit mode.</li>
  <li>In the project view, <kbd>1</kbd>…<kbd>6</kbd> pick the tab and <kbd>:</kbd> opens lumi's command line.</li>
</ul>

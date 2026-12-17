<script lang="ts">
  import KeyTable from '../../KeyTable.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Projects and tasks</h1>
<p class="lede">A project is a folder of ordinary notes. lumi reads the frontmatter and the boards and computes the rest (progress, velocity, health) without ever writing numbers to disk.</p>

<h2>On disk</h2>
<pre>Launch/
  project.md                   <span class="c">lumi: project · key · status · owner · cadence · workflow</span>
  backlog.md                   <span class="c">board: Ideias | Pronto | Refinar</span>
  sprints/2026-S49.md          <span class="c">board · lumi: sprint · start · end · goal · capacity</span>
  milestones/v1.md             <span class="c">lumi: milestone · due · status</span>
  epicos/Offline editor.md     <span class="c">lumi: epic · milestone · start · target · color</span>
  notas/LAN-12 Announcement.md <span class="c">lumi: issue · status · assignee · est · due · priority</span></pre>
<ul>
  <li>Sprints are named <code>YYYY-S&lt;ISO week&gt;</code> and last the <code>cadence</code> (default <code>2w</code>). Lanes come from <code>workflow</code>, or <code>A fazer | Fazendo | Revisão | Feito</code> (folder names like <code>epicos/</code> and <code>notas/</code> and the default lanes are part of the format and stay in Portuguese).</li>
  <li>On a project board, each card is an issue; moving the card changes the issue's status.</li>
  <li>Velocity: the average delivered over the last 3 closed sprints. Health: on track, at risk or behind.</li>
</ul>

<h2>The project view</h2>
<p>In a book on the v2 project model, opening a project shows one bar with six views, right in the pane, no modal. The digits switch at once, from any view; the project opens on the Board. The filter, the cursor issue and the open panel survive a view change.</p>
<KeyTable rows={[
  ['1', 'Board (Quadro): one column per flow step'],
  ['2', 'List: rows grouped by status, foldable'],
  ['3', 'Tree: the parent hierarchy with progress'],
  ['4', 'Cycle', 'shows “coming soon” for now'],
  ['5', 'Roadmap: releases, cycles, epics and dated issues on a timeline'],
  ['6', 'Reports', 'shows “coming soon” for now'],
  ['v', 'the view picker, with the Overview as a seventh row'],
  ['] v / [ v', 'next / previous view'],
  ['Esc', 'clears the selection first, then closes the panel'],
]} />
<p>From anywhere in the book, <kbd>Space</kbd> <kbd>P</kbd> + a letter opens the project at a view: <kbd>k</kbd> Board, <kbd>l</kbd> List, <kbd>t</kbd> Tree, <kbd>c</kbd> Cycle, <kbd>r</kbd> Roadmap, <kbd>g</kbd> Reports, <kbd>v</kbd> the overview, <kbd>p</kbd> the project picker; <kbd>Space</kbd> <kbd>P</kbd> <kbd>o</kbd> + the letter does it in a vertical split. A view change updates the current history entry, so <kbd>Ctrl-o</kbd> / <kbd>Ctrl-i</kbd> bring back the view and the cursor you left. Books still on the v1 model keep <code>Space P p b l s r i g</code> (Project, Backlog, plan, Sprint, Roadmap, Issues, Reports).</p>

<h3>The panel is a window</h3>
<p><kbd>Tab</kbd> opens the issue under the cursor in a side panel and focuses it; <kbd>Tab</kbd> again goes back to the body with the panel still open. The panel counts as the window on its side: <kbd>Ctrl-w</kbd> <kbd>h</kbd>/<kbd>j</kbd>/<kbd>k</kbd>/<kbd>l</kbd> and <kbd>Ctrl-h</kbd>/<kbd>j</kbd>/<kbd>k</kbd>/<kbd>l</kbd> move between the body, the panel and the next pane, and <kbd>Ctrl-w</kbd> <kbd>z</kbd> makes the panel full screen. A key the focused side doesn't know is refused there, never passed to the board behind it. <kbd>Enter</kbd> opens the issue full screen in the pane.</p>
<p>The web, the Mac and the terminal share these keys. The cycle ruler and the Cycle and Reports views come in a later release.</p>

<h2>Task status</h2>
<p>Besides <code>[ ]</code> and <code>[x]</code>, each book has a status registry (Book settings → Tasks). Clicking the marker advances through the cycle; <kbd>g</kbd> <kbd>S</kbd>, a right-click or a long press open the picker.</p>
<div class="tablewrap"><table>
  <thead><tr><th>Marker</th><th>Name</th><th>Type</th></tr></thead>
  <tbody>
    <tr><td><code>[ ]</code></td><td>To do</td><td>open</td></tr>
    <tr><td><code>[x]</code></td><td>Done</td><td>done</td></tr>
    <tr><td><code>[/]</code></td><td>In progress</td><td>open</td></tr>
    <tr><td><code>[-]</code></td><td>Cancelled</td><td>counts as done, struck through</td></tr>
    <tr><td><code>[&gt;]</code> · <code>[&lt;]</code></td><td>Deferred · Scheduled</td><td>open</td></tr>
    <tr><td><code>[!]</code> · <code>[?]</code></td><td>Important · Question</td><td>open</td></tr>
    <tr><td><code>[*] ["] [i] [b] [I] [p] [c] [l]</code></td><td class="wrap">Star, Quote, Info, Bookmark, Idea, Pros, Cons, Location</td><td class="wrap">not a task: becomes a marker with no checkbox</td></tr>
  </tbody>
</table></div>
<p><strong>Compound markers</strong> (a lumi extension): a modifier after the status, <code>!</code> important, <code>?</code> question, <code>*</code> star. E.g. <code>- [x!]</code>, <code>- [/?]</code>. <kbd>x</kbd> toggles between open and done and keeps the modifier. Obsidian shows these as text.</p>

<h2>Typed properties</h2>
<p>Every frontmatter property has a type that picks its editor: text, number, date and date-time (with a date picker), checkbox, list, tags, select, multi-select, person (book members), note (a fuzzy note picker) and status. The type comes from the built-in issue fields, then the book's <code>properties:</code> schema in book settings, then well-known keys (<code>tags</code>, <code>due</code>, <code>remind</code>…), then the value itself.</p>
<ul>
  <li>Properties stay closed under a quiet line below the title; <kbd>Space</kbd> <kbd>v</kbd> <kbd>p</kbd> opens and closes the grid.</li>
  <li>On the grid: <kbd>j</kbd>/<kbd>k</kbd> walk, <kbd>Enter</kbd> or <kbd>e</kbd> edits, <kbd>a</kbd> adds a property, <kbd>d</kbd> <kbd>d</kbd> removes it (<kbd>u</kbd> undoes).</li>
  <li>The date box reads words: <code>today</code>, <code>tomorrow</code>, <code>+3d</code>, <code>fri</code>, <code>24/12</code>, and <code>tomorrow 14:30</code> for a date-time.</li>
  <li>Note links are written as book-relative paths, never as <code>[[ ]]</code>, so Obsidian still reads the file.</li>
</ul>

<h2>Living board</h2>
<p>The Board reads the flow from the book's issue statuses: columns are steps from left to right, and a step can stack up to four stages (Review over Rejected). A registry without steps is the plain linear board.</p>
<ul>
  <li><strong>Never trap a card:</strong> arrows are guidance. A move outside the flow goes through with a warning.</li>
  <li><strong>The trail:</strong> each issue keeps a short, bounded history of its stages in the frontmatter, written with the status. A move undone within 30 s leaves no trace.</li>
  <li><strong>Progress and overdue</strong> are computed from the tasks in the note, never written. An issue can follow its tasks, forward only: the first started task moves it to Doing, all done to Done, in the same undo step.</li>
  <li><strong>Comments</strong> are callouts in the note itself (<code>&gt; [!comment] @ana · 2026-12-08 09:10</code>), written only by the <code>comment.*</code> operations with the author from the session; a resolved comment is folded. The Commenter role can comment without editing.</li>
</ul>

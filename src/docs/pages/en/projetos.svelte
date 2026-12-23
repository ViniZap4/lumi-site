<script lang="ts">
  import KeyTable from '../../KeyTable.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Projects and tasks</h1>
<p class="lede">Projects, issues, cycles and releases are ordinary notes with frontmatter. lumi reads those notes and computes the rest (progress, velocity, delay) without writing numbers to disk.</p>

<h2>On disk</h2>
<pre>Projetos/Lançamento.md                 <span class="c">lumi: project</span>
Issues/2026/12/LAN-12 Anúncio.md       <span class="c">lumi: issue · key · type · status · projects · parent · cycle · release · due</span>
Ciclos/Ciclo 50.md                     <span class="c">lumi: cycle</span>
Releases/v1.md                         <span class="c">lumi: release</span></pre>
<ul>
  <li>The <code>lumi:</code> key decides, not the folder. The explorer hides Issues, Ciclos and Releases by default.</li>
  <li>An issue can be in several projects. Projects, parent, cycle and release are book-relative paths, never wikilinks.</li>
  <li>Types: <code>epic</code>, <code>feature</code>, <code>task</code>, <code>bug</code>, <code>chore</code>. Statuses: <code>backlog</code>, <code>todo</code>, <code>doing</code>, <code>review</code>, <code>done</code>, <code>canceled</code>. A book can change both lists.</li>
  <li>The key (<code>LAN-12</code>) never changes and is never used again. Changing the title does not rename the file.</li>
</ul>

<h3>Books on the older model</h3>
<p>Books created earlier use model 1: one folder per project, with <code>project.md</code>, <code>backlog.md</code>, sprints and milestones. They keep working. To move to the new model, look at what changes first:</p>
<pre>lumi project migrate team --dry-run       <span class="c"># what changes, writing nothing</span>
lumi project migrate team --project P     <span class="c"># converts the issues, one project at a time</span>
lumi project migrate team --finish        <span class="c"># moves the book to the new model</span>
lumi project migrate team --revert        <span class="c"># local books only, for up to 30 days</span></pre>
<p>In a local book, without <code>--project</code>, the second command converts every project. In a book bound to a server, pass one project at a time; to undo, run <code>lumi undo &lt;id&gt;</code> on each change the migration made (<code>lumi changes team</code> shows the ids).</p>

<h2>The project view</h2>
<p>In a book on the v2 project model, opening a project shows one bar with six views, right in the pane, no modal. The digits switch at once, from any view; the project opens on the Board. The filter, the cursor issue and the open panel survive a view change.</p>
<KeyTable rows={[
  ['1', 'Board: one column per flow step'],
  ['2', 'List: rows grouped by status, foldable'],
  ['3', 'Tree: the parent hierarchy with progress'],
  ['4', 'Cycle: the Backlog beside the cycle, with capacity and burndown'],
  ['5', 'Roadmap: releases, cycles, epics and dated issues on a timeline'],
  ['6', 'Reports: burndown, velocity, flow and counts'],
  ['v', 'the view picker, with the Overview as a seventh row'],
  ['] v / [ v', 'next / previous view'],
  ['Esc', 'clears the selection first, then closes the panel'],
]} />
<p>From anywhere in the book, <kbd>Space</kbd> <kbd>P</kbd> + a letter opens the project at a view: <kbd>k</kbd> Board, <kbd>l</kbd> List, <kbd>t</kbd> Tree, <kbd>c</kbd> Cycle, <kbd>r</kbd> Roadmap, <kbd>g</kbd> Reports, <kbd>v</kbd> the overview, <kbd>p</kbd> the project picker; <kbd>Space</kbd> <kbd>P</kbd> <kbd>o</kbd> + the letter does it in a vertical split. A view change updates the current history entry, so <kbd>Ctrl-o</kbd> / <kbd>Ctrl-i</kbd> bring back the view and the cursor you left. Books still on the v1 model keep <code>Space P p b l s r i g</code> (Project, Backlog, plan, Sprint, Roadmap, Issues, Reports).</p>

<h3>Keys in the views</h3>
<KeyTable rows={[
  ['a / A', 'new issue / sub-issue'],
  ['/', 'filter'],
  ['s b · s c · s m', 'only the backlog · the current cycle · mine', 's o open, s n without a project, s a all'],
  ['s g / s s', 'group / keep the filter as the default', 'grouping: List only'],
  ['m · t · p', 'the issue’s status · type · projects'],
  ['c · r', 'the issue’s cycle · release'],
  ['[ c / ] c', 'previous / next cycle', 'in Cycle'],
  ['L / H', 'plan into the cycle / send back to the backlog', 'in Cycle'],
  ['C · S · X', 'create · start · close the cycle', 'in Cycle'],
  ['h l / H L', 'move the dates / only the end', 'in Roadmap; + and - zoom, t goes to today'],
  ['h l / t', 'change chart / show it as a table', 'in Reports'],
]} />
<p>The capture line understands shorthand: <code>!bug Crash opening a canvas @ana p1 #sync +Web &gt;LAN-3 ~5</code> sets type, assignee, priority, label, project, parent and estimate. Closing a cycle carries the open issues to the next cycle or to the backlog, and a single undo brings everything back.</p>

<h3>Links</h3>
<p>An issue can point to a commit, a pull request, a repository or any https address. They sit in the panel's links section and in the frontmatter. In the terminal: <code>lumi issue link add team/LAN-12 https://…</code>. lumi never opens the address by itself.</p>

<h3>The panel is a window</h3>
<p><kbd>Tab</kbd> opens the issue under the cursor in a side panel and focuses it; <kbd>Tab</kbd> again goes back to the body with the panel still open. The panel counts as the window on its side: <kbd>Ctrl-w</kbd> <kbd>h</kbd>/<kbd>j</kbd>/<kbd>k</kbd>/<kbd>l</kbd> and <kbd>Ctrl-h</kbd>/<kbd>j</kbd>/<kbd>k</kbd>/<kbd>l</kbd> move between the body, the panel and the next pane, and <kbd>Ctrl-w</kbd> <kbd>z</kbd> makes the panel full screen. A key the focused side doesn't know is refused there, never passed to the board behind it. <kbd>Enter</kbd> opens the issue full screen in the pane.</p>
<p>Web, Mac and terminal share these keys.</p>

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
